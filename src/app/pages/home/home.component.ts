import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LowerComponent } from './lower/lower.component';
import { MiddleComponent } from './middle/middle.component';
import { UpperComponent } from './upper/upper.component';

@Component({
  selector: 'app-home',
  imports: [RouterOutlet,LowerComponent,MiddleComponent,UpperComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
