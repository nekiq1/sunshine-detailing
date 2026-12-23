import { useCallback, useEffect, useState } from 'react'
import {
  addOrder,
  deleteOrder,
  exportJson,
  loadOrders,
  loadSettings,
  resetAll,
  saveSettings,
  updateOrderStatus,
  type Order,
  type OrderStatus,
  type StudioSettings,
} from '../lib/adminStore'

type Tab = 'all' | OrderStatus
type Panel =
  | 'orders'
  | 'hours'
  | 'contacts'
  | 'prices'
  | 'logo'
  | 'hero'
  | 'works'
  | 'promo'
  | 'legal'
  | 'export'
  | null

const menu: { id: Panel; label: string; icon: string }[] = [
  { id: 'hours', label: 'Часы работы', icon: 'clock' },
  { id: 'contacts', label: 'Контакты', icon: 'pin' },
  { id: 'prices', label: 'Услуги и цены', icon: 'tag' },
  { id: 'logo', label: 'Логотип', icon: 'image' },
  { id: 'hero', label: 'Главное фото', icon: 'photo' },
  { id: 'works', label: 'Работы До/После', icon: 'swap' },
  { id: 'promo', label: 'Акции', icon: 'star' },
  { id: 'legal', label: 'Реквизиты 152-ФЗ', icon: 'doc' },
  { id: 'export', label: 'JSON / Сброс', icon: 'download' },
]

function Icon({ name }: { name: string }) {
  const c = 'w-4 h-4 shrink-0 opacity-70'
  switch (name) {
    case 'clock':
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      )
    case 'pin':
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M12 21s7-5.5 7-11a7 7 0 10-14 0c0 5.5 7 11 7 11z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      )
    case 'tag':
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M20 12l-8 8-9-9V4h7l10 8z" />
          <circle cx="7.5" cy="7.5" r="1.5" fill="currentColor" />
        </svg>
      )
    case 'image':
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
      )
    case 'photo':
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M4 7h3l2-2h6l2 2h3v12H4V7z" />
          <circle cx="12" cy="13" r="3.5" />
        </svg>
      )
    case 'swap':
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M7 8h12M16 5l3 3-3 3M17 16H5M8 13l-3 3 3 3" />
        </svg>
      )
    case 'star':
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M12 3l2.5 6.5L21 11l-5 4.5L17.5 22 12 18.5 6.5 22 8 15.5 3 11l6.5-1.5L12 3z" />
        </svg>
      )
    case 'doc':
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M7 3h8l4 4v14H7V3z" />
          <path d="M15 3v4h4M9 13h6M9 17h4" />
        </svg>
      )
    case 'download':
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M12 4v10M8 10l4 4 4-4M5 18h14" />
        </svg>
      )
    default:
      return <span className={c} />
  }
}

