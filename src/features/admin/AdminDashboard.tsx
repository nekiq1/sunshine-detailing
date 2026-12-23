import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft, ArrowUpRight, CarFront, Check, Download, ImagePlus, LayoutDashboard,
  MonitorCog, Paintbrush, Plus, Save, Trash2, Users, LogOut,
} from 'lucide-react';
import Brand from '../../components/Brand';
import { priceGroups, vehicleClasses, type PriceGroup } from '../../../data/pricing';
import { galleryDefaults } from '../../../data/gallery';
import {
  appearancePresets, deleteLead, exportLeadsCsv, getGallery, getLeads, getSiteAppearance,
  getSiteContent, getStoredPrices, saveGallery, savePrices, saveSiteAppearance, saveSiteContent,
  updateLead, createId, type GalleryItem, type Lead, type LeadStatus, type SiteAppearance, type SiteContent,
} from '../../lib/storage';

type Tab = 'overview' | 'leads' | 'prices' | 'gallery' | 'site' | 'colors';
type LeadFilter = 'all' | LeadStatus;

const leadStatuses: { value: LeadFilter; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'new', label: 'Новые' },
  { value: 'in-progress', label: 'В работе' },
  { value: 'completed', label: 'Завершённые' },
];

const statusNames: Record<LeadStatus, string> = {
  new: 'Новая',
  'in-progress': 'В работе',
  completed: 'Завершена',
};

export default function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<Tab>('overview');
  const [leadFilter, setLeadFilter] = useState<LeadFilter>('all');
  const [prices, setPrices] = useState<PriceGroup[]>(() => getStoredPrices(priceGroups));
  const [gallery, setGallery] = useState<GalleryItem[]>(() => getGallery(galleryDefaults));
  const [leads, setLeads] = useState<Lead[]>(() => getLeads());
  const [saved, setSaved] = useState(false);
  const [galleryDraft, setGalleryDraft] = useState({ title: '', subtitle: '', image: '', tag: 'Кузов' });
  const [siteContent, setSiteContent] = useState<SiteContent>(() => getSiteContent());
  const [appearance, setAppearance] = useState<SiteAppearance>(() => getSiteAppearance());
  const [siteSaved, setSiteSaved] = useState(false);
  const [appearanceSaved, setAppearanceSaved] = useState(false);

  useEffect(() => {
    const refresh = () => setLeads(getLeads());
    window.addEventListener('sunshine:leads-updated', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('sunshine:leads-updated', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  const counts = useMemo(() => ({
    new: leads.filter((lead) => lead.status === 'new').length,
    active: leads.filter((lead) => lead.status === 'in-progress').length,
    completed: leads.filter((lead) => lead.status === 'completed').length,
  }), [leads]);
  const filteredLeads = leadFilter === 'all' ? leads : leads.filter((lead) => lead.status === leadFilter);

  const updatePrice = (groupId: string, itemId: string, classIndex: number, value: string) => {
    setPrices((current) => current.map((group) => group.id !== groupId ? group : {
      ...group,
      items: group.items.map((item) => {
        if (item.id !== itemId) return item;
        const next = [...item.prices] as [string, string, string, string];
        next[classIndex] = value;
        return { ...item, prices: next };
      }),
    }));
    setSaved(false);
  };

  const addGalleryItem = () => {
    if (!galleryDraft.title.trim() || !galleryDraft.image.trim()) return;
    const next = [{ ...galleryDraft, id: createId() }, ...gallery];
    setGallery(next);
    saveGallery(next);
    setGalleryDraft({ title: '', subtitle: '', image: '', tag: 'Кузов' });
  };

  const removeGalleryItem = (id: string) => {
    const next = gallery.filter((item) => item.id !== id);
    setGallery(next);
    saveGallery(next);
  };

  const removeLead = (id: string) => {
    deleteLead(id);
    setLeads(getLeads());
  };

  const changeLeadStatus = (id: string, status: LeadStatus) => {
    updateLead(id, { status });
    setLeads(getLeads());
  };

  const saveAllPrices = () => {
    savePrices(prices);
    setSaved(true);
  };

  const saveSiteSettings = () => {
    saveSiteContent(siteContent);
    setSiteSaved(true);
  };

  const saveAppearance = () => {
    saveSiteAppearance(appearance);
    setAppearanceSaved(true);
  };

  const navItems: { id: Tab; title: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', title: 'Обзор', icon: LayoutDashboard },
    { id: 'leads', title: 'Заявки', icon: Users },
    { id: 'prices', title: 'Услуги и цены', icon: CarFront },
    { id: 'gallery', title: 'Фотографии', icon: ImagePlus },
    { id: 'site', title: 'Управление сайтом', icon: MonitorCog },
    { id: 'colors', title: 'Цвета', icon: Paintbrush },
  ];

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <Brand />
        <nav className="dashboard-nav" aria-label="Разделы админки">
          {navItems.map((item) => {
            const Icon = item.icon;
            return <button type="button" key={item.id} onClick={() => setTab(item.id)} className={tab === item.id ? 'is-active' : ''}>
              <Icon size={16} /><span>{item.title}</span>
              {item.id === 'leads' && counts.new > 0 && <b>{counts.new}</b>}
            </button>;
          })}
        </nav>
        <div className="dashboard-header-actions"><a href="#top" className="dashboard-back"><ArrowLeft size={15} /> На сайт</a><button type="button" className="dashboard-logout" onClick={onLogout} aria-label="Выйти из кабинета сотрудника"><LogOut size={15} /><span>Выйти</span></button></div>
      </header>

      <main className="dashboard-container">
        {tab === 'overview' && <section className="dashboard-view dashboard-view--overview">
          <div className="dashboard-title-row">
            <div>
              <span className="dashboard-overline">SUNSHINE DETAILING</span>
              <h1>Управление студией</h1>
              <p>Заявки, услуги, стоимость и фотографии в одном месте.</p>
            </div>
            <span className="dashboard-live"><i /> Панель студии</span>
          </div>
          <div className="dashboard-stats">
            <article><span>Новые заявки</span><strong>{counts.new}</strong><small>Ожидают ответа</small></article>
            <article><span>В работе</span><strong>{counts.active}</strong><small>Записи в обработке</small></article>
            <article><span>Завершены</span><strong>{counts.completed}</strong><small>Закрытые обращения</small></article>
          </div>
          <div className="dashboard-main-actions">
            <button className="dashboard-add-lead" type="button" onClick={() => { window.location.hash = '#booking-form'; }}><Plus size={18} /> Добавить заявку <ArrowUpRight size={17} /></button>
            <button className="dashboard-secondary dashboard-all-leads" type="button" onClick={() => { setTab('leads'); setLeadFilter('all'); }}><Users size={17} /> Все заявки <ArrowUpRight size={16} /></button>
          </div>
          <div className="dashboard-actions">
            <button type="button" onClick={() => setTab('prices')}><CarFront size={18} /><span><strong>Услуги и цены</strong><small>Изменить стоимость для классов авто</small></span><ArrowUpRight size={17} /></button>
            <button type="button" onClick={() => setTab('gallery')}><ImagePlus size={18} /><span><strong>Фотографии студии</strong><small>Добавить и удалить фотографии</small></span><ArrowUpRight size={17} /></button>
            <button type="button" onClick={() => { setTab('leads'); setLeadFilter('new'); }}><Users size={18} /><span><strong>Новые обращения</strong><small>{counts.new} заявок ожидают обработки</small></span><ArrowUpRight size={17} /></button>
            <button type="button" onClick={() => exportLeadsCsv(leads)} disabled={leads.length === 0}><Download size={18} /><span><strong>Экспорт заявок</strong><small>Скачать обращения в CSV</small></span><ArrowUpRight size={17} /></button>
            <button type="button" onClick={() => setTab('site')}><MonitorCog size={18} /><span><strong>Управление сайтом</strong><small>Заголовок, описание и контакты</small></span><ArrowUpRight size={17} /></button>
            <button type="button" onClick={() => setTab('colors')}><Paintbrush size={18} /><span><strong>Цвета и фон</strong><small>Настроить палитру сайта</small></span><ArrowUpRight size={17} /></button>
          </div>
          <section className="dashboard-overview-requests" aria-labelledby="dashboard-overview-requests-title">
            <div className="dashboard-overview-requests-head">
              <div><h2 id="dashboard-overview-requests-title">Заявки ({leads.length})</h2><p>Последние обращения клиентов</p></div>
              <button type="button" onClick={() => { setTab('leads'); setLeadFilter('all'); }}>Открыть все <ArrowUpRight size={14} /></button>
            </div>
            <div className="dashboard-filters">
              {leadStatuses.map((filter) => <button type="button" key={filter.value} onClick={() => setLeadFilter(filter.value)} className={leadFilter === filter.value ? 'is-active' : ''}>{filter.label}</button>)}
            </div>
            {filteredLeads.length === 0 ? <div className="dashboard-overview-empty"><Users size={19} /><span>Заявок с таким статусом пока нет.</span></div> : <div className="dashboard-mini-leads">
              {filteredLeads.slice(0, 3).map((lead) => <article key={lead.id}>
                <div><strong>{lead.name}</strong><small>{lead.service} · {new Date(lead.createdAt).toLocaleDateString('ru-RU')}</small></div>
                <span className={`dashboard-mini-status dashboard-mini-status--${lead.status}`}>{statusNames[lead.status]}</span>
              </article>)}
            </div>}
          </section>
          <div className="dashboard-notice">Панель сейчас хранит данные в браузере на этом устройстве. Для общей работы нескольких сотрудников потребуется серверная авторизация и единая база данных.</div>
        </section>}

        {tab === 'prices' && <section className="dashboard-view">
          <div className="dashboard-title-row">
            <div><span className="dashboard-overline">КАТАЛОГ</span><h1>Услуги и цены</h1><p>Редактируйте цену для каждого класса автомобиля.</p></div>
            <button className="dashboard-primary" onClick={saveAllPrices}><Save size={16} /> Сохранить</button>
          </div>
          {saved && <div className="dashboard-success"><Check size={16} /> Изменения сохранены на этом устройстве.</div>}
          <div className="admin-class-legend">{vehicleClasses.map((item) => <span key={item.id}><b>{item.label}</b><small>{item.details}</small></span>)}</div>
          <div className="admin-price-groups">{prices.map((group) => <div className="admin-price-group" key={group.id}>
            <div className="admin-group-heading"><div><strong>{group.title}</strong></div><small>{group.items.length} позиций</small></div>
            {group.items.map((item) => <div className="admin-price-row" key={item.id}>
              <div className="admin-price-name"><strong>{item.name}</strong>{item.description && <small>{item.description}</small>}</div>
              <div className="admin-price-inputs">{item.prices.map((price, index) => <label key={`${item.id}-${index}`}><span>{index + 1} класс</span><input aria-label={`${item.name}, класс ${index + 1}`} value={price} onChange={(event) => updatePrice(group.id, item.id, index, event.target.value)} /></label>)}</div>
            </div>)}
          </div>)}</div>
        </section>}

        {tab === 'gallery' && <section className="dashboard-view">
          <div className="dashboard-title-row"><div><span className="dashboard-overline">КОНТЕНТ САЙТА</span><h1>Фотографии</h1><p>Публикуйте реальные фотографии студии и выполненных работ.</p></div><span className="dashboard-pill">{gallery.length} фото</span></div>
          <div className="admin-gallery-grid">{gallery.map((item) => <article key={item.id} className="admin-gallery-card"><img src={item.image} alt={item.title} /><div><span>{item.tag}</span><strong>{item.title}</strong><small>{item.subtitle}</small></div><button type="button" onClick={() => removeGalleryItem(item.id)} aria-label={`Удалить ${item.title}`}><Trash2 size={16} /></button></article>)}</div>
          <div className="admin-add-card"><div><h2>Добавить фотографию</h2><p>Можно указать путь к файлу из public/images или прямую ссылку на реальную фотографию.</p></div><div className="admin-add-form">
            <label>Название<input value={galleryDraft.title} onChange={(event) => setGalleryDraft((current) => ({ ...current, title: event.target.value }))} placeholder="Например, Полировка кузова" /></label>
            <label>Подпись<input value={galleryDraft.subtitle} onChange={(event) => setGalleryDraft((current) => ({ ...current, subtitle: event.target.value }))} placeholder="Короткое описание" /></label>
            <label>Ссылка или путь к файлу<input value={galleryDraft.image} onChange={(event) => setGalleryDraft((current) => ({ ...current, image: event.target.value }))} placeholder="/images/work-01.jpg" /></label>
            <label>Категория<input value={galleryDraft.tag} onChange={(event) => setGalleryDraft((current) => ({ ...current, tag: event.target.value }))} placeholder="Кузов" /></label>
            <button type="button" className="dashboard-primary" onClick={addGalleryItem}><Plus size={16} /> Добавить фото</button>
          </div></div>
        </section>}

        {tab === 'site' && <section className="dashboard-view dashboard-view--settings">
          <div className="dashboard-title-row">
            <div><span className="dashboard-overline">КОНТЕНТ И КОНТАКТЫ</span><h1>Управление сайтом</h1><p>Изменяйте главный экран и контактные данные. Сохранённые значения появятся на публичной странице.</p></div>
            <button className="dashboard-primary" type="button" onClick={saveSiteSettings}><Save size={16} /> Сохранить сайт</button>
          </div>
          {siteSaved && <div className="dashboard-success"><Check size={16} /> Тексты сайта сохранены.</div>}
          <div className="site-settings-grid">
            <div className="site-settings-card">
              <div className="site-settings-card-head"><span className="settings-icon"><MonitorCog size={19} /></span><div><h2>Первый экран</h2><p>Заголовок и описание, которые видит посетитель.</p></div></div>
              <label>Заголовок, строка 1<input value={siteContent.heroLineOne} onChange={(event) => { setSiteContent((current) => ({ ...current, heroLineOne: event.target.value })); setSiteSaved(false); }} maxLength={42} /></label>
              <label>Заголовок, строка 2<input value={siteContent.heroLineTwo} onChange={(event) => { setSiteContent((current) => ({ ...current, heroLineTwo: event.target.value })); setSiteSaved(false); }} maxLength={42} /></label>
              <label>Выделенное слово<input value={siteContent.heroHighlight} onChange={(event) => { setSiteContent((current) => ({ ...current, heroHighlight: event.target.value })); setSiteSaved(false); }} maxLength={32} /></label>
              <label>Описание<textarea rows={4} value={siteContent.heroDescription} onChange={(event) => { setSiteContent((current) => ({ ...current, heroDescription: event.target.value })); setSiteSaved(false); }} maxLength={240} /></label>
            </div>
            <div className="site-settings-card">
              <div className="site-settings-card-head"><span className="settings-icon"><Users size={19} /></span><div><h2>Контакты и кнопка</h2><p>Данные отображаются в шапке, контактах и нижней части сайта.</p></div></div>
              <label>Телефон студии<input value={siteContent.phone} onChange={(event) => { setSiteContent((current) => ({ ...current, phone: event.target.value })); setSiteSaved(false); }} placeholder="+7 900 000-00-00" /></label>
              <label>Адрес студии<input value={siteContent.address} onChange={(event) => { setSiteContent((current) => ({ ...current, address: event.target.value })); setSiteSaved(false); }} /></label>
              <label>Текст кнопки записи<input value={siteContent.bookingLabel} onChange={(event) => { setSiteContent((current) => ({ ...current, bookingLabel: event.target.value })); setSiteSaved(false); }} maxLength={34} /></label>
              <div className="site-settings-tip"><Check size={16} /> Изменения не затрагивают заявки и прайс. Для применения на сайте нажмите «Сохранить сайт».</div>
            </div>
          </div>
        </section>}

        {tab === 'colors' && <section className="dashboard-view dashboard-view--settings">
          <div className="dashboard-title-row">
            <div><span className="dashboard-overline">ВИЗУАЛЬНЫЙ СТИЛЬ</span><h1>Цвета сайта</h1><p>Выберите цвет акцентов и общее настроение фона. Изменения применяются к кнопкам, заголовкам, карточкам и фону публичной страницы.</p></div>
            <button className="dashboard-primary" type="button" onClick={saveAppearance}><Save size={16} /> Применить цвета</button>
          </div>
          {appearanceSaved && <div className="dashboard-success"><Check size={16} /> Оформление сайта обновлено.</div>}
          <div className="appearance-presets">
            {([
              { id: 'graphite', title: 'Тёплый графит', description: 'Фирменный янтарный акцент и глубокий графит.' },
              { id: 'ocean', title: 'Ночной синий', description: 'Холодный синий акцент и спокойный тёмно-синий фон.' },
              { id: 'forest', title: 'Тёмный лес', description: 'Мягкий лаймовый акцент и глубокие зелёно-графитовые тона.' },
            ] as const).map((preset) => {
              const palette = appearancePresets[preset.id];
              return <button type="button" key={preset.id} onClick={() => { setAppearance(palette); setAppearanceSaved(false); }} className={`appearance-preset ${appearance.preset === preset.id ? 'is-selected' : ''}`} aria-pressed={appearance.preset === preset.id}>
                <span className="appearance-swatch" style={{ background: `linear-gradient(135deg, ${palette.background}, ${palette.surface})` }}><i style={{ background: palette.accent }} /><b style={{ background: palette.accent }} /></span>
                <strong>{preset.title}</strong><small>{preset.description}</small>
                <span className="appearance-radio">{appearance.preset === preset.id ? <Check size={14} /> : null}</span>
              </button>;
            })}
          </div>
          <div className="appearance-custom">
            <div><span className="settings-icon"><Paintbrush size={19} /></span><div><h2>Цвет акцента</h2><p>Можно заменить стандартный цвет выбранной палитры на свой.</p></div></div>
            <label className="appearance-color-control"><input type="color" value={appearance.accent} onChange={(event) => { setAppearance((current) => ({ ...current, accent: event.target.value })); setAppearanceSaved(false); }} /><span><strong>{appearance.accent.toUpperCase()}</strong><small>Кнопки, ссылки и выделения</small></span></label>
          </div>
          <div className="appearance-preview"><div className="appearance-preview-copy"><span>ПРЕДПРОСМОТР</span><strong>Красота в каждой <em>детали.</em></strong><small>Так будет выглядеть общий тон сайта и его главные акценты.</small></div><div className="appearance-preview-ui" style={{ background: appearance.background, borderColor: `${appearance.accent}55` }}><div className="appearance-preview-top"><i style={{ background: appearance.accent }} /><i /><i /></div><div className="appearance-preview-card" style={{ background: appearance.surface }}><b style={{ background: appearance.accent }} /><span /><span /></div><div className="appearance-preview-button" style={{ background: appearance.accent }}>Записаться</div></div></div>
        </section>}

        {tab === 'leads' && <section className="dashboard-view">
          <div className="dashboard-title-row"><div><span className="dashboard-overline">ОБРАЩЕНИЯ КЛИЕНТОВ</span><h1>Заявки</h1><p>Просматривайте обращения и обновляйте их статус.</p></div><button className="dashboard-secondary" onClick={() => exportLeadsCsv(leads)} disabled={leads.length === 0}><Download size={16} /> Экспорт CSV</button></div>
          <div className="dashboard-filters">{leadStatuses.map((filter) => <button type="button" key={filter.value} onClick={() => setLeadFilter(filter.value)} className={leadFilter === filter.value ? 'is-active' : ''}>{filter.label}{filter.value === 'all' ? ` · ${leads.length}` : ` · ${filter.value === 'new' ? counts.new : filter.value === 'in-progress' ? counts.active : counts.completed}`}</button>)}</div>
          {filteredLeads.length === 0 ? <div className="admin-empty"><Users size={24} /><strong>Заявок пока нет</strong><p>Новые обращения с сайта появятся в этом разделе.</p><a href="#booking-form">Открыть форму на сайте <ArrowUpRight size={13} /></a></div> : <div className="admin-leads-list">{filteredLeads.map((lead) => <article className="admin-lead-card" key={lead.id}>
            <div className="admin-lead-top"><span>{new Date(lead.createdAt).toLocaleString('ru-RU')}</span><button type="button" onClick={() => removeLead(lead.id)} aria-label="Удалить заявку"><Trash2 size={15} /></button></div>
            <strong>{lead.name}</strong><a href={`tel:${lead.phone.replace(/[^+\d]/g, '')}`}>{lead.phone}</a>
            <div className="admin-lead-tags"><span>{lead.service}</span><span>{lead.vehicleClass}</span></div>
            {lead.comment && <p>{lead.comment}</p>}
            <label className="lead-status-select">Статус<select value={lead.status} onChange={(event) => changeLeadStatus(lead.id, event.target.value as LeadStatus)}><option value="new">Новая</option><option value="in-progress">В работе</option><option value="completed">Завершена</option></select><small>{statusNames[lead.status]}</small></label>
          </article>)}</div>}
        </section>}
      </main>
    </div>
  );
}
