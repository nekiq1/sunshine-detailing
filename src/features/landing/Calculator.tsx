import { useMemo, useState } from 'react';
import { ArrowRight, Calculator as CalculatorIcon, Check, ChevronDown } from 'lucide-react';
import SectionHeading from '../../components/SectionHeading';
import { priceGroups, vehicleClasses, type VehicleClass } from '../../../data/pricing';
import { getStoredPrices } from '../../lib/storage';

export default function Calculator() {
  const groups = getStoredPrices(priceGroups);
  const [categoryId, setCategoryId] = useState(groups[0].id);
  const [serviceId, setServiceId] = useState(groups[0].items[0].id);
  const [vehicleClass, setVehicleClass] = useState<VehicleClass>('1');
  const category = groups.find((group) => group.id === categoryId) ?? groups[0];
  const service = category.items.find((item) => item.id === serviceId) ?? category.items[0];
  const price = service.prices[Number(vehicleClass) - 1];
  const serviceOptions = useMemo(() => category.items, [category]);

  const changeCategory = (id: string) => {
    const nextCategory = groups.find((group) => group.id === id) ?? groups[0];
    setCategoryId(id);
    setServiceId(nextCategory.items[0].id);
  };

  return (
    <section className="section calculator-section" id="calculator">
      <div className="wrap calculator-layout">
        <div className="calculator-intro">
          <SectionHeading title={<>Ваш автомобиль.<br /><em>Ваш расчёт.</em></>} description="Укажите направление, услугу и класс автомобиля — покажем цену по прайсу студии." />
          <div className="calculator-aside"><CalculatorIcon size={18} /><span>Итоговая стоимость может измениться после осмотра автомобиля и уточнения объёма работ.</span></div>
        </div>
        <div className="calculator-card">
          <div className="calculator-card-head"><strong>Расчёт стоимости</strong></div>
          <div className="calculator-field">
            <label htmlFor="calc-category">Категория</label>
            <div className="select-wrap"><select id="calc-category" value={categoryId} onChange={(event) => changeCategory(event.target.value)}>{groups.map((group) => <option value={group.id} key={group.id}>{group.title}</option>)}</select><ChevronDown size={17} /></div>
          </div>
          <div className="calculator-field">
            <label htmlFor="calc-service">Услуга</label>
            <div className="select-wrap"><select id="calc-service" value={serviceId} onChange={(event) => setServiceId(event.target.value)}>{serviceOptions.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select><ChevronDown size={17} /></div>
            {service.description && <p className="calculator-help">{service.description}</p>}
          </div>
          <div className="calculator-field">
            <label>Класс автомобиля</label>
            <div className="class-selector">
              {vehicleClasses.map((item) => (
                <button className={vehicleClass === item.id ? 'class-option is-active' : 'class-option'} key={item.id} onClick={() => setVehicleClass(item.id)} type="button">
                  <strong>{item.id}</strong><span>{item.details}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="calculator-result">
            <div><span>ОРИЕНТИРОВОЧНАЯ СТОИМОСТЬ</span><strong>{price}</strong><small>{service.name}</small></div>
            <Check size={22} />
          </div>
          <a className="button button--orange button--calc" href="#booking-form">Уточнить и записаться <ArrowRight size={17} /></a>
          <p className="calculator-foot">Расчёт по опубликованному прайсу Sunshine. Точную сумму подтвердит администратор.</p>
        </div>
      </div>
    </section>
  );
}
