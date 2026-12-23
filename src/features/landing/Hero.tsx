import { ArrowDown, ArrowUpRight, MapPin, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { MouseEvent } from 'react';
import { getSiteContent } from '../../lib/storage';

const videoPoster = 'https://images.pexels.com/videos/6159183/auto-brush-car-car-care-6159183.jpeg?auto=compress&dpr=1&h=750&w=1260';
const videoSource = 'https://videos.pexels.com/video-files/6159183/6159183-hd_1920_1080_30fps.mp4';

export default function Hero() {
  const content = getSiteContent();
  const [playVideo, setPlayVideo] = useState(false);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const desktop = window.matchMedia('(min-width: 761px)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPlayVideo(desktop && !reducedMotion && !connection?.saveData);
  }, []);
  const handleChooseService = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.history.replaceState(null, '', '#services');
    window.requestAnimationFrame(() => {
      const target = document.getElementById('services');
      if (!target) return;
      const headerOffset = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset - 14;
      window.scrollTo({ top: Math.max(0, top), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  };
  return (
    <section className="hero" id="top">
      <div className="hero-media" aria-hidden="true">
        <video autoPlay={playVideo} muted loop playsInline preload={playVideo ? "metadata" : "none"} poster={videoPoster}>
          <source src={videoSource} type="video/mp4" />
        </video>
      </div>
      <div className="hero-glow" />
      <div className="wrap hero-content">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}>
          <div className="eyebrow eyebrow--light"><span className="eyebrow-dot" /> ЕКАТЕРИНБУРГ · ДЕТЕЙЛИНГ-СТУДИЯ</div>
          <h1>{content.heroLineOne}<br />{content.heroLineTwo} <em>{content.heroHighlight}</em></h1>
          <p className="hero-lead">{content.heroDescription}</p>
          <div className="hero-buttons">
            <a className="button button--orange" href="#booking-form">{content.bookingLabel} <ArrowUpRight size={17} /></a>
            <a className="button button--ghost" href="#services" onClick={handleChooseService}>Выбрать услугу <ArrowDown size={16} /></a>
          </div>
          <div className="hero-meta">
            <a className="hero-rating" href="https://yandex.com/maps/org/sunshine/175878431811/" target="_blank" rel="noreferrer" aria-label="Открыть карточку Sunshine на Яндекс Картах">
              <div className="stars"><Star /><Star /><Star /><Star /><Star /></div><strong>5.0</strong><span>на Яндекс Картах</span>
            </a>
            <div className="hero-address"><MapPin size={15} /><span>{content.address}</span></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
