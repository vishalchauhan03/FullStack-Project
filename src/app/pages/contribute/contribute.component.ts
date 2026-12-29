import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contribute',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './contribute.component.html',
  styleUrls: ['./contribute.component.css']
})
export class ContributeComponent implements OnInit {
  contributeForm!: FormGroup;
  domains: string[] = ['Ad Sales', 'Marketing', 'Finance'];
  adSalesApps: string[] = ['Linear Ad Sales', 'Digital Ad Sales', 'Programmatic'];
  selectedFile: File | null = null;
  activeTab: 'business' | 'questionnaire' = 'business';

  constructor(private fb: FormBuilder) {} 

  ngOnInit(): void {
    this.contributeForm = this.fb.group({
      username: [{ value: '206613474', disabled: true }],
      domain: ['Ad Sales', Validators.required],
      adSalesApp: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  setTab(tab: 'business' | 'questionnaire'): void {
    this.activeTab = tab;
  }

  onFileSelect(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      const maxSize = 40 * 1024 * 1024; // 40 MB in bytes
      
      if (file.size > maxSize) {
        alert('File size must not exceed 40 MB.');
        input.value = ''; // Clear the input
        this.selectedFile = null;
        return;
      }
      
      this.selectedFile = file;
    }
  }

  onUpload(): void {
    if (this.selectedFile) {
      console.log('Uploading file:', this.selectedFile.name);
      // Implement actual upload logic here
      // Example: this.fileUploadService.upload(this.selectedFile).subscribe(...)
    } else {
      alert('Please select a file first.');
    }
  }

  onSubmit(): void {
    if (this.contributeForm.valid) {
      const formData = {
        ...this.contributeForm.getRawValue(),
        file: this.selectedFile
      };
      console.log('Form submitted:', formData);
      // Implement API call here
      // Example: this.apiService.submitContribution(formData).subscribe(...)
    } else {
      alert('Please fill in all required fields.');
    }
  }
}