import type { PriceGroup } from '../../data/pricing';

const LEADS_KEY = 'sunshine.leads.v1';
const PRICES_KEY = 'sunshine.prices.v1';
const GALLERY_KEY = 'sunshine.gallery.v2';
const USERS_KEY = 'sunshine.users.v1';
const SESSION_KEY = 'sunshine.session.v1';
const SITE_CONTENT_KEY = 'sunshine.site-content.v1';
const SITE_APPEARANCE_KEY = 'sunshine.site-appearance.v1';

export type LeadStatus = 'new' | 'in-progress' | 'completed';

export type Lead = {
  id: string;
  name: string;
  phone: string;
  service: string;
  vehicleClass: string;
  comment: string;
  createdAt: string;
  status: LeadStatus;
};

export type GalleryItem = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  tag: string;
};


export type SiteContent = {
  heroLineOne: string;
  heroLineTwo: string;
  heroHighlight: string;
  heroDescription: string;
  phone: string;
  address: string;
  bookingLabel: string;
};

export const defaultSiteContent: SiteContent = {
  heroLineOne: 'Красота',
  heroLineTwo: 'в каждой',
  heroHighlight: 'детали.',
  heroDescription: 'Профессиональный уход за автомобилем — от деликатной мойки до восстановления и защиты кузова.',
  phone: '+7 909 000-69-44',
  address: 'Екатеринбург, ул. Молодогвардейцев, 2Д',
  bookingLabel: 'Записаться на уход',
};

export type SiteAppearance = {
  preset: 'graphite' | 'ocean' | 'forest';
  accent: string;
  background: string;
  surface: string;
};

export const appearancePresets: Record<SiteAppearance['preset'], SiteAppearance> = {
  graphite: { preset: 'graphite', accent: '#f6a15a', background: '#0b0e12', surface: '#151a20' },
  ocean: { preset: 'ocean', accent: '#8db8ff', background: '#09111d', surface: '#141f2d' },
  forest: { preset: 'forest', accent: '#b8d28a', background: '#0a120f', surface: '#15211b' },
};

export function getSiteContent(): SiteContent {
  return { ...defaultSiteContent, ...readJson<Partial<SiteContent>>(SITE_CONTENT_KEY, {}) };
}

export function saveSiteContent(content: SiteContent): void {
  localStorage.setItem(SITE_CONTENT_KEY, JSON.stringify(content));
  window.dispatchEvent(new CustomEvent('sunshine:site-content-updated'));
}

export function getSiteAppearance(): SiteAppearance {
  const stored = readJson<Partial<SiteAppearance>>(SITE_APPEARANCE_KEY, {});
  const isKnownPreset = stored.preset && Object.prototype.hasOwnProperty.call(appearancePresets, stored.preset);
  const preset: SiteAppearance['preset'] = isKnownPreset ? stored.preset as SiteAppearance['preset'] : 'graphite';
  const base = appearancePresets[preset];
  const validColor = (value: unknown, fallback: string) => typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value) ? value : fallback;
  return {
    preset,
    accent: validColor(stored.accent, base.accent),
    background: validColor(stored.background, base.background),
    surface: validColor(stored.surface, base.surface),
  };
}

export function saveSiteAppearance(appearance: SiteAppearance): void {
  localStorage.setItem(SITE_APPEARANCE_KEY, JSON.stringify(appearance));
  window.dispatchEvent(new CustomEvent('sunshine:appearance-updated'));
}

export type LocalUser = {
  id: string;
  name: string;
  phone: string;
  passwordHash: string;
  createdAt: string;
};

export type LocalSession = {
  role: 'client' | 'staff';
  phone?: string;
  name: string;
};


export function createId(): string {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);
    return stored ? (JSON.parse(stored) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function getLeads(): Lead[] {
  type StoredLead = Omit<Lead, 'status'> & { status?: LeadStatus };
  const leads = readJson<StoredLead[]>(LEADS_KEY, []);
  return leads.map((lead) => ({ ...lead, status: lead.status ?? 'new' }));
}

export function saveLead(lead: Omit<Lead, 'status'> & { status?: LeadStatus }): void {
  const leads = getLeads();
  const next: Lead = { ...lead, status: lead.status ?? 'new' };
  localStorage.setItem(LEADS_KEY, JSON.stringify([next, ...leads]));
  window.dispatchEvent(new CustomEvent('sunshine:leads-updated'));
}

export function updateLead(id: string, updates: Partial<Pick<Lead, 'status' | 'comment'>>): void {
  const leads = getLeads().map((lead) => lead.id === id ? { ...lead, ...updates } : lead);
  localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
  window.dispatchEvent(new CustomEvent('sunshine:leads-updated'));
}

export function deleteLead(id: string): void {
  localStorage.setItem(LEADS_KEY, JSON.stringify(getLeads().filter((lead) => lead.id !== id)));
  window.dispatchEvent(new CustomEvent('sunshine:leads-updated'));
}

export function getStoredPrices(fallback: PriceGroup[]): PriceGroup[] {
  return readJson<PriceGroup[]>(PRICES_KEY, fallback);
}

export function savePrices(prices: PriceGroup[]): void {
  localStorage.setItem(PRICES_KEY, JSON.stringify(prices));
}

export function getGallery(fallback: GalleryItem[]): GalleryItem[] {
  return readJson<GalleryItem[]>(GALLERY_KEY, fallback);
}

export function saveGallery(items: GalleryItem[]): void {
  localStorage.setItem(GALLERY_KEY, JSON.stringify(items));
}

export function getUsers(): LocalUser[] {
  return readJson<LocalUser[]>(USERS_KEY, []);
}

export function saveUser(user: LocalUser): void {
  localStorage.setItem(USERS_KEY, JSON.stringify([...getUsers(), user]));
}

export function findUserByPhone(phone: string): LocalUser | undefined {
  const normalizedPhone = phone.replace(/\D/g, '');
  return getUsers().find((user) => user.phone.replace(/\D/g, '') === normalizedPhone);
}

export function getSession(): LocalSession | null {
  return readJson<LocalSession | null>(SESSION_KEY, null);
}

export function setSession(session: LocalSession): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}

export function exportLeadsCsv(leads: Lead[]): void {
  const columns = ['Имя', 'Телефон', 'Услуга', 'Класс авто', 'Комментарий', 'Статус', 'Дата'];
  const statusLabels: Record<LeadStatus, string> = { new: 'Новая', 'in-progress': 'В работе', completed: 'Завершена' };
  const rows = leads.map((lead) => [lead.name, lead.phone, lead.service, lead.vehicleClass, lead.comment, statusLabels[lead.status], lead.createdAt]);
  const csv = [columns, ...rows]
    .map((row) => row.map((value) => `"${String(value ?? '').replaceAll('"', '""')}"`).join(';'))
    .join('\n');
  const blob = new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'sunshine-leads.csv';
  link.click();
  URL.revokeObjectURL(url);
}
