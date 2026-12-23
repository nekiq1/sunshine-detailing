import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Clock3, MapPin, Phone, Send } from 'lucide-react';
import SectionHeading from '../../components/SectionHeading';
import { vehicleClasses } from '../../../data/pricing';
import { createId, getSiteContent, saveLead, type Lead } from '../../lib/storage';


const mapUrl = 'https://yandex.ru/maps/org/sanshayn/175878431811/?indoorLevel=1&ll=60.668621%2C56.784235&z=17';

export default function ContactSection() {
  const content = getSiteContent();
  const phone = content.phone.replace(/[^+\d]/g, '');
  const [form, setForm] = useState({ name: '', phone: '', service: 'Комплексная мойка', vehicleClass: '1 класс', comment: '' });
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('idle');
    const lead: Lead = {
      ...form,
      id: createId(),
      createdAt: new Date().toISOString(),
      status: 'new',
    };
    saveLead(lead);
    setStatus('success');
    setForm({ name: '', phone: '', service: 'Комплексная мойка', vehicleClass: '1 класс', comment: '' });
  };

  return (
    <section className="section contact-section" id="contacts">
      <div className="wrap">
        <div className="contact-heading"><SectionHeading title={<>Начнём с вашего<br /><em>автомобиля.</em></>} description="Расскажите, какой уход нужен вашему автомобилю. Подскажем по услугам и согласуем удобное время." /></div>
        <div className="contact-layout">
          <div className="contact-details">
            <div className="contact-info-list">
              <a href={mapUrl} target="_blank" rel="noreferrer" className="contact-info-item"><span className="contact-icon"><MapPin size={18} /></span><span><small>АДРЕС СТУДИИ</small><strong>{content.address}</strong><em>Открыть маршрут <ArrowUpRight size={13} /></em></span></a>
              <a href={`tel:${phone}`} className="contact-info-item"><span className="contact-icon"><Phone size={18} /></span><span><small>ТЕЛЕФОН ДЛЯ ЗАПИСИ</small><strong>{content.phone}</strong><em>Позвонить в студию <ArrowUpRight size={13} /></em></span></a>
              <div className="contact-info-item"><span className="contact-icon"><Clock3 size={18} /></span><span><small>РЕЖИМ РАБОТЫ</small><strong>Ежедневно · 09:00–21:00</strong><em>Перед визитом рекомендуем записаться</em></span></div>
            </div>
            <div className="map-frame"><iframe title="Sunshine Detailing на Яндекс Картах" src="https://yandex.ru/map-widget/v1/?ll=60.668621%2C56.784235&z=16&pt=60.668621%2C56.784235%2Cpm2rdm" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><a href={mapUrl} target="_blank" rel="noreferrer">Открыть Яндекс Карты <ArrowUpRight size={14} /></a></div>
          </div>
          <form className="contact-form" id="booking-form" tabIndex={-1} onSubmit={submit}>
            <div className="form-heading"><strong>Запросить консультацию</strong></div>
            <label>Ваше имя<input name="name" required value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="Как к вам обращаться" autoComplete="name" /></label>
            <label>Телефон<input name="tel" required type="tel" inputMode="tel" value={form.phone} onChange={(event) => update('phone', event.target.value)} placeholder="+7 (___) ___-__-__" autoComplete="tel" /></label>
            <div className="form-split">
              <label>Интересующая услуга<select value={form.service} onChange={(event) => update('service', event.target.value)}><option>Комплексная мойка</option><option>Детейлинг-мойка</option><option>Химчистка салона</option><option>Полировка кузова</option><option>Керамика / защитное покрытие</option><option>Оклейка плёнкой</option><option>Тонировка</option><option>Другое</option></select></label>
              <label>Класс авто<select value={form.vehicleClass} onChange={(event) => update('vehicleClass', event.target.value)}>{vehicleClasses.map((item) => <option key={item.id}>{item.label} ({item.details})</option>)}</select></label>
            </div>
            <label>Комментарий<textarea rows={3} value={form.comment} onChange={(event) => update('comment', event.target.value)} placeholder="Марка авто, пожелания и удобное время" /></label>
            <button type="submit" className="button button--orange button--submit">Отправить заявку <Send size={16} /></button>
            {status === 'success' && <div className="form-success"><CheckCircle2 size={17} /> Демо-заявка сохранена только в этом браузере. Для реальной записи позвоните по телефону студии.</div>}
            {status === 'error' && <div className="form-error">Не удалось отправить форму. Позвоните нам по телефону выше.</div>}
            <small className="form-privacy">Нажимая кнопку, вы соглашаетесь на обработку контактных данных для связи по заявке.</small>
          </form>
        </div>
      </div>
    </section>
  );
}
