
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, OnInit, OnDestroy, Inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators, ValidatorFn, AbstractControl } from '@angular/forms';
import { PLATFORM_ID } from '@angular/core';
import { Subject, Observable, take } from 'rxjs';
import { CertificationService } from '../../../../services/business/certification.service';

interface Question {
  id: string;
  questionText: string;
}

@Component({
  selector: 'app-expert',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './expert.component.html',
  styleUrls: ['./expert.component.css']
})
export class ExpertComponent implements OnInit, OnDestroy {

  /** Tabs */
  activeTab: 'write' | 'guidelines' | 'status' = 'write';
  pendingTab: 'write' | 'guidelines' | 'status' | null = null;

  /** Modals */
  showConfirmSubmitModal = false;
  showLeaveTestModal = false;
  pendingLeaveReason: 'tab-switch' | 'route-leave' | null = null;
  private leaveDecision$?: Subject<boolean>;

  /** Loading & error */
  loading = false;
  errorMsg = '';

  /** ✅ Expert questions (no options) */
  questions: Question[] = [];
  currentIndex = 0;                                     // ✅ which question is on screen
  readonly REQUIRED_COUNT = 3;                          // ✅ show 2 questions one-by-one


  // Add these fields to your class
  attemptedAny = false;
  attemptedCount = 0;
  skippedCount = 0;
  totalQuestions = 0;


  private recomputeAttemptedAny(): void {
    this.attemptedAny = this.answers.some(a => (a || '').trim().length > 0);
  }

  /** Form & validation (one answer control shown for the current question) */
  expertForm: FormGroup;
  readonly MIN_WORDS = 100;                             // ✅ per-question minimum words
  get answer(): FormControl<string | null> {
    return this.expertForm.get('answer') as FormControl<string | null>;
  }

  /** ✅ Storage for answers/word counts by question index */
  answers: string[] = [];                               // index -> answer text
  wordCounts: number[] = [];                            // index -> word count
  charCounts: number[] = [];                            // index -> character count

  /** Timer */
  totalTestMinutes = 30;
  totalTimeSeconds = this.totalTestMinutes * 60;
  remainingSeconds = this.totalTimeSeconds;
  private timerId: any = null;
  private isBrowser = false;

  /** Submission state */
  submitted = false;

  /** Autosave */
  private autosaveId: any = null;
  private readonly DRAFT_KEY = 'expert.draft.v2';       // new key (per-question capable)

  constructor(
    private fb: FormBuilder,
    private certService: CertificationService,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
    this.expertForm = this.fb.group({
      answer: this.fb.control<string>('', [this.minWordsValidator(this.MIN_WORDS)])
    });
  }

  /* ---------------- Lifecycle ---------------- */

  ngOnInit(): void {
    // 1) Fetch up to 5 expert questions
    this.fetchExpertQuestions();

    // 2) Restore draft (if any)
    this.restoreDraft();

    // 3) Start timer & autosave
    this.startTimer();
    this.startAutosave();
  }

  ngOnDestroy(): void {
    this.clearTimer();
    this.stopAutosave();
  }

  /* ---------------- Fetch ---------------- */

  private fetchExpertQuestions() {
    this.loading = true;
    this.certService.getQuestions().pipe(take(1)).subscribe({
      next: (data: any[]) => {
        this.loading = false;

        // Normalize/map incoming response items to our Question interface.
        const raw = Array.isArray(data) ? data : [];
        const mapped: Question[] = raw.map((item: any, idx: number) => ({
          id: item.id ?? item._id ?? item.questionId ?? `q_${idx}`,
          questionText: item.questionText ?? item.question ?? item.text ?? ''
        }));

        // ✅ Ensure we have at most REQUIRED_COUNT questions
        this.questions = mapped.slice(0, this.REQUIRED_COUNT);

        if (!this.questions.length) {
          this.errorMsg = 'No Expert questions found.';
          return;
        }

        // ✅ Initialize answer arrays for all questions
        const n = this.questions.length;
        this.answers = new Array(n).fill('');
        this.wordCounts = new Array(n).fill(0);
        this.charCounts = new Array(n).fill(0);

        // Load any restored draft into the first visible control
        this.answer.setValue(this.answers[this.currentIndex] || '');
        this.answer.updateValueAndValidity({ emitEvent: false });
      },
      error: (err) => {
        console.error('[Expert] Failed to fetch questions:', err);
        this.loading = false;
        this.errorMsg = 'Failed to load Expert questions. Please try again.';
      }
    });
  }

  /* ---------------- Tabs ---------------- */

