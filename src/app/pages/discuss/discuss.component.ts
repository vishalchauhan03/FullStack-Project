import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // Needed for ngModel
import { QuillModule } from 'ngx-quill';

@Component({
  selector: 'app-discuss',
  standalone: true, // If you're using Angular standalone components
  imports: [FormsModule, QuillModule], // Import FormsModule and QuillModule
  templateUrl: './discuss.component.html',
  styleUrls: ['./discuss.component.css']
})
export class DiscussComponent {
  blog = {
    title: '',
    body: '',
    textFormat: 'filtered-html',
    businessPref: '' // Changed default to empty string to require selection
  };

  /**
   * Validates if all required fields are filled
   * @returns boolean indicating if form is valid
   */
  isFormValid(): boolean {
    return !!(
      this.blog.title &&
      this.blog.title.trim() !== '' &&
      this.blog.body &&
      this.blog.body.trim() !== '' &&
      this.blog.businessPref &&
      this.blog.businessPref !== ''
    );
  }

  editorModules = {
    toolbar: [
      ['bold', 'italic', 'underline', 'strike'],       // text styles
      [{ 'header': [1, 2, 3, 4, 5, 6, false] }],       // headers
      [{ 'font': [] }],                                // font family
      [{ 'size': ['small', false, 'large', 'huge'] }],// font sizes
      [{ 'color': [] }, { 'background': [] }],        // colors
      [{ 'list': 'ordered' }, { 'list': 'bullet' }],   // lists
      [{ 'indent': '-1' }, { 'indent': '+1' }],        // indent
      [{ 'align': [] }],                               // alignment
      [{ 'direction': 'rtl' }],                        // text direction
      ['blockquote', 'code-block'],                   // blockquote & code
      ['link', 'image'],                              // media  
      ['clean']                                       // remove formatting
    ],
    autoLinks : true
  };

  /**
   * Saves the blog entry
   */
  saveBlog() {
    if (!this.isFormValid()) {
      alert('Please fill in all required fields: Title, Body, and Business Preferences.');
      return;
    }
    console.log('Blog saved:', this.blog);
    alert('Blog entry saved successfully!');
  }

  /**
   * Previews the blog entry
   */
  previewBlog() {
    console.log('Preview blog:', this.blog);
    alert(`Preview:\nTitle: ${this.blog.title}\nBody: ${this.blog.body}\nBusiness Preference: ${this.blog.businessPref}`);
  }
}