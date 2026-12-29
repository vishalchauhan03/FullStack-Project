import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CertificationService, QuestionResponse } from '../../../../services/business/certification.service';
import { Inject, PLATFORM_ID } from '@angular/core';
import { Subject, Observable } from 'rxjs';

interface Question {
  question: string;
  options: string[];
  type: 'single' | 'multi';
  correctOptions: string[]; // used for scoring
}

@Component({
  selector: 'app-basic',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './basic.component.html',
  styleUrls: ['./basic.component.css']
})
export class BasicComponent implements OnInit, OnDestroy {
  /** Tabs */
  activeTab: 'take-test' | 'revisions' | 'results' = 'take-test';
  pendingTab: 'take-test' | 'revisions' | 'results' | null = null;
  showTabSwitchModal = false;

  // 2) ADD: A reason flag & a deferred resolver for the guard
  pendingLeaveReason: 'tab-switch' | 'route-leave' | null = null;
  private leaveDecision$?: Subject<boolean>;


  /** Data */
  questions: Question[] = [];
  revisionData: { question: string; answer: string }[] = [];

  /** Runtime state */
  currentQuestionIndex = 0;
  selectedAnswers: { [key: number]: string[] } = {};

  /** Timer */
  totalTestMinutes = 15;
  totalTimeSeconds = this.totalTestMinutes * 60;
  remainingSeconds = this.totalTimeSeconds;
  private timerId: any = null;
  private isBrowser = false;

  /** Submission state */
  submitted = false;
  autoSubmittedByTimer = false;

  /** Results */
  scoreSummary: { total: number; correct: number; percentage: number } | null = null;
  perQuestionResult: { question: string; selected: string[]; correct: string[]; isCorrect: boolean }[] = [];

  /** Confirm submit modal flag */
  showConfirmSubmitModal = false;

