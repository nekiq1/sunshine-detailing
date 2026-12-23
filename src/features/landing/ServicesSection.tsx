import { ArrowUpRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeading from '../../components/SectionHeading';
import { serviceCards } from '../../../data/pricing';

export default function ServicesSection() {
  return (
    <section className="section section-dark" id="services">
      <div className="wrap">
        <SectionHeading title={<>Уход, который<br /><em>чувствуется.</em></>} description="Выберите задачу — подберём подходящий формат ухода, состав работ и время визита." />
        <div className="service-grid">
          {serviceCards.map((service, index) => (
            <motion.a
              href="#calculator"
              className={`service-card service-card--${index + 1}`}
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: index * 0.06, duration: 0.45 }}
            >
              <img src={service.image} alt={service.title} loading="lazy" />
              <div className="service-card-overlay" />
              <div className="service-card-top"><span>{service.tag}</span></div>
              <div className="service-card-content">
                <div className="service-card-icon"><Sparkles size={17} /></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <span className="service-card-arrow"><ArrowUpRight size={18} /></span>
            </motion.a>
          ))}
        </div>
        <div className="services-footnote"><span>Подберём уход под состояние и задачи вашего автомобиля.</span><a href="#booking-form">Обсудить услугу <ArrowUpRight size={15} /></a></div>
      </div>
    </section>
  );
}
