export type Lang = 'ru' | 'kk';
export type Translated = Record<Lang, string>;
export type SectionIcon = 'computer' | 'board' | 'ac' | 'panel' | 'other';

export interface FaqSubItem {
  id: number;
  title: Translated;
  text: Translated;
  video?: string;
}

export interface FaqItem {
  id: number;
  question: Translated;
  description: Translated;
  icon: SectionIcon;
  isForm?: boolean;
  subItems: FaqSubItem[];
}