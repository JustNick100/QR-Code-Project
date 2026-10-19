import { Component, signal } from '@angular/core';
import { Faq } from './faq/faq';


@Component({
  imports: [Faq],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('computer-lab-help');
}
