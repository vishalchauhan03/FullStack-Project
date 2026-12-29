import { Component, OnInit, OnDestroy, Inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Router, NavigationEnd } from '@angular/router';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { filter, Subscription } from 'rxjs';


@Component({
  selector: 'app-certification',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './certification.component.html',
  styleUrls: ['./certification.component.css']
})
export class CertificationComponent implements OnInit, OnDestroy {

  /** Modal state */
  showInstructionsModal = false;
  levelTitle = ''; // 'Basic' | 'Intermediate' | 'Expert'
  pendingRoute: string | null = null;

  /** Unlock flags */
  hasPassedBasic = false; // ✅ Your HTML uses this to enable Intermediate & Expert

  /** Instructions (plain list) */
  instructionsText: string[] = [
    'Read all questions carefully before answering.',
    'Do not refresh or close the browser during the test.',
    'Ensure a stable internet connection throughout the test.',
    'Complete the test in one sitting; there is no pause option.',
    'Manage your time wisely; keep an eye on the timer.',
    'Do not use external help or resources unless allowed.',
    'Answer all questions before submitting the test.',
    'Click “Submit” only when you are sure of your answers.',
    'Once submitted, you cannot change your answers.',
    'If you face technical issues, contact support immediately.'
  ];

  /** ✅ Single checkbox reactive form */
  instructionsForm: FormGroup;
  get agree(): FormControl<boolean | null> {
    return this.instructionsForm.get('agree') as FormControl<boolean | null>;
  }

  /** Environment */
  private isBrowser = false;

  constructor(
    private router: Router,
    private fb: FormBuilder,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.instructionsForm = this.fb.group({
      agree: this.fb.control(false, Validators.requiredTrue)
    });
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.refreshProgress();

    if (this.isBrowser) {
      // Listen for progress changes from any page (custom event + storage in other tabs)
      window.addEventListener('cert-progress-updated', this.triggerRefresh);
      window.addEventListener('storage', this.storageHandler);
    }
  }

  ngOnDestroy(): void {
    if (this.isBrowser) {
      window.removeEventListener('cert-progress-updated', this.triggerRefresh);
      window.removeEventListener('storage', this.storageHandler);
    }
  }

  /** Custom event handler to refresh state immediately */
  private triggerRefresh = () => this.refreshProgress();

  /** Storage event handler from other tabs/windows */
  private storageHandler = (e: StorageEvent) => {
    if (e.key === 'cert.progress') {
      this.refreshProgress();
    }
  };

  /** 🔁 Read unlock state from localStorage and log changes */
  private refreshProgress() {
    if (!this.isBrowser) {
      this.hasPassedBasic = false;
      return;
    }

    const prev = this.hasPassedBasic;

    try {
      const raw = localStorage.getItem('cert.progress');
      const progress = raw ? JSON.parse(raw) : {};
      this.hasPassedBasic = progress?.basic === 'passed';
    } catch {
      this.hasPassedBasic = false;
    }

    // Console visibility
    if (!prev && this.hasPassedBasic) {
      console.log('[Certification] ✅ Basic PASSED → Intermediate & Expert UNLOCKED');
    } else if (prev && !this.hasPassedBasic) {
      console.log('[Certification] ℹ️ Basic not passed → Intermediate & Expert remain locked');
    } else {
      console.log('[Certification] Current unlock status → hasPassedBasic =', this.hasPassedBasic);
    }
  }

  /** Open modal for chosen level (gate using hasPassedBasic) */
  openInstructions(level: 'basic' | 'intermediate' | 'expert') {
    if ((level === 'intermediate' || level === 'expert') && !this.hasPassedBasic) {
      console.log(`[Certification] ⛔ Blocked: ${level} requires Basic to be passed.`);
      return;
    }

    this.pendingRoute = `/business/certification/${level}`;
    this.levelTitle = level.charAt(0).toUpperCase() + level.slice(1);

    // Reset single checkbox and show modal
    this.agree.setValue(false);
    this.instructionsForm.markAsPristine();
    this.instructionsForm.markAsUntouched();
    this.showInstructionsModal = true;
  }

  cancelInstructions() {
    this.showInstructionsModal = false;
    this.pendingRoute = null;
    this.levelTitle = '';
  }

  proceedToTest() {
    if (this.instructionsForm.invalid) {
      this.agree.markAsTouched();
      return;
    }
    const target = this.pendingRoute;
    this.cancelInstructions();
    if (target) {
      this.router.navigateByUrl(target);
    }
  }

  goBack() {
    this.router.navigateByUrl('/business');
  }

}
