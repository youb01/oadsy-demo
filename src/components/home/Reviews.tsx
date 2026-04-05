import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { FiStar } from 'react-icons/fi';
import { reviews } from '../../data/reviews';

export default function Reviews() {
  return (
    <section style={{ background: 'var(--off-white)', padding: '7rem 0', overflow: 'hidden' }}>
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '3.5rem',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <span className="section-label">Beoordelingen</span>
            <h2 className="section-heading">
              Wat bestuurders<br /><em>zeggen</em>
            </h2>
          </div>
          <p style={{ color: 'var(--gray-400)', fontSize: '0.875rem' }}>
            700+ klanten
          </p>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          loop
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            640:  { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          style={{ paddingBottom: '3rem' }}
        >
          {reviews.map((review) => (
            <SwiperSlide key={review.id}>
              <div className="review-card">
                {/* Stars */}
                <div style={{ display: 'flex', gap: '3px', marginBottom: '1.25rem' }}>
                  {[1,2,3,4,5].map((i) => (
                    <FiStar key={i} size={13} fill="#C8993A" stroke="#C8993A" />
                  ))}
                </div>

                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.05rem',
                    fontStyle: 'italic',
                    fontWeight: 400,
                    color: 'var(--black)',
                    lineHeight: 1.65,
                    marginBottom: '1.5rem',
                    flex: 1,
                  }}
                >
                  "{review.text}"
                </p>

                <div style={{ borderTop: '1px solid var(--gray-100)', paddingTop: '1rem' }}>
                  <p style={{ fontWeight: 600, fontSize: '0.875rem', marginBottom: '2px', color: 'var(--black)' }}>
                    {review.author}
                  </p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>
                    {review.productName}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
