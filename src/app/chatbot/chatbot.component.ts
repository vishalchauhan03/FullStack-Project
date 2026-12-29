
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NgIf } from '@angular/common';



@Component({
  selector: 'app-chatbot',
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css'],
  standalone: true,
  imports: [NgIf]
})
export class ChatbotComponent {
  isOpen = false;

  constructor(private router: Router) {}

  toggleChat() {
    this.isOpen = !this.isOpen;
  }

  navigateTo(page: string) {
    this.router.navigate([page]);
    this.isOpen = false;
  }
}