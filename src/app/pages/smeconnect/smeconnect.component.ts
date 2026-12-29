import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgForm } from '@angular/forms';
declare var window: any; // for Bootstrap modal

@Component({
  imports: [
    FormsModule,
    CommonModule,
  ],
  templateUrl: './smeconnect.component.html',
  styleUrl: './smeconnect.component.css'
})
export class SmeconnectComponent {

  @ViewChild('confirmSubmitModal') confirmSubmitModal!: ElementRef;
  formRef!: NgForm; // store form reference
  activeTab: 'sme' | 'change' = 'sme'; // default tab
  form = {
    subject: '',
    question: '',
    description: '',
    setupDate: '',
    hour: '',
    minute: '',
    ampm: '' // default value, can be 'am' or 'pm'
  };


  hours = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0')); // 01 to 12
  minutes = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));   // 00 to 59


  onSubmit(form: NgForm) {
    if (form.invalid) {
      Object.values(form.controls).forEach(control => {
        control.markAsTouched();
      });
      return;
    }
    // Proceed with form submission
    console.log('Form submitted:', this.form);
  }


  openModal() {
   // const modalElement = document.getElementById('confirmSubmitModal');
   // const modal = new window.bootstrap.Modal(modalElement);
   // modal.show();
  }


  confirmSubmit() {
    console.log('Form submitted:', this.form);
    const modalElement = document.getElementById('confirmSubmitModal');
    const modal = window.bootstrap.Modal.getInstance(modalElement);
    modal.hide();

    // Reset form model
    this.form = {
      subject: '',
      question: '',
      description: '',
      setupDate: '',
      hour: '',
      minute: '',
      ampm: ''
    };
    // Reset form state
    this.formRef.resetForm();
  }


  validateAndOpenModal(form: NgForm) {
    if (form.invalid) {
      Object.values(form.controls).forEach(control => control.markAsTouched());
      return; // Don't open modal
    }
    this.formRef = form; // store reference for later reset
    const modalElement = document.getElementById('confirmSubmitModal');
    const modal = new (window as any).bootstrap.Modal(modalElement);
    modal.show();
  }


  setActiveTab(tab: 'sme' | 'change') {
    this.activeTab = tab;
  }

}