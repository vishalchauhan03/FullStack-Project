import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css',
})
export class SignupComponent {

  signupForm!: FormGroup;
  isSubmitting = false;


  // UI state for success message
  showSuccess = false;
  secondsLeft = 2; // redirect countdown seconds

  constructor(private fb: FormBuilder, private router: Router) { }



  ngOnInit(): void {
    this.signupForm = this.fb.group({
      username: ['', Validators.required],
      employeeid: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }


  get f() { return this.signupForm.controls; }



  onSubmit(): void {
    if (this.signupForm.valid) {
      // ✅ 1) Log the form data to the console
      const payload = this.signupForm.value;
      console.log('Signup payload:', payload);
      console.table(payload); // print in tabular format

      // Simulate signup success (replace with API call as needed)
      this.showSuccess = true;

      // Start a simple countdown, then navigate
      const interval = setInterval(() => {
        this.secondsLeft--;
        if (this.secondsLeft <= 0) {
          clearInterval(interval);
          this.router.navigate(['/login']);
        }
      }, 1000);

    } else {
      // touch all controls to show errors
      Object.values(this.signupForm.controls).forEach(ctrl => ctrl.markAsTouched());
      console.warn('Signup form invalid:', this.signupForm.value);
  }
}
}
