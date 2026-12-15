import { ChangeDetectorRef, Component, inject } from '@angular/core';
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
  private cdr = inject(ChangeDetectorRef);

  // Сюда вставь ключ из письма Web3Forms (он не секретный)
  private readonly accessKey = '785f13bd-e25a-4b95-84a1-676876b89a7e';

  items: FaqItem[] = FAQ_ITEMS;
  ui = UI;
  lang: Lang = 'ru';

  openedId: number | null = null;
  openedSubId: number | null = null;

  problemText = '';
  sent = false;
  sending = false;
  sendFailed = false;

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

  async send(): Promise<void> {
    const text = this.problemText.trim();
    if (!text || this.sending) {
      return;
    }

    this.sending = true;
    this.sendFailed = false;

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: this.accessKey,
          subject: 'Проблема в компьютерном классе',
          from_name: 'Сайт компьютерных классов',
          message: text,
          language: this.lang === 'kk' ? 'Қазақша' : 'Русский',
        }),
      });
      const result = await response.json();

      if (result.success) {
        this.sent = true;
        this.problemText = '';
      } else {
        this.sendFailed = true;
      }
    } catch {
      this.sendFailed = true;
    } finally {
      this.sending = false;
      this.cdr.markForCheck();
    }
  }

  writeAnother(): void {
    this.sent = false;
    this.sendFailed = false;
  }
}