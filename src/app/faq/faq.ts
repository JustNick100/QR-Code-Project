import { Component } from '@angular/core';
import { FAQ_ITEMS } from '../faq-data';
import { FaqItem } from '../faq-item.model';

@Component({
  selector: 'app-faq',
  imports: [],
  templateUrl: './faq.html',
  styleUrl: './faq.css',
})
export class Faq {
  items: FaqItem[] = FAQ_ITEMS;
  openedId: number | null = null;

  toggle(id: number): void {
    this.openedId = this.openedId === id ? null : id;
  }
}