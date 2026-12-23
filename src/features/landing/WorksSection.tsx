import { ArrowLeft, ArrowRight, MoveUpRight } from 'lucide-react';
import { useRef } from 'react';
import SectionHeading from '../../components/SectionHeading';
import { galleryDefaults } from '../../../data/gallery';
import { getGallery } from '../../lib/storage';


export default function WorksSection() {
  const projects = getGallery(galleryDefaults);
  const trackRef = useRef<HTMLDivElement>(null);
  const scroll = (direction: -1 | 1) => trackRef.current?.scrollBy({ left: direction * 360, behavior: 'smooth' });

  return (
    <section className="section section-black" id="works">
      <div className="wrap">
        <div className="works-heading-row">
          <SectionHeading title={<>Каждая поверхность<br /><em>заслуживает внимания.</em></>} description="Основные направления ухода — от чистого интерьера до глубокого блеска кузова." />
          <div className="slider-controls">
            <button type="button" aria-label="Прокрутить назад" onClick={() => scroll(-1)}><ArrowLeft size={18} /></button>
            <button type="button" aria-label="Прокрутить вперёд" onClick={() => scroll(1)}><ArrowRight size={18} /></button>
          </div>
        </div>
        <div className="works-track" ref={trackRef}>
          {projects.map((project) => (
            <article className="work-card" key={project.title}>
              <div className="work-image"><img src={project.image} alt={project.subtitle} loading="lazy" /><span className="work-tag">{project.tag}</span></div>
              <div className="work-info"><div><h3>{project.title}</h3><p>{project.subtitle}</p></div><a href="#booking-form" aria-label={`Обсудить услугу: ${project.subtitle}`}><MoveUpRight size={19} /></a></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
