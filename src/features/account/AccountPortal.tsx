import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowLeft, ArrowUpRight, CalendarDays, CheckCircle2, Clock3, LogOut, Plus, ShieldCheck, UserRound } from 'lucide-react';
import Brand from '../../components/Brand';
import AdminDashboard from '../admin/AdminDashboard';
import {
  clearSession, createId, findUserByPhone, getLeads, getSession, saveLead, saveUser,
  setSession, type Lead, type LeadStatus, type LocalSession,
} from '../../lib/storage';

type PortalRole = 'client' | 'staff';
type AuthMode = 'login' | 'register';

const statusLabel: Record<LeadStatus, string> = {
  new: 'Новая',
  'in-progress': 'В работе',
  completed: 'Завершена',
};

async function hashPassword(value: string): Promise<string> {
  if (globalThis.crypto?.subtle) {
    const bytes = new TextEncoder().encode(value);
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, '0')).join('');
  }
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return `demo-${(hash >>> 0).toString(16)}`;
}

function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, '');
}

function formatDate(value: string): string {
  return new Date(value).toLocaleString('ru-RU', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
}

export default function AccountPortal({ initialRole }: { initialRole: PortalRole }) {
  const [role, setRole] = useState<PortalRole>(initialRole);
  const [mode, setMode] = useState<AuthMode>('login');
  const [session, setSessionState] = useState<LocalSession | null>(() => {
    const storedSession = getSession();
    return storedSession?.role === 'client' ? storedSession : null;
  });
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [staffPassword, setStaffPassword] = useState('');
  const [staffAuthLoading, setStaffAuthLoading] = useState(initialRole === 'staff');
  const [staffSubmitting, setStaffSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [leads, setLeads] = useState<Lead[]>(() => getLeads());
  const [showNewRequest, setShowNewRequest] = useState(false);
  const [request, setRequest] = useState({ service: 'Комплексная мойка', vehicleClass: '1 класс', comment: '' });

  useEffect(() => {
    const refresh = () => setLeads(getLeads());
    window.addEventListener('sunshine:leads-updated', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('sunshine:leads-updated', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  useEffect(() => {
    setRole(initialRole);
    setError('');
    setSuccess('');
  }, [initialRole]);

  useEffect(() => {
    if (initialRole !== 'staff') {
      setStaffAuthLoading(false);
      return;
    }

    let cancelled = false;
    setStaffAuthLoading(true);
    fetch('/api/auth', { method: 'GET', credentials: 'same-origin', cache: 'no-store' })
      .then(async (response) => {
        const result = await response.json().catch(() => ({})) as { authenticated?: boolean; message?: string };
        if (cancelled) return;
        if (response.ok && result.authenticated) {
          setSessionState({ role: 'staff', name: 'Сотрудник Sunshine' });
          setError('');
        } else {
          if (getSession()?.role === 'staff') clearSession();
          setSessionState((current) => current?.role === 'staff' ? null : current);
          if (response.status === 503 && result.message) setError(result.message);
        }
      })
      .catch(() => {
        if (!cancelled) setError('Не удалось проверить вход. Проверьте подключение и настройки сервера.');
      })
      .finally(() => {
        if (!cancelled) setStaffAuthLoading(false);
      });

    return () => { cancelled = true; };
  }, [initialRole]);

  const ownLeads = useMemo(() => {
    if (!session?.phone) return [];
    const normalized = normalizePhone(session.phone);
    return leads.filter((lead) => normalizePhone(lead.phone) === normalized);
  }, [leads, session]);

  const loginClient = async () => {
    const user = findUserByPhone(phone);
    if (!user) {
      setError('Аккаунт с таким номером не найден. Создайте аккаунт.');
      return;
    }
    const passwordHash = await hashPassword(password);
    if (user.passwordHash !== passwordHash) {
      setError('Неверный пароль. Проверьте введённые данные.');
      return;
    }
    const nextSession: LocalSession = { role: 'client', phone: user.phone, name: user.name };
    setSession(nextSession);
    setSessionState(nextSession);
    setError('');
  };

  const registerClient = async () => {
    if (name.trim().length < 2 || normalizePhone(phone).length < 10 || password.length < 6) {
      setError('Укажите имя, корректный номер телефона и пароль не короче 6 символов.');
      return;
    }
    if (findUserByPhone(phone)) {
      setError('Аккаунт с таким номером уже существует. Войдите в него.');
      return;
    }
    const user = {
      id: createId(),
      name: name.trim(),
      phone: phone.trim(),
      passwordHash: await hashPassword(password),
      createdAt: new Date().toISOString(),
    };
    saveUser(user);
    const nextSession: LocalSession = { role: 'client', phone: user.phone, name: user.name };
    setSession(nextSession);
    setSessionState(nextSession);
    setError('');
  };

  const submitAuth = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSuccess('');
    if (role === 'staff') {
      setStaffSubmitting(true);
      try {
        const response = await fetch('/api/auth', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password: staffPassword }),
        });
        const result = await response.json().catch(() => ({})) as { ok?: boolean; message?: string };
        if (!response.ok || !result.ok) {
          setError(result.message || 'Не удалось выполнить вход. Проверьте пароль.');
          return;
        }
        const nextSession: LocalSession = { role: 'staff', name: 'Сотрудник Sunshine' };
        setSessionState(nextSession);
        setStaffPassword('');
      } catch {
        setError('Не удалось связаться с сервером авторизации.');
      } finally {
        setStaffSubmitting(false);
      }
      return;
    }
    if (mode === 'register') await registerClient();
    else await loginClient();
  };

  const logout = () => {
    if (role === 'staff') {
      void fetch('/api/auth', { method: 'DELETE', credentials: 'same-origin' }).catch(() => undefined);
    }
    clearSession();
    setSessionState(null);
    setPassword('');
    setStaffPassword('');
    setMode('login');
    setSuccess('Вы вышли из аккаунта.');
  };

  const submitRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!session?.phone || !session.name) return;
    saveLead({
      id: createId(),
      name: session.name,
      phone: session.phone,
      service: request.service,
      vehicleClass: request.vehicleClass,
      comment: request.comment.trim(),
      createdAt: new Date().toISOString(),
      status: 'new',
    });
    setRequest({ service: 'Комплексная мойка', vehicleClass: '1 класс', comment: '' });
    setShowNewRequest(false);
    setSuccess('Заявка отправлена. Администратор студии свяжется с вами.');
  };


  if (session && session.role === role) {
    if (role === 'staff') return <AdminDashboard onLogout={logout} />;
    return (
      <main className="account-shell">
        <header className="account-header"><Brand /><a href="#top" className="account-back"><ArrowLeft size={15} /> На сайт</a></header>
        <section className="account-container">
          <div className="account-title-row"><div><span className="account-overline">SUNSHINE DETAILING</span><h1>Здравствуйте, {session.name.split(' ')[0]}!</h1><p>Ваши обращения и записи в студию.</p></div><button className="account-logout" type="button" onClick={logout}><LogOut size={16} /> Выйти</button></div>
          {success && <div className="account-success"><CheckCircle2 size={16} /> {success}</div>}
          <div className="account-summary"><article><CalendarDays size={19} /><span>Всего обращений</span><strong>{ownLeads.length}</strong></article><article><Clock3 size={19} /><span>В работе</span><strong>{ownLeads.filter((lead) => lead.status === 'in-progress' || lead.status === 'new').length}</strong></article></div>
          <div className="account-section-heading"><div><h2>Мои заявки</h2><p>Статус каждого обращения обновляется сотрудником студии.</p></div><button className="account-primary" type="button" onClick={() => setShowNewRequest(!showNewRequest)}><Plus size={16} /> Новая запись</button></div>
          {showNewRequest && <form className="account-request-form" onSubmit={submitRequest}>
            <label>Услуга<select value={request.service} onChange={(event) => setRequest((current) => ({ ...current, service: event.target.value }))}><option>Комплексная мойка</option><option>Мойка кузова</option><option>Уход за салоном</option><option>Химчистка салона</option><option>Полировка кузова</option><option>Защитное покрытие</option><option>Оклейка плёнкой</option><option>Тонировка</option><option>Другая услуга</option></select></label>
            <label>Класс автомобиля<select value={request.vehicleClass} onChange={(event) => setRequest((current) => ({ ...current, vehicleClass: event.target.value }))}><option>1 класс</option><option>2 класс</option><option>3 класс</option><option>4 класс</option></select></label>
            <label className="account-request-comment">Комментарий<textarea rows={3} value={request.comment} onChange={(event) => setRequest((current) => ({ ...current, comment: event.target.value }))} placeholder="Марка автомобиля, пожелания и удобное время" /></label>
            <button className="account-primary" type="submit">Отправить заявку <ArrowUpRight size={16} /></button>
          </form>}
          {ownLeads.length === 0 ? <div className="account-empty"><CalendarDays size={25} /><strong>Пока нет обращений</strong><p>Создайте первую заявку — она появится здесь.</p><button className="account-primary" type="button" onClick={() => setShowNewRequest(true)}><Plus size={16} /> Записаться в студию</button></div> : <div className="account-leads">{ownLeads.map((lead) => <article className="account-lead-card" key={lead.id}><div><strong>{lead.service}</strong><small>{formatDate(lead.createdAt)}</small></div><span className={`account-status account-status--${lead.status}`}>{statusLabel[lead.status]}</span><p>{lead.vehicleClass}{lead.comment ? ` · ${lead.comment}` : ''}</p></article>)}</div>}
          <div className="account-demo-note"><ShieldCheck size={16} /> История заявок сохраняется в браузере этого устройства. Для синхронизации с другими устройствами студии требуется серверное хранилище.</div>
        </section>
      </main>
    );
  }

  return (
    <main className="account-shell account-shell--auth">
      <header className="account-header"><Brand /><a href="#top" className="account-back"><ArrowLeft size={15} /> На сайт</a></header>
      <section className="account-auth-wrap">
        <div className="account-auth-card">
          <div className="account-auth-brand"><span className="account-auth-icon"><UserRound size={22} /></span><span className="account-overline">SUNSHINE DETAILING</span><h1>Личный кабинет</h1><p>Вход для клиентов и команды студии.</p></div>
          <div className="account-role-switch"><button type="button" onClick={() => { setRole('client'); setError(''); window.location.hash = 'client'; }} className={role === 'client' ? 'is-active' : ''}>Клиент</button><button type="button" onClick={() => { setRole('staff'); setError(''); window.location.hash = 'staff'; }} className={role === 'staff' ? 'is-active' : ''}>Сотрудник</button></div>
          {role === 'client' && <div className="account-mode-switch"><button type="button" onClick={() => { setMode('login'); setError(''); }} className={mode === 'login' ? 'is-active' : ''}>Войти</button><button type="button" onClick={() => { setMode('register'); setError(''); }} className={mode === 'register' ? 'is-active' : ''}>Создать аккаунт</button></div>}
          <form className="account-auth-form" onSubmit={submitAuth}>
            {role === 'staff' ? <label>Пароль сотрудника<input type="password" value={staffPassword} onChange={(event) => setStaffPassword(event.target.value)} placeholder="Введите пароль из STAFF_PASSWORD" autoComplete="current-password" required /></label> : <>
              {mode === 'register' && <label>Ваше имя<input value={name} onChange={(event) => setName(event.target.value)} placeholder="Имя и фамилия" autoComplete="name" required /></label>}
              <label>Номер телефона<input type="tel" inputMode="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+7 900 000-00-00" autoComplete="tel" required /></label>
              <label>Пароль<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Не менее 6 символов" autoComplete={mode === 'register' ? 'new-password' : 'current-password'} required minLength={6} /></label>
            </>}
            {error && <div className="account-error">{error}</div>}
            <button className="account-primary account-primary--wide" type="submit" disabled={role === 'staff' && (staffSubmitting || staffAuthLoading)}>{role === 'staff' ? staffAuthLoading ? 'Проверяем сессию…' : staffSubmitting ? 'Выполняем вход…' : 'Войти в кабинет сотрудника' : mode === 'register' ? 'Создать аккаунт' : 'Войти'} <ArrowUpRight size={17} /></button>
          </form>
          {role === 'staff' && <p className="account-demo-code">Пароль задаётся на сервере через переменную окружения <strong>STAFF_PASSWORD</strong>. Значение не попадает в браузер и репозиторий.</p>}
          {success && <p className="account-auth-success">{success}</p>}
          <div className="account-auth-foot">Нужна помощь? <a href="tel:+79090006944">+7 909 000-69-44</a></div>
        </div>
      </section>
    </main>
  );
}

