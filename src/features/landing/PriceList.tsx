import { useState } from 'react';
import { ChevronDown, ChevronUp, SlidersHorizontal } from 'lucide-react';
import SectionHeading from '../../components/SectionHeading';
import { priceGroups, vehicleClasses, type VehicleClass } from '../../../data/pricing';
import { getStoredPrices } from '../../lib/storage';

export default function PriceList() {
  const [vehicleClass, setVehicleClass] = useState<VehicleClass>('1');
  const [expanded, setExpanded] = useState<string[]>(['complex-wash', 'body-wash']);
  const groups = getStoredPrices(priceGroups);
  const index = Number(vehicleClass) - 1;

  const toggleGroup = (id: string) => setExpanded((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);

  return (
    <section className="section section-dark price-section" id="prices">
      <div className="wrap">
        <div className="price-intro-row">
          <SectionHeading title={<>Понятная стоимость.<br /><em>Честный подход.</em></>} description="Выберите класс автомобиля, чтобы увидеть стоимость услуг без горизонтальной прокрутки и мелкого текста." />
          <div className="price-note"><SlidersHorizontal size={17} /><span>Цены приведены по прайс-листу студии. Сильное загрязнение и особенности автомобиля могут повлиять на стоимость.</span></div>
        </div>
        <div className="price-filter">
          <span>КЛАСС АВТОМОБИЛЯ</span>
          <div className="price-class-tabs">
            {vehicleClasses.map((item) => <button type="button" key={item.id} onClick={() => setVehicleClass(item.id)} className={vehicleClass === item.id ? 'is-active' : ''}><b>{item.label}</b><small>{item.details}</small></button>)}
          </div>
        </div>
        <div className="price-groups">
          {groups.map((group) => {
            const isExpanded = expanded.includes(group.id);
            return (
              <div className="price-group" key={group.id}>
                <button className="price-group-heading" type="button" onClick={() => toggleGroup(group.id)} aria-expanded={isExpanded}>
                  <span className="price-group-title"><strong>{group.title}</strong><small>{group.eyebrow}</small></span>
                  <span className="price-group-toggle">{isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}</span>
                </button>
                {isExpanded && <div className="price-items">
                  {group.items.map((item) => (
                    <div className="price-item" key={item.id}>
                      <div className="price-item-copy"><strong>{item.name}</strong>{item.description && <p>{item.description}</p>}{item.note && <small>{item.note}</small>}</div>
                      <div className="price-item-value">{item.prices[index]}</div>
                    </div>
                  ))}
                </div>}
              </div>
            );
          })}
        </div>
        <div className="price-bottom"><span>Нужен точный расчёт?</span><a href="#booking-form">Отправить запрос в студию <span>↗</span></a></div>
      </div>
    </section>
  );
}