  constructor(
    private route: ActivatedRoute,
    private questionService: CertificationService,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    const resolved = this.route.snapshot.data['questions'] as QuestionResponse[] | undefined;

    if (resolved && Array.isArray(resolved)) {
      this.hydrateQuestions(resolved);
    } else {
      this.questionService.getQuestions().subscribe((data: QuestionResponse[]) => this.hydrateQuestions(data));
    }

    this.startTimer();
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  /** Map backend response to local Question[] and revision data */
  private hydrateQuestions(data: QuestionResponse[]) {
    this.questions = data.map(q => ({
      question: q.questionText,
      options: q.options.map(o => o.text),
      type: q.correctOptionIds.length > 1 ? 'multi' : 'single',
      correctOptions: q.options
        .filter(o => q.correctOptionIds.includes(o.id))
        .map(o => o.text)
    }));

    this.revisionData = data.map(q => ({
      question: q.questionText,
      answer: q.options
        .filter(o => q.correctOptionIds.includes(o.id))
        .map(o => o.text)
        .join(', ')
    }));
  }

  /** ===== Timer ===== */
  private startTimer() {
    this.clearTimer();
    this.remainingSeconds = this.totalTimeSeconds;
    this.timerId = setInterval(() => {
      this.remainingSeconds--;
      if (this.remainingSeconds <= 0) {
        this.clearTimer();
        this.autoSubmittedByTimer = true;
        this.finalizeSubmission(); // auto submit without confirmation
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

  /** ===== UI helpers ===== */
  get currentQuestion(): Question | null {
    return this.questions.length > 0 ? this.questions[this.currentQuestionIndex] : null;
  }

  setActiveTab(tab: 'take-test' | 'revisions' | 'results') {
    // If not yet submitted and user attempts to leave "take-test" tab
    if (!this.submitted && tab !== 'take-test') {
      this.pendingTab = tab;
      this.pendingLeaveReason = 'tab-switch';            // ✅ mark that it is a tab switch
      this.showTabSwitchModal = true;
      return;
    }
    this.activeTab = tab;
  }

  cancelTabSwitch() {
    // User changed mind
    this.showTabSwitchModal = false;
    this.pendingTab = null;
    this.pendingLeaveReason = null;
  }

  // ADD: API for CanDeactivate guard (outside the tab)
  /** Called by CanDeactivate guard. Opens the same modal and resolves true/false. */
  confirmLeave$(): Observable<boolean> {
    // If already waiting on a decision, return the same Observable
    if (this.leaveDecision$) return this.leaveDecision$.asObservable();

    this.leaveDecision$ = new Subject<boolean>();
    this.pendingLeaveReason = 'route-leave';             // ✅ mark that it is a route leave
    this.pendingTab = null;                              // not a tab switch
    this.showTabSwitchModal = true;                      // open the same modal
    return this.leaveDecision$.asObservable();
  }


  /** User chooses to stay */
  onStayOnTest() {
    this.showTabSwitchModal = false;
    this.pendingLeaveReason = null;
    this.pendingTab = null;
    // If guard is waiting, resolve false (block navigation)
    this.leaveDecision$?.next(false);
    this.leaveDecision$?.complete();
    this.leaveDecision$ = undefined;
  }


  confirmTabSwitch() {
    // Your previous behavior: submit immediately, then go to the intended tab
    this.showTabSwitchModal = false;

    try {
      this.finalizeSubmission(); // will set submitted=true, compute score, etc.
    } catch (e) {
      console.warn('Finalize submission failed on tab switch:', e);
    }

    if (this.pendingLeaveReason === 'tab-switch' && this.pendingTab) {
      this.activeTab = this.pendingTab;
    }

    // If guard is waiting (route leave), resolve true → allow navigation
    this.leaveDecision$?.next(true);
    this.leaveDecision$?.complete();
    this.leaveDecision$ = undefined;

    this.pendingLeaveReason = null;
    this.pendingTab = null;
  }


  selectOption(option: string, type: 'single' | 'multi' | undefined) {
    const index = this.currentQuestionIndex;
    if (!this.selectedAnswers[index]) this.selectedAnswers[index] = [];

    if (type === 'single') {
      this.selectedAnswers[index] = [option];
    } else {
      const selected = this.selectedAnswers[index];
      const i = selected.indexOf(option);
      if (i > -1) selected.splice(i, 1);
      else selected.push(option);
    }
  }

  isOptionSelected(option: string): boolean {
    const selected = this.selectedAnswers[this.currentQuestionIndex] || [];
    return selected.includes(option);
  }

  nextQuestion() {
    if (this.currentQuestionIndex < this.questions.length - 1) {
      this.currentQuestionIndex++;
    }
  }

  previousQuestion() {
    if (this.currentQuestionIndex > 0) {
      this.currentQuestionIndex--;
    }
  }

  /** ===== Submit flow ===== */
  requestSubmit() {
    if (this.autoSubmittedByTimer) {
      this.finalizeSubmission();
      return;
    }
    this.showConfirmSubmitModal = true;
  }

  confirmSubmit() {
    this.showConfirmSubmitModal = false;
    this.finalizeSubmission();
  }

  cancelSubmit() {
    this.showConfirmSubmitModal = false;
  }

  /** Score and navigate to Results tab; write progress + console logs */
  public finalizeSubmission() {
    this.clearTimer();

    const total = this.questions.length;
    let correct = 0;
    const breakdown: { question: string; selected: string[]; correct: string[]; isCorrect: boolean }[] = [];

    this.questions.forEach((q, idx) => {
      const selected = (this.selectedAnswers[idx] || []).slice().sort();
      const expected = q.correctOptions.slice().sort();
      const isCorrect = selected.length === expected.length && selected.every((o, i) => o === expected[i]);
      if (isCorrect) correct++;
      breakdown.push({ question: q.question, selected, correct: expected, isCorrect });
    });

    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
    this.scoreSummary = { total, correct, percentage };
    this.perQuestionResult = breakdown;

    // ✅ Pass/Fail threshold (set to your desired value)
    const PASS_THRESHOLD = 70;
    const passed = percentage >= PASS_THRESHOLD;

    if (this.isBrowser) {
      // Persist & log
      try {
        const progress = JSON.parse(localStorage.getItem('cert.progress') || '{}');
        progress.basic = passed ? 'passed' : 'failed';
        localStorage.setItem('cert.progress', JSON.stringify(progress));
      } catch {
        localStorage.setItem('cert.progress', JSON.stringify({ basic: passed ? 'passed' : 'failed' }));
      }

      if (passed) {
        console.log('[Basic] ✅ Test PASSED → Intermediate & Expert will be UNLOCKED on Certification page.');
      } else {
        console.log('[Basic] ❌ Test FAILED → Intermediate & Expert remain locked.');
      }

      // Notify same-tab listeners (Certification page uses this to refresh immediately)
      window.dispatchEvent(new Event('cert-progress-updated'));
    }

    this.submitted = true;
    this.activeTab = 'results';
    this.autoSubmittedByTimer = false;

    console.log('[Basic] Submission → Score:', this.scoreSummary);
  }

  /** Retake (simple reset) */
  retakeTest() {
    const ok = confirm('Start a new attempt? This will clear your previous answers and restart the timer.');
    if (!ok) return;

    this.submitted = false;
    this.currentQuestionIndex = 0;
    this.selectedAnswers = {};
    this.scoreSummary = null;
    this.perQuestionResult = [];
    this.autoSubmittedByTimer = false;

    this.remainingSeconds = this.totalTimeSeconds;
    this.clearTimer();
    this.startTimer();

    this.activeTab = 'take-test';
  }

}
