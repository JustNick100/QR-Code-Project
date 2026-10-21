import { Component } from '@angular/core';
import { FAQ_ITEMS } from '../faq-data';
import { FaqItem, Lang, Translated } from '../faq-item.model';
import { UI } from '../ui-texts';

@Component({
  selector: 'app-faq',
  imports: [],
  templateUrl: './faq.html',
  styleUrl: './faq.css',
})
export class Faq {
  items: FaqItem[] = FAQ_ITEMS;
  ui = UI;
  lang: Lang = 'ru';

  openedId: number | null = null;
  openedSubId: number | null = null;

  problemText = '';
  sent = false;

  setLang(lang: Lang): void {
    this.lang = lang;
    document.documentElement.lang = lang;
  }

  t(value: Translated): string {
    return value[this.lang];
  }

  toggle(id: number): void {
    this.openedId = this.openedId === id ? null : id;
    this.openedSubId = null;
  }

  toggleSub(id: number): void {
    this.openedSubId = this.openedSubId === id ? null : id;
  }

  onProblemInput(event: Event): void {
    this.problemText = (event.target as HTMLTextAreaElement).value;
  }

  send(): void {
    const text = this.problemText.trim();
    if (!text) {
      return;
    }
    // Здесь позже появится настоящая отправка
    console.log('Проблема:', text);
    this.sent = true;
    this.problemText = '';
  }

  writeAnother(): void {
    this.sent = false;
  }
}