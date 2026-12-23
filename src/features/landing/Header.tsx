import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, UserRound, X } from 'lucide-react';
import Brand from '../../components/Brand';
import { getSiteContent } from '../../lib/storage';

const links = [
  ['Услуги', '#services'],
  ['Работы', '#works'],
  ['Цены', '#prices'],
  ['Отзывы', '#reviews'],
  ['Контакты', '#contacts'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const content = getSiteContent();
  const phoneHref = `tel:${content.phone.replace(/[^+\d]/g, '')}`;
  const close = () => setOpen(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="site-header">
      <div className="header-inner wrap">
        <Brand />
        <nav className="main-nav" aria-label="Основная навигация">
          {links.map(([label, href]) => <a key={href} href={href} onClick={close}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={phoneHref}>{content.phone}</a>
          <a href="#booking-form" className="button button--small button--orange">{content.bookingLabel} <ArrowUpRight size={15} /></a>
          <a className="header-account" href="#client" aria-label="Личный кабинет"><UserRound size={17} /></a>
        </div>
        <button className={`menu-toggle ${open ? 'is-open' : ''}`} type="button" aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <><Menu size={19} /><span>Меню</span><ChevronDown size={14} /></>}
        </button>
      </div>
      {open && <>
        <button className="menu-scrim" aria-label="Закрыть меню" onClick={close} />
        <div className="menu-panel">
          <div className="menu-panel-links">
            {links.map(([label, href]) => <a key={href} href={href} onClick={close}>{label}<ArrowUpRight size={15} /></a>)}
          </div>
          <div className="menu-panel-accounts">
            <a href="#client" onClick={close}><UserRound size={17} /><span><strong>Кабинет клиента</strong><small>Записи и история обращений</small></span><ArrowUpRight size={15} /></a>
            <a href="#staff" onClick={close}><UserRound size={17} /><span><strong>Кабинет сотрудника</strong><small>Работа с заявками студии</small></span><ArrowUpRight size={15} /></a>
          </div>
          <a className="button button--orange menu-panel-booking" href="#booking-form" onClick={close}>{content.bookingLabel} <ArrowUpRight size={16} /></a>
          <a className="menu-panel-phone" href={phoneHref}>{content.phone}</a>
        </div>
      </>}
    </header>
  );
}
