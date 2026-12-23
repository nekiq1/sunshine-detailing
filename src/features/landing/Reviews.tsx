import { ArrowUpRight, Star } from 'lucide-react';
import SectionHeading from '../../components/SectionHeading';
import { reviews } from '../../../data/reviews';

const yandexReviewsUrl = 'https://yandex.com/maps/org/sanshayn/175878431811/reviews/';

export default function Reviews() {
  return (
    <section className="section section-black reviews-section" id="reviews">
      <div className="wrap">
        <div className="reviews-top">
          <SectionHeading title={<>Результат виден.<br /><em>Доверие — тоже.</em></>} description="Короткие впечатления клиентов из опубликованных отзывов на Яндекс Картах." />
          <div className="review-rating"><div className="review-rating-number">5.0</div><div><div className="stars"><Star /><Star /><Star /><Star /><Star /></div><strong>Яндекс Карты</strong><span>31 оценка в карточке студии</span></div></div>
        </div>
        <div className="reviews-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <div className="review-card-top"><div className="stars"><Star /><Star /><Star /><Star /><Star /></div></div>
              <p>«{review.text}»</p>
              <div className="review-author"><span className="review-avatar">{review.name.slice(0, 1).toUpperCase()}</span><div><strong>{review.name}</strong><small>{review.date}</small></div></div>
            </article>
          ))}
        </div>
        <a href={yandexReviewsUrl} className="reviews-link" target="_blank" rel="noreferrer">Все отзывы на Яндекс Картах <ArrowUpRight size={16} /></a>
      </div>
    </section>
  );
}
