import { FaqItem, FaqSubItem } from './faq-item.model';

// Пока заглушки: 4 одинаковых пункта для вопроса.
function placeholders(sectionId: number): FaqSubItem[] {
  return [1, 2, 3, 4].map((n) => ({
    id: sectionId * 10 + n,
    title: { ru: `Пункт ${n}`, kk: `${n}-тармақ` },
    text: {
      ru: 'Здесь будет текст инструкции.',
      kk: 'Мұнда нұсқаулық мәтіні болады.',
    },
    video: 'videos/instruction.mp4',
    gif: 'gifs/example.gif',
  }));
}

// Один пункт с видео: id, имя файла (без .mp4), название на русском и казахском.
function video(id: number, file: string, ru: string, kk: string): FaqSubItem {
  return {
    id,
    title: { ru, kk },
    text: {
      ru: 'Здесь будет текст инструкции.',
      kk: 'Мұнда нұсқаулық мәтіні болады.',
    },
    video: `videos/${file}.mp4`,
    gif: 'gifs/example.gif',
  };
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    question: { ru: 'Компьютер', kk: 'Компьютер' },
    description: {
      ru: 'Проблемы с компьютером и их решение',
      kk: 'Компьютермен байланысты мәселелер және оларды шешу',
    },
    icon: 'computer',
    subItems: [
      video(101, '1125', 'Название 1', 'Атауы 1'),
      video(102, '1126', 'Название 2', 'Атауы 2'),
      video(103, '4343', 'Название 3', 'Атауы 3'),
      video(104, '23233', 'Название 4', 'Атауы 4'),
      video(105, '4', 'Название 5', 'Атауы 5'),
      video(106, '5', 'Название 6', 'Атауы 6'),
      video(107, '6', 'Название 7', 'Атауы 7'),
      video(108, '7', 'Название 8', 'Атауы 8'),
      video(109, '8', 'Название 9', 'Атауы 9'),
    ],
  },
  {
    id: 2,
    question: { ru: 'Доска', kk: 'Тақта' },
    description: {
      ru: 'Проблемы с доской и оборудованием',
      kk: 'Тақтамен және жабдықпен байланысты мәселелер',
    },
    icon: 'board',
    subItems: [
      {
        id: 21,
        title: { ru: 'Видео 1', kk: '1-бейне' },
        text: {
          ru: 'Здесь будет текст инструкции.',
          kk: 'Мұнда нұсқаулық мәтіні болады.',
        },
        video: 'videos/7.mp4',
        gif: 'gifs/example.gif',
      },
      {
        id: 22,
        title: { ru: 'Видео 2', kk: '2-бейне' },
        text: {
          ru: 'Здесь будет текст инструкции.',
          kk: 'Мұнда нұсқаулық мәтіні болады.',
        },
        video: 'videos/71.mp4',
        gif: 'gifs/example.gif',
      },
    ],
  },
  {
    id: 3,
    question: { ru: 'Кондиционер', kk: 'Кондиционер' },
    description: {
      ru: 'Проблемы с кондиционером',
      kk: 'Кондиционермен байланысты мәселелер',
    },
    icon: 'ac',
    subItems: placeholders(3),
  },
  {
    id: 4,
    question: { ru: 'Щит', kk: 'Қалқан' },
    description: {
      ru: 'Проблемы со щитом',
      kk: 'Қалқанмен байланысты мәселелер',
    },
    icon: 'panel',
    subItems: placeholders(4),
  },
  {
    id: 5,
    question: { ru: 'Другое', kk: 'Басқа' },
    description: {
      ru: 'Опишите проблему, которой нет в списке',
      kk: 'Тізімде жоқ мәселені сипаттаңыз',
    },
    icon: 'other',
    isForm: true,
    subItems: [],
  },
];