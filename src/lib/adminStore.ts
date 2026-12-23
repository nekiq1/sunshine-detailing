export type OrderStatus = 'new' | 'work' | 'done'

export interface Order {
  id: string
  name: string
  phone: string
  service: string
  note: string
  status: OrderStatus
  createdAt: string
}

export interface StudioSettings {
  phone: string
  address: string
  hours: string
  promoCount: number
}

const ORDERS_KEY = 'sunshine_orders'
const SETTINGS_KEY = 'sunshine_settings'

const defaultSettings: StudioSettings = {
  phone: '+7 (909) 000-69-44',
  address: 'Екатеринбург, ул. Молодогвардейцев, 2Д',
  hours: 'По записи · уточняйте по телефону',
  promoCount: 0,
}

function uid() {
  return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`
}

export function loadOrders(): Order[] {
  try {
    const raw = localStorage.getItem(ORDERS_KEY)
    if (!raw) return seedOrders()
    return JSON.parse(raw) as Order[]
  } catch {
    return seedOrders()
  }
}

function seedOrders(): Order[] {
  const seed: Order[] = [
    {
      id: uid(),
      name: 'Иван',
      phone: '+7 909 111-22-33',
      service: 'Комплекс БИЗНЕС',
      note: 'SUV, желательно утро',
      status: 'new',
      createdAt: new Date().toISOString(),
    },
  ]
  saveOrders(seed)
  return seed
}

export function saveOrders(orders: Order[]) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
}

export function addOrder(input: Omit<Order, 'id' | 'createdAt' | 'status'> & { status?: OrderStatus }): Order {
  const orders = loadOrders()
  const order: Order = {
    ...input,
    id: uid(),
    status: input.status || 'new',
    createdAt: new Date().toISOString(),
  }
  orders.unshift(order)
  saveOrders(orders)
  return order
}

export function updateOrderStatus(id: string, status: OrderStatus) {
  const orders = loadOrders().map((o) => (o.id === id ? { ...o, status } : o))
  saveOrders(orders)
  return orders
}

export function deleteOrder(id: string) {
  const orders = loadOrders().filter((o) => o.id !== id)
  saveOrders(orders)
  return orders
}

export function loadSettings(): StudioSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (!raw) return { ...defaultSettings }
    return { ...defaultSettings, ...JSON.parse(raw) }
  } catch {
    return { ...defaultSettings }
  }
}

export function saveSettings(s: StudioSettings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(s))
}

export function exportJson() {
  return JSON.stringify({ orders: loadOrders(), settings: loadSettings() }, null, 2)
}

export function resetAll() {
  localStorage.removeItem(ORDERS_KEY)
  localStorage.removeItem(SETTINGS_KEY)
}
