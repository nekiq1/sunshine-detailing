export type VehicleClass = '1' | '2' | '3' | '4';

export const vehicleClasses: { id: VehicleClass; label: string; details: string }[] = [
  { id: '1', label: '1 класс', details: 'A · B · C' },
  { id: '2', label: '2 класс', details: 'D · E · SUV' },
  { id: '3', label: '3 класс', details: 'F · S · M' },
  { id: '4', label: '4 класс', details: 'XTRA · J' },
];

export type PriceItem = {
  id: string;
  name: string;
  description?: string;
  prices: [string, string, string, string];
  note?: string;
};

export type PriceGroup = {
  id: string;
  title: string;
  eyebrow: string;
  items: PriceItem[];
};

export const priceGroups: PriceGroup[] = [
  {
    id: 'complex-wash',
    title: 'Комплексная мойка',
    eyebrow: 'Чистота снаружи и внутри',
    items: [
      { id: 'basic-wash', name: 'Комплексная мойка базовая', description: 'Двухфазная мойка активным шампунем без сушки, мойка ковриков, уборка пола и сидений пылесосом, чернение резины.', prices: ['1 250 ₽', '1 550 ₽', '1 750 ₽', '1 950 ₽'], note: 'Багажник в уборку не входит.' },
      { id: 'business-wash', name: 'Комплексная мойка бизнес', description: 'Двухфазная мойка, удаление статической грязи, сушка кузова, коврики, пылесос, влажная уборка панелей и мойка стёкол.', prices: ['от 1 750 ₽', 'от 1 990 ₽', '2 590 ₽', '3 090 ₽'], note: 'Багажник в уборку не входит.' },
      { id: 'premium-wash', name: 'Комплексная мойка премиум', description: 'Трёхфазная мойка, удаление битумных пятен и водного камня, защита ЛКП на выбор, сушка кузова, уборка салона и чернение резины.', prices: ['2 990 ₽', '3 490 ₽', '3 990 ₽', '4 490 ₽'], note: 'Багажник в уборку не входит.' },
    ],
  },
  {
    id: 'body-wash',
    title: 'Мойка кузова',
    eyebrow: 'Бережный уход за ЛКП',
    items: [
      { id: 'one-phase', name: 'Однофазная мойка', description: 'Бесконтактная мойка кузова и порогов с активной пеной, сушка стёкол.', prices: ['600 ₽', '700 ₽', '800 ₽', '900 ₽'] },
      { id: 'two-phase', name: 'Двухфазная мойка', description: 'Активный шампунь и удаление статической грязи, сушка кузова.', prices: ['990 ₽', '1 190 ₽', '1 390 ₽', '1 590 ₽'] },
      { id: 'three-phase', name: 'Трёхфазная мойка', description: 'Активный шампунь, нанесение воскового покрытия, сушка кузова.', prices: ['1 100 ₽', '1 300 ₽', '1 500 ₽', '1 790 ₽'] },
      { id: 'technical-wash', name: 'Техническая мойка', description: 'Мойка кузова обычной водой.', prices: ['400 ₽', '500 ₽', '600 ₽', '700 ₽'] },
    ],
  },
  {
    id: 'salon',
    title: 'Мойка салона',
    eyebrow: 'Порядок в каждом сантиметре',
    items: [
      { id: 'salon-cleaning', name: 'Уборка салона', description: 'Мойка и сушка ковриков, уборка пола и сидений пылесосом, влажная уборка салона, полировка пластиковых элементов, мойка стёкол.', prices: ['950 ₽', '950 ₽', '1 200 ₽', '1 200 ₽'] },
      { id: 'vacuum', name: 'Уборка салона пылесосом', prices: ['300 ₽', '300 ₽', '500 ₽', '500 ₽'] },
      { id: 'mats', name: 'Мойка ковриков (4 шт.)', prices: ['200 ₽', '200 ₽', '200 ₽', '200 ₽'] },
      { id: 'glass', name: 'Мойка всех стёкол', prices: ['300 ₽', '300 ₽', '500 ₽', '500 ₽'] },
      { id: 'plastic-polish', name: 'Полироль пластиковых элементов', description: 'Матовая или глянцевая.', prices: ['400 ₽', '400 ₽', '400 ₽', '400 ₽'] },
      { id: 'leather', name: 'Чистка кожаных сидений и обработка крем-кондиционером', prices: ['600 ₽', '600 ₽', '600 ₽', '600 ₽'] },
      { id: 'trunk', name: 'Уборка багажника', prices: ['400 ₽', '400 ₽', '600 ₽', '600 ₽'] },
    ],
  },
  {
    id: 'detailing',
    title: 'Детейлинг',
    eyebrow: 'Восстановление и защита',
    items: [
      { id: 'dry-cleaning', name: 'Химчистка салона', prices: ['12 000 ₽', '12 000 ₽', '16 000 ₽', '16 000 ₽'] },
      { id: 'dry-cleaning-parts', name: 'Химчистка сидений, ковролина, полки багажника', description: 'Без снятия элементов.', prices: ['от 1 500 ₽ / шт.', 'от 1 500 ₽ / шт.', 'от 1 500 ₽ / шт.', 'от 1 500 ₽ / шт.'] },
      { id: 'half-tint', name: 'Тонировка полусферы', prices: ['от 5 000 ₽', 'от 5 000 ₽', 'от 5 000 ₽', 'от 5 000 ₽'] },
      { id: 'side-tint', name: 'Тонировка боковых стёкол', prices: ['3 000 ₽', '3 000 ₽', '3 000 ₽', '3 000 ₽'] },
      { id: 'spot-polish', name: 'Локальная полировка 1 детали', prices: ['1 500 ₽', '1 500 ₽', '1 500 ₽', '1 500 ₽'] },
      { id: 'body-polish', name: 'Восстановительная полировка кузова', prices: ['от 12 000 ₽', 'от 12 000 ₽', 'от 12 000 ₽', 'от 12 000 ₽'] },
      { id: 'deep-polish', name: 'Глубокая полировка кузова', prices: ['от 18 000 ₽', 'от 18 000 ₽', 'от 18 000 ₽', 'от 18 000 ₽'] },
      { id: 'headlights', name: 'Полировка фар', prices: ['2 000 ₽', '2 000 ₽', '2 000 ₽', '2 000 ₽'] },
      { id: 'accessories-install', name: 'Установка магнитолы, музыки, камеры заднего вида, подсветки салона', prices: ['от 3 000 ₽', 'от 3 000 ₽', 'от 3 000 ₽', 'от 3 000 ₽'] },
      { id: 'ppf-risk-zone', name: 'Оклейка бронеплёнкой зоны риска автомобиля', prices: ['от 70 000 ₽', 'от 70 000 ₽', 'от 70 000 ₽', 'от 70 000 ₽'] },
      { id: 'full-wrap', name: 'Оклейка всего автомобиля (бронеплёнка, винил)', prices: ['от 200 000 ₽', 'от 200 000 ₽', 'от 200 000 ₽', 'от 200 000 ₽'] },
    ],
  },
  {
    id: 'extras',
    title: 'Дополнительные услуги',
    eyebrow: 'Финальные штрихи',
    items: [
      { id: 'wax', name: 'Обработка воском кузова', prices: ['300 ₽', '300 ₽', '300 ₽', '300 ₽'] },
      { id: 'quartz', name: 'Кварцевое покрытие кузова', prices: ['500 ₽', '500 ₽', '700 ₽', '700 ₽'] },
      { id: 'polymer', name: 'Полимерное покрытие кузова', prices: ['600 ₽', '600 ₽', '800 ₽', '800 ₽'] },
      { id: 'bitumen', name: 'Очистка битумных пятен с кузова', prices: ['350 ₽', '350 ₽', '350 ₽', '350 ₽'] },
      { id: 'tree-stains', name: 'Удаление пятен тополя и липы', prices: ['350 ₽', '350 ₽', '350 ₽', '350 ₽'] },
      { id: 'insects', name: 'Удаление насекомых', prices: ['350 ₽', '350 ₽', '350 ₽', '350 ₽'] },
      { id: 'tires', name: 'Чернение колёс', prices: ['200 ₽', '200 ₽', '200 ₽', '200 ₽'] },
      { id: 'engine', name: 'Мойка двигателя', prices: ['от 1 500 ₽', 'от 1 500 ₽', 'от 1 500 ₽', 'от 1 500 ₽'] },
      { id: 'rain-front', name: 'Антидождь (лобовое стекло)', prices: ['от 1 500 ₽', 'от 1 500 ₽', 'от 1 500 ₽', 'от 1 500 ₽'] },
      { id: 'rain-all', name: 'Антидождь (все стёкла)', prices: ['от 3 000 ₽', 'от 3 000 ₽', 'от 3 000 ₽', 'от 3 000 ₽'] },
      { id: 'wheels', name: 'Мойка колёс', description: 'Цена за 1 штуку.', prices: ['150 ₽ / шт.', '150 ₽ / шт.', '150 ₽ / шт.', '150 ₽ / шт.'] },
      { id: 'motorcycle', name: 'Мойка мотоцикла', description: 'Экспресс с активной пеной.', prices: ['750 ₽', '750 ₽', '750 ₽', '750 ₽'] },
    ],
  },
];

