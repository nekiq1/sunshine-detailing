export interface WorkItem {
  id: string
  title: string
  category: string
  image: string
  description: string
}

/** Detailing-themed images (foam, wash, polish, interior) */
export const works: WorkItem[] = [
  {
    id: '1',
    title: 'Трёхфазная мойка',
    category: 'Мойка',
    image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=480&h=320&fit=crop&q=70',
    description: 'Пена, ручная мойка, сушка',
  },
  {
    id: '2',
    title: 'Детейлинг кузова',
    category: 'Кузов',
    image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=480&h=320&fit=crop&q=70',
    description: 'Блеск после комплекса',
  },
  {
    id: '3',
    title: 'Уход за салоном',
    category: 'Салон',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=480&h=320&fit=crop&q=70',
    description: 'Химчистка и полироль',
  },
  {
    id: '4',
    title: 'Премиум комплекс',
    category: 'Комплекс',
    image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=480&h=320&fit=crop&q=70',
    description: 'Мойка + защита + блеск',
  },
  {
    id: '5',
    title: 'Полировка ЛКП',
    category: 'Полировка',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=480&h=320&fit=crop&q=70',
    description: 'Глубокий блеск кузова',
  },
]

export const serviceCards = [
  {
    id: 'wash',
    title: 'Мойка',
    subtitle: 'Одно-, двух-, трёхфазная и комплексы',
    image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800&h=500&fit=crop&q=75',
  },
  {
    id: 'polish',
    title: 'Полировка',
    subtitle: 'Локальная, восстановительная, фары',
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&h=500&fit=crop&q=75',
  },
  {
    id: 'interior',
    title: 'Химчистка',
    subtitle: 'Салон, сиденья, багажник',
    image: 'https://images.unsplash.com/photo-1485291571150-772bcfc10da5?w=800&h=500&fit=crop&q=75',
  },
  {
    id: 'ppf',
    title: 'Защита PPF',
    subtitle: 'Зоны риска и полный кузов',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=500&fit=crop&q=75',
  },
]
