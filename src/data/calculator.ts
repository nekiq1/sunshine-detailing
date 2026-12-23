/** Simple quote matrix — numbers only for calc, display formatted in UI */

export type CarClassId = '1' | '2' | '3' | '4'

export const carClasses: { id: CarClassId; label: string; short: string }[] = [
  { id: '1', label: '1 класс (A, B, C)', short: '1 кл.' },
  { id: '2', label: '2 класс (D, E, SUV)', short: '2 кл.' },
  { id: '3', label: '3 класс (F, S, M)', short: '3 кл.' },
  { id: '4', label: '4 класс (XTRA, J)', short: '4 кл.' },
]

export interface CalcService {
  id: string
  title: string
  group: string
  /** price per class; 0 = from / on request */
  prices: Record<CarClassId, number>
  from?: boolean
}

export const calcServices: CalcService[] = [
  {
    id: 'complex-base',
    title: 'Комплекс Базовая',
    group: 'Мойка',
    prices: { '1': 1250, '2': 1550, '3': 1750, '4': 1950 },
  },
  {
    id: 'complex-biz',
    title: 'Комплекс Бизнес',
    group: 'Мойка',
    from: true,
    prices: { '1': 1750, '2': 1990, '3': 2590, '4': 3090 },
  },
  {
    id: 'complex-prem',
    title: 'Комплекс Премиум',
    group: 'Мойка',
    prices: { '1': 2990, '2': 3490, '3': 3990, '4': 4490 },
  },
  {
    id: 'body-2phase',
    title: 'Двухфазная мойка кузова',
    group: 'Мойка',
    prices: { '1': 990, '2': 1190, '3': 1390, '4': 1590 },
  },
  {
    id: 'body-3phase',
    title: 'Трёхфазная мойка кузова',
    group: 'Мойка',
    prices: { '1': 1100, '2': 1300, '3': 1500, '4': 1790 },
  },
  {
    id: 'interior-clean',
    title: 'Уборка салона',
    group: 'Салон',
    prices: { '1': 950, '2': 950, '3': 1200, '4': 1200 },
  },
  {
    id: 'chem',
    title: 'Химчистка салона',
    group: 'Детейлинг',
    prices: { '1': 12000, '2': 12000, '3': 16000, '4': 16000 },
  },
  {
    id: 'polish-restore',
    title: 'Восстановительная полировка',
    group: 'Детейлинг',
    from: true,
    prices: { '1': 12000, '2': 12000, '3': 12000, '4': 12000 },
  },
  {
    id: 'polish-deep',
    title: 'Глубокая полировка',
    group: 'Детейлинг',
    from: true,
    prices: { '1': 18000, '2': 18000, '3': 18000, '4': 18000 },
  },
  {
    id: 'headlights',
    title: 'Полировка фар',
    group: 'Детейлинг',
    prices: { '1': 2000, '2': 2000, '3': 2000, '4': 2000 },
  },
  {
    id: 'ppf-zones',
    title: 'Оклейка зон риска',
    group: 'PPF',
    from: true,
    prices: { '1': 70000, '2': 70000, '3': 70000, '4': 70000 },
  },
  {
    id: 'ppf-full',
    title: 'Оклейка всего авто',
    group: 'PPF',
    from: true,
    prices: { '1': 200000, '2': 200000, '3': 200000, '4': 200000 },
  },
]

export function formatPrice(n: number, from?: boolean): string {
  const s = n.toLocaleString('ru-RU') + ' ₽'
  return from ? `от ${s}` : s
}