  setActiveTab(tab: 'write' | 'guidelines' | 'status') {
    if (!this.submitted && tab !== 'write') {
      this.pendingTab = tab;
      this.pendingLeaveReason = 'tab-switch';
      this.showLeaveTestModal = true;
      return;
    }
    this.activeTab = tab;
  }

  /* ---------------- Navigation (Next/Back) ---------------- */

  // ✅ Save current textbox content to arrays before moving
  private persistCurrentToArrays() {
    const text = (this.answer.value || '').trim();
    this.answers[this.currentIndex] = text;
    const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
    this.wordCounts[this.currentIndex] = words;
    this.charCounts[this.currentIndex] = text.length;
    this.recomputeAttemptedAny();
  }

  nextQuestion() {
    if (this.currentIndex >= this.questions.length - 1) return;

    // Validate current before moving (enforce per-question min words)
    this.answer.markAsTouched();
    if (this.expertForm.invalid) return;

    this.persistCurrentToArrays();
    this.currentIndex++;
    this.answer.setValue(this.answers[this.currentIndex] || '');
    this.answer.updateValueAndValidity({ emitEvent: false });
  }

  previousQuestion() {
    if (this.currentIndex <= 0) return;
    this.persistCurrentToArrays();
    this.currentIndex--;
    this.answer.setValue(this.answers[this.currentIndex] || '');
    this.answer.updateValueAndValidity({ emitEvent: false });
  }

  /* ---------------- Timer ---------------- */

  private startTimer() {
    this.clearTimer();
    this.remainingSeconds = this.totalTimeSeconds;
    this.timerId = setInterval(() => {
      this.remainingSeconds--;
      if (this.remainingSeconds <= 0) {
        this.clearTimer();
        // Auto-submit on expiry
        this.finalizeSubmission();
      }
    }, 1000);
  }

