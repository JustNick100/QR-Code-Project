export type Lang = 'ru' | 'kk';
export type Translated = Record<Lang, string>;

export interface FaqSubItem {
  id: number;
  title: Translated;
  text: Translated;
  video: string;
  gif: string;
}

export interface FaqItem {
  id: number;
  question: Translated;
  isForm?: boolean;
  subItems: FaqSubItem[];
}