import { ArrowUpRight, Gift, Sparkles } from 'lucide-react';
import SectionHeading from '../../components/SectionHeading';

export default function GiftCertificate() {
  return (
    <section className="gift-section section">
      <div className="wrap gift-layout">
        <div className="gift-copy">
          <SectionHeading title={<>Подарок, который<br /><em>будет кстати.</em></>} description="Сертификат Sunshine Detailing — возможность подарить заботу об автомобиле. Доступен на любую сумму." />
          <div className="gift-perks"><div><Gift size={18} /><span>На любую сумму</span></div><div><Sparkles size={18} /><span>Практичный подарок</span></div></div>
          <a className="button button--orange" href="#booking-form">Заказать сертификат <ArrowUpRight size={17} /></a>
        </div>
        <div className="gift-visual"><img src="/images/gift-certificate.webp" alt="Подарочный сертификат Sunshine Detailing" loading="lazy" /><div className="gift-stamp"><span>GIFT</span><strong>CARE<br />FOR CAR</strong><small>SUNSHINE DETAILING</small></div></div>
      </div>
    </section>
  );
}