  private clearTimer() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  formatTime(sec: number): string {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = Math.floor(sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  /* ---------------- Input & Validation ---------------- */

  onAnswerInput() {
    const text = (this.answer.value || '').trim();
    const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
    this.wordCounts[this.currentIndex] = words;
    this.charCounts[this.currentIndex] = text.length;
    // keep array in sync while typing (optional)
    this.answers[this.currentIndex] = text;
    // real-time validation message
    this.answer.updateValueAndValidity({ emitEvent: false });
    this.recomputeAttemptedAny(); 
  }

  private minWordsValidator(minWords: number): ValidatorFn {
    return (control: AbstractControl) => {
      const text = (control.value ?? '').toString().trim();
      const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
      return words >= minWords ? null : { minWords: { required: minWords, actual: words } };
    };
  }

  /* ---------------- Autosave (stores all answers) ---------------- */

  private startAutosave() {
    if (!this.isBrowser) return;
    this.stopAutosave();
    this.autosaveId = setInterval(() => {
      this.persistCurrentToArrays();
      const payload = JSON.stringify({
        idx: this.currentIndex,
        answers: this.answers,
        wordCounts: this.wordCounts,
        charCounts: this.charCounts
      });
      localStorage.setItem(this.DRAFT_KEY, payload);
    }, 4000); // every 4s
  }

  private stopAutosave() {
    if (this.autosaveId) {
      clearInterval(this.autosaveId);
      this.autosaveId = null;
    }
  }

  private restoreDraft() {
    if (!this.isBrowser) return;
    const raw = localStorage.getItem(this.DRAFT_KEY);
    if (!raw) return;
    try {
      const draft = JSON.parse(raw);
      this.currentIndex = typeof draft.idx === 'number' ? draft.idx : 0;
      this.answers = Array.isArray(draft.answers) ? draft.answers : [];
      this.wordCounts = Array.isArray(draft.wordCounts) ? draft.wordCounts : [];
      this.charCounts = Array.isArray(draft.charCounts) ? draft.charCounts : [];
      // answer textbox will be set after questions load (see fetchExpertQuestions -> setValue)
    } catch { /* ignore bad draft */ }
  }

  saveDraft() {
    if (!this.isBrowser) return;
    this.persistCurrentToArrays();
    const payload = JSON.stringify({
      idx: this.currentIndex,
      answers: this.answers,
      wordCounts: this.wordCounts,
      charCounts: this.charCounts
    });
    localStorage.setItem(this.DRAFT_KEY, payload);
    console.log('[Expert] Draft saved.');
  }

  clearDraft() {
    if (!this.isBrowser) return;
    localStorage.removeItem(this.DRAFT_KEY);
    this.answers = new Array(this.questions.length).fill('');
    this.wordCounts = new Array(this.questions.length).fill(0);
    this.charCounts = new Array(this.questions.length).fill(0);
    this.answer.setValue('');
    this.answer.updateValueAndValidity({ emitEvent: false });
    console.log('[Expert] Draft cleared.');
  }

  /* ---------------- Submit flow ---------------- */

  requestSubmit() {
    // Persist current text first
    this.persistCurrentToArrays();

    // ✅ Allow submitting even if some questions are blank,
    // but require at least one attempted answer
    if (!this.attemptedAny) {
      // Optionally, mark control touched to show min-words message for current field
      this.answer.markAsTouched();
      console.warn('[Expert] Submission blocked: At least one answer is required.');
      return;
    }


    this.showConfirmSubmitModal = true;
  }

  cancelSubmit() {
    this.showConfirmSubmitModal = false;
  }

  confirmSubmit() {
    this.showConfirmSubmitModal = false;
    this.finalizeSubmission();
  }


  private hasAtLeastOneAttempt(): boolean {
    // ensure current textbox content is persisted to arrays
    this.persistCurrentToArrays();

    return this.answers.some(a => (a || '').trim().length > 0);
  }

  private findFirstInvalidIndex(): number {
    for (let i = 0; i < this.questions.length; i++) {
      const text = (this.answers[i] || '').trim();
      const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
      if (words < this.MIN_WORDS) return i;
    }
    return -1;
  }

  /** Final submit: lock, persist, and show status */
  finalizeSubmission() {
    if (this.submitted) return;

    // Persist the last edits
    this.persistCurrentToArrays();
    // Validate all before submit
    if (!this.attemptedAny) {
      console.warn('[Expert] Submission blocked: At least one answer is required.');
      return;
    }


    // ✅ Compute attempted vs skipped
    this.totalQuestions = this.questions.length;
    this.attemptedCount = 0;
    this.skippedCount = 0;

    for (let i = 0; i < this.totalQuestions; i++) {
      const text = (this.answers[i] || '').trim();
      const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
      if (words > 0) {
        this.attemptedCount++;
      } else {
        this.skippedCount++;
      }
    }



    // Lock editing
    this.submitted = true;
    this.clearTimer();
    this.stopAutosave();

    // Persist progress: Expert submitted (pending review) + per-question word counts
    if (this.isBrowser) {
      try {
        const progress = JSON.parse(localStorage.getItem('cert.progress') || '{}');
        progress.expert = 'submitted';
        progress.expertWordCounts = this.wordCounts;
        progress.expertQuestions = this.questions.map(q => q.id);
        progress.expertAttempted = this.attemptedCount;
        progress.expertSkipped = this.skippedCount;
        progress.expertTotal = this.totalQuestions
        localStorage.setItem('cert.progress', JSON.stringify(progress));
      } catch {
        localStorage.setItem('cert.progress', JSON.stringify({
          expert: 'submitted',
          expertWordCounts: this.wordCounts,
          expertQuestions: this.questions.map(q => q.id),
          expertAttempted: this.attemptedCount,
          expertSkipped: this.skippedCount,
          expertTotal: this.totalQuestions
        }));
      }
      window.dispatchEvent(new Event('cert-progress-updated'));
      localStorage.removeItem(this.DRAFT_KEY);
    }

    // Switch to Status tab
    this.submitted = true;
    this.activeTab = 'status';

    console.log('[Expert] ✅ Submitteted expert answers.');
    console.log('[Expert] Questions:', this.questions);
    console.log('[Expert] Answers:', this.answers);
  }

  /* ---------------- Leave modal (guard reuse) ---------------- */

  onStayOnTest() {
    this.showLeaveTestModal = false;
    this.pendingLeaveReason = null;
    this.pendingTab = null;
    this.leaveDecision$?.next(false);
    this.leaveDecision$?.complete();
    this.leaveDecision$ = undefined;
  }

  onSubmitAndProceed() {
    this.finalizeSubmission();
    this.showLeaveTestModal = false;

    if (this.pendingLeaveReason === 'tab-switch' && this.pendingTab) {
      this.activeTab = this.pendingTab;
    }

    this.leaveDecision$?.next(true);
    this.leaveDecision$?.complete();
    this.leaveDecision$ = undefined;

    this.pendingLeaveReason = null;
    this.pendingTab = null;
  }

  confirmLeave$(): Observable<boolean> {
    if (this.submitted) {
      return new Observable<boolean>(obs => { obs.next(true); obs.complete(); });
    }
    if (this.leaveDecision$) return this.leaveDecision$.asObservable();

    this.leaveDecision$ = new Subject<boolean>();
    this.pendingLeaveReason = 'route-leave';
    this.pendingTab = null;
    this.showLeaveTestModal = true;
    return this.leaveDecision$.asObservable();
  }
}
