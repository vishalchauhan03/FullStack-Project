import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface QuestionResponse {
  questionId: number;
  questionText: string;
  options: { id: number; text: string }[];
  correctOptionIds: number[];
}


@Injectable({
  providedIn: 'root'
})
export class CertificationService {

  
private apiUrl = 'http://localhost:5180/api/questions/with-options';
private apiUrlExpert = 'http://localhost:5180/api/Questions';

  constructor(private http: HttpClient) {}

  getQuestions(): Observable<QuestionResponse[]> {
    return this.http.get<QuestionResponse[]>(this.apiUrl);
  }

  getExpertQuestions(): Observable<QuestionResponse[]> {
    return this.http.get<QuestionResponse[]>(this.apiUrlExpert);
  }
} 
