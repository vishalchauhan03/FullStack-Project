import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from "@angular/router";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginForm!: FormGroup;
  showSuccess = false;
  secondsLeft = 2; // countdown before redirect

  constructor(private fb: FormBuilder, private router: Router) { }


  ngOnInit(): void {
    this.loginForm = this.fb.group({
      identifier: ['', Validators.required], // ✅ Single field for username or employee ID
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }


  get f() {
    return this.loginForm.controls;
  }


  onSubmit(): void {
    if (this.loginForm.valid) {
      // Log login data to console
      const payload = this.loginForm.value;
      console.log('Login payload:', payload);
      console.table(payload);

      // Show success message
      this.showSuccess = true;

      // Countdown then redirect (e.g., to dashboard or home)
      const interval = setInterval(() => {
        this.secondsLeft--;
        if (this.secondsLeft <= 0) {
          clearInterval(interval);
          this.router.navigate(['/home']); // Change to your home/dashboard route
        }
      }, 1000);
    } else {
      Object.values(this.loginForm.controls).forEach(ctrl => ctrl.markAsTouched());
      console.warn('Login form invalid:', this.loginForm.value);
    }
  }
  
}