export const allPriceItems = priceGroups.flatMap((group) => group.items.map((item) => ({ ...item, groupId: group.id, groupTitle: group.title })));

export const serviceCards = [
  {
    id: 'wash',
    title: 'Детейлинг-мойка',
    description: 'От бережной однофазной до трёхфазной мойки с защитным составом.',
    image: 'https://images.pexels.com/photos/20051469/pexels-photo-20051469/free-photo-of-man-spraying-and-cleaning-car.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tag: 'Уход',
  },
  {
    id: 'interior-care',
    title: 'Уход за салоном',
    description: 'Глубокая очистка, деликатная работа с кожей и пластиком.',
    image: 'https://images.pexels.com/photos/5233285/pexels-photo-5233285.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tag: 'Интерьер',
  },
  {
    id: 'polishing',
    title: 'Полировка кузова',
    description: 'Работа с блеском и визуальными дефектами лакокрасочного покрытия.',
    image: 'https://images.pexels.com/photos/14615262/pexels-photo-14615262.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tag: 'Кузов',
  },
  {
    id: 'protection',
    title: 'Защитные покрытия',
    description: 'Воск, кварц, полимер и защитные составы для кузова.',
    image: 'https://images.pexels.com/photos/6026083/pexels-photo-6026083.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tag: 'Защита',
  },
  {
    id: 'ppf',
    title: 'Защитная оклейка',
    description: 'Оклейка отдельных зон или всего автомобиля плёнкой.',
    image: 'https://images.pexels.com/photos/20051463/pexels-photo-20051463/free-photo-of-men-holding-and-spraying-foil-near-cars.jpeg?auto=compress&dpr=1&h=750&w=1260',
    tag: 'Плёнка',
  },
  {
    id: 'tint',
    title: 'Тонировка стёкол',
    description: 'Тонировка боковых стёкол и полусферы.',
    image: 'https://images.pexels.com/photos/31154212/pexels-photo-31154212/free-photo-of-man-installing-tinted-window-film-on-car.jpeg?auto=compress&dpr=1&h=750&w=1260',
    tag: 'Комфорт',
  },
];
