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

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    question: { ru: 'Компьютер', kk: 'Компьютер' },
    subItems: [
      {
        id: 11,
        title: { ru: 'Не включается', kk: 'Қосылмайды' },
        text: {
          ru: 'Проверьте, что кабель питания плотно вставлен в системный блок и розетку.',
          kk: 'Қуат кабелінің жүйелік блокқа және розеткаға мықтап қосылғанын тексеріңіз.',
        },
        video: 'videos/instruction.mp4',
        gif: 'gifs/example.gif',
      },
      {
        id: 12,
        title: { ru: 'Нет изображения на мониторе', kk: 'Мониторда сурет жоқ' },
        text: {
          ru: 'Убедитесь, что монитор включён и кабель к нему надёжно подключён.',
          kk: 'Монитордың қосулы екеніне және кабельдің берік қосылғанына көз жеткізіңіз.',
        },
        video: 'videos/instruction.mp4',
        gif: 'gifs/example.gif',
      },
      {
        id: 13,
        title: {
          ru: 'Не работает мышь или клавиатура',
          kk: 'Тінтуір немесе пернетақта жұмыс істемейді',
        },
        text: {
          ru: 'Переподключите устройство в другой USB-порт.',
          kk: 'Құрылғыны басқа USB-портқа қайта қосыңыз.',
        },
        video: 'videos/instruction.mp4',
        gif: 'gifs/example.gif',
      },
      {
        id: 14,
        title: { ru: 'Компьютер завис', kk: 'Компьютер қатып қалды' },
        text: {
          ru: 'Подождите минуту. Если не помогло, сообщите дежурному лаборанту.',
          kk: 'Бір минут күтіңіз. Көмектеспесе, кезекші лаборантқа хабарлаңыз.',
        },
        video: 'videos/instruction.mp4',
        gif: 'gifs/example.gif',
      },
    ],
  },
  { id: 2, question: { ru: 'Доска', kk: 'Тақта' }, subItems: placeholders(2) },
  { id: 3, question: { ru: 'Кондиционер', kk: 'Кондиционер' }, subItems: placeholders(3) },
  { id: 4, question: { ru: 'Щит', kk: 'Қалқан' }, subItems: placeholders(4) },
  { id: 5, question: { ru: 'Другое', kk: 'Басқа' }, isForm: true, subItems: [] },
];