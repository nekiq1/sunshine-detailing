import { ArrowUpRight, Phone } from 'lucide-react';
import Brand from '../../components/Brand';
import { getSiteContent } from '../../lib/storage';

export default function Footer() {
  const content = getSiteContent();
  const phoneHref = `tel:${content.phone.replace(/[^+\d]/g, '')}`;
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main"><div><Brand /><p>Забота о вашем автомобиле<br />с вниманием к каждой детали.</p></div><div className="footer-links"><a href="#services">Услуги</a><a href="#prices">Прайс</a><a href="#reviews">Отзывы</a><a href="#contacts">Контакты</a></div><div className="footer-contact"><a href={phoneHref}><Phone size={15} />{content.phone}</a><a href="https://yandex.ru/maps/org/sanshayn/175878431811/?indoorLevel=1&ll=60.668621%2C56.784235&z=17" target="_blank" rel="noreferrer">Маршрут в Яндекс Картах <ArrowUpRight size={15} /></a></div></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} SUNSHINE DETAILING</span><span>{content.address.toUpperCase()}</span><a href="#client">Кабинет клиента ↗</a></div>
      </div>
    </footer>
  );
}
