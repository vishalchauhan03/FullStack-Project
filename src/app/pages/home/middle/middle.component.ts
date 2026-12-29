import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common'

@Component({
  selector: 'app-middle',
  imports: [],
  templateUrl: './middle.component.html',
  styleUrl: './middle.component.css'
})
export class MiddleComponent {

  // chatbot.component.ts
  message: string = '';
  suggestions: string[] = [];
speak(text: string) {
  const utterance = new SpeechSynthesisUtterance(text);
  speechSynthesis.speak(utterance);
}

getSuggestions(userInput: string) {
  // Call your AI API here
}


}