export function Admin() {
  const [orders, setOrders] = useState<Order[]>([])
  const [settings, setSettings] = useState<StudioSettings>(loadSettings())
  const [tab, setTab] = useState<Tab>('all')
  const [panel, setPanel] = useState<Panel>('orders')
  const [locked, setLocked] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', service: '', note: '' })

  const refresh = useCallback(() => {
    setOrders(loadOrders())
    setSettings(loadSettings())
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const filtered =
    tab === 'all' ? orders : orders.filter((o) => o.status === tab)

  const counts = {
    new: orders.filter((o) => o.status === 'new').length,
    work: orders.filter((o) => o.status === 'work').length,
    done: orders.filter((o) => o.status === 'done').length,
  }

  function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    if (locked) return
    addOrder({
      name: form.name.trim(),
      phone: form.phone.trim(),
      service: form.service.trim() || 'Консультация',
      note: form.note.trim(),
    })
    setForm({ name: '', phone: '', service: '', note: '' })
    setShowForm(false)
    refresh()
  }

  function setStatus(id: string, status: OrderStatus) {
    if (locked) return
    updateOrderStatus(id, status)
    refresh()
  }

  function remove(id: string) {
    if (locked) return
    if (!confirm('Удалить заявку?')) return
    deleteOrder(id)
    refresh()
  }

  function saveSettingsForm(e: React.FormEvent) {
    e.preventDefault()
    if (locked) return
    saveSettings(settings)
    alert('Сохранено')
  }

  function doExport() {
    const blob = new Blob([exportJson()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'sunshine-data.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  function doReset() {
    if (!confirm('Сбросить все данные админки?')) return
    resetAll()
    refresh()
  }

  return (
    <div className="min-h-svh bg-[#0a0a0c] text-zinc-100">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0a0a0c]/95 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-3 sm:px-4 h-14 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-black text-xs font-bold shrink-0 shadow-[0_0_12px_rgba(249,115,22,0.4)]">
              S
            </span>
            <div className="min-w-0 hidden sm:block">
              <div className="text-sm font-semibold">Sunshine</div>
              <div className="text-[10px] text-zinc-500">детейлинг · админ</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLocked(!locked)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                locked
                  ? 'border-orange-500/50 text-orange-400'
                  : 'border-white/10 text-zinc-400 hover:text-white'
              }`}
            >
              {locked ? 'Разблокировать' : 'Заблокировать'}
            </button>
            <button
              type="button"
              onClick={() => {
                window.location.hash = ''
              }}
              className="text-xs px-3 py-1.5 rounded-full bg-orange-500 text-black font-medium"
            >
              На сайт
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-3 sm:px-4 py-6 sm:py-10">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Управление студией</h1>
          <p className="text-sm text-zinc-500 mt-1 truncate">{settings.address}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-5">
          {[
            { label: 'Новые', value: counts.new },
            { label: 'В работе', value: counts.work },
            { label: 'Завершены', value: counts.done },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-2xl bg-white/[0.04] border border-white/[0.07] px-2 py-3.5 sm:px-5 text-center"
            >
              <div className="text-xl sm:text-3xl font-semibold">{s.value}</div>
              <div className="text-[10px] sm:text-xs text-zinc-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-2 mb-5">
          <button
            type="button"
            disabled={locked}
            onClick={() => {
              setPanel('orders')
              setShowForm(true)
            }}
            className="flex-1 py-3.5 rounded-full bg-orange-500 hover:bg-orange-400 disabled:opacity-50 text-black font-medium text-sm transition-colors shadow-[0_0_20px_rgba(249,115,22,0.25)]"
          >
            + Добавить заявку
          </button>
          <button
            type="button"
            onClick={() => setPanel('hours')}
            className="sm:w-44 py-3.5 rounded-full border border-white/10 text-zinc-300 text-sm hover:bg-white/5"
          >
            Часы работы
          </button>
        </div>

        {/* Menu like GrafFar — text + icon */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
          {menu.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setPanel(item.id)}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-full border text-left text-sm transition-colors ${
                panel === item.id
                  ? 'border-orange-500/50 text-white bg-orange-500/10'
                  : 'border-white/10 text-zinc-300 hover:border-orange-500/35 hover:text-white'
              }`}
            >
              <Icon name={item.icon} />
              <span className="flex-1">{item.label}</span>
              {item.id === 'promo' && (
                <span className="text-xs text-zinc-500">{settings.promoCount}</span>
              )}
            </button>
          ))}
        </div>

        {/* Panels */}
        {panel === 'hours' && (
          <PanelBox title="Часы работы" onClose={() => setPanel('orders')}>
            <form onSubmit={saveSettingsForm} className="space-y-3">
              <input
                value={settings.hours}
                onChange={(e) => setSettings({ ...settings, hours: e.target.value })}
                disabled={locked}
                className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-sm outline-none focus:border-orange-500/50"
              />
              <button type="submit" disabled={locked} className="px-5 py-2.5 rounded-full bg-orange-500 text-black text-sm font-medium disabled:opacity-50">
                Сохранить
              </button>
            </form>
          </PanelBox>
        )}

        {panel === 'contacts' && (
          <PanelBox title="Контакты" onClose={() => setPanel('orders')}>
            <form onSubmit={saveSettingsForm} className="space-y-3">
              <label className="block text-xs text-zinc-500">Телефон</label>
              <input
                value={settings.phone}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                disabled={locked}
                className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-sm outline-none focus:border-orange-500/50"
              />
              <label className="block text-xs text-zinc-500">Адрес</label>
              <input
                value={settings.address}
                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                disabled={locked}
                className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-sm outline-none focus:border-orange-500/50"
              />
              <button type="submit" disabled={locked} className="px-5 py-2.5 rounded-full bg-orange-500 text-black text-sm font-medium disabled:opacity-50">
                Сохранить
              </button>
            </form>
          </PanelBox>
        )}

        {panel === 'export' && (
          <PanelBox title="JSON / Сброс" onClose={() => setPanel('orders')}>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={doExport} className="px-5 py-2.5 rounded-full bg-orange-500 text-black text-sm font-medium">
                Скачать JSON
              </button>
              <button type="button" onClick={doReset} disabled={locked} className="px-5 py-2.5 rounded-full border border-red-500/40 text-red-400 text-sm disabled:opacity-50">
                Сбросить всё
              </button>
            </div>
          </PanelBox>
        )}

        {(panel === 'prices' || panel === 'logo' || panel === 'hero' || panel === 'works' || panel === 'promo' || panel === 'legal') && (
          <PanelBox
            title={menu.find((m) => m.id === panel)?.label || ''}
            onClose={() => setPanel('orders')}
          >
            <p className="text-sm text-zinc-500">
              Раздел готов к подключению CMS. Сейчас данные прайса и работ правятся в коде (
              <code className="text-orange-400/80">src/data/</code>
              ). В продакшене сюда можно вывести редактор.
            </p>
          </PanelBox>
        )}

        {/* Add form */}
        {showForm && (
          <div className="mb-6 rounded-2xl border border-orange-500/30 bg-orange-500/5 p-4 sm:p-5">
            <h3 className="font-medium mb-3">Новая заявка</h3>
            <form onSubmit={handleAdd} className="grid sm:grid-cols-2 gap-3">
              <input
                required
                placeholder="Имя"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-sm outline-none focus:border-orange-500/50"
              />
              <input
                required
                placeholder="Телефон"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-sm outline-none focus:border-orange-500/50"
              />
              <input
                placeholder="Услуга"
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-sm outline-none focus:border-orange-500/50"
              />
              <input
                placeholder="Комментарий"
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
                className="px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-sm outline-none focus:border-orange-500/50"
              />
              <div className="sm:col-span-2 flex gap-2">
                <button type="submit" className="px-5 py-2.5 rounded-full bg-orange-500 text-black text-sm font-medium">
                  Сохранить
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-5 py-2.5 rounded-full border border-white/10 text-sm text-zinc-400"
                >
                  Отмена
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Orders */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <h2 className="text-lg font-medium">
              Заявки <span className="text-zinc-500">({orders.length})</span>
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all' as Tab, label: 'Все' },
                  { id: 'new' as Tab, label: 'Новая' },
                  { id: 'work' as Tab, label: 'В работе' },
                  { id: 'done' as Tab, label: 'Завершена' },
                ]
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`px-3 py-1.5 rounded-full text-xs transition-colors ${
                    tab === t.id
                      ? 'bg-orange-500 text-black font-medium'
                      : 'bg-white/5 text-zinc-400 hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-white/5 bg-white/[0.02] px-5 py-10 text-center text-sm text-zinc-500">
              Заявок с таким статусом пока нет. Нажмите «Добавить заявку».
            </div>
          ) : (
            <ul className="space-y-2">
              {filtered.map((o) => (
                <li
                  key={o.id}
                  className="rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3.5 flex flex-col gap-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm">{o.name}</div>
                      <div className="text-xs text-zinc-500 truncate">
                        {o.phone} · {o.service}
                        {o.note ? ` · ${o.note}` : ''}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      {(['new', 'work', 'done'] as OrderStatus[]).map((st) => (
                        <button
                          key={st}
                          type="button"
                          disabled={locked}
                          onClick={() => setStatus(o.id, st)}
                          className={`px-2 py-1 rounded-full border transition-colors ${
                            o.status === st
                              ? st === 'new'
                                ? 'border-orange-500/50 bg-orange-500/20 text-orange-400'
                                : st === 'work'
                                  ? 'border-sky-500/50 bg-sky-500/20 text-sky-400'
                                  : 'border-emerald-500/50 bg-emerald-500/20 text-emerald-400'
                              : 'border-white/10 text-zinc-500 hover:text-white'
                          }`}
                        >
                          {st === 'new' ? 'Новая' : st === 'work' ? 'В работе' : 'Готово'}
                        </button>
                      ))}
                      <button
                        type="button"
                        disabled={locked}
                        onClick={() => remove(o.id)}
                        className="px-2 py-1 text-zinc-600 hover:text-red-400 disabled:opacity-40"
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <p className="mt-10 text-center text-xs text-zinc-600">
          Данные хранятся в localStorage браузера · демо для портфолио
        </p>
      </main>
    </div>
  )
}

function PanelBox({
  title,
  children,
  onClose,
}: {
  title: string
  children: React.ReactNode
  onClose: () => void
}) {
  return (
    <div className="mb-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-medium">{title}</h3>
        <button type="button" onClick={onClose} className="text-xs text-zinc-500 hover:text-white">
          Закрыть
        </button>
      </div>
      {children}
    </div>
  )
}
