import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

interface ProductImagesProps {
  images:      string[];
  productName: string;
}

export default function ProductImages({ images, productName }: ProductImagesProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(0);

  const navigate = (delta: number) => {
    setDirection(delta);
    setActiveIdx((i) => (i + delta + images.length) % images.length);
  };

  const goTo = (i: number) => {
    setDirection(i > activeIdx ? 1 : -1);
    setActiveIdx(i);
  };

  return (
    <div className="product-gallery">

      {/* ── Main image ─────────────────────────── */}
      <div className="gallery-main">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.img
            key={activeIdx}
            className="main-image"
            src={images[activeIdx]}
            alt={`${productName} – ${activeIdx + 1}`}
            custom={direction}
            variants={{
              enter:  (d: number) => ({ opacity: 0, x: d * 20 }),
              center: { opacity: 1, x: 0 },
              exit:   (d: number) => ({ opacity: 0, x: d * -20 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.28, ease: 'easeOut' }}
            style={{ display: 'block' }}
          />
        </AnimatePresence>

        {/* Image counter */}
        {images.length > 1 && (
          <div className="gallery-counter">
            {activeIdx + 1} / {images.length}
          </div>
        )}

        {/* Navigation arrows */}
        {images.length > 1 && (
          <>
            <button
              className="gallery-arrow gallery-arrow-prev"
              onClick={() => navigate(-1)}
              aria-label="Vorige afbeelding"
            >
              <FiChevronLeft size={16} strokeWidth={2} />
            </button>
            <button
              className="gallery-arrow gallery-arrow-next"
              onClick={() => navigate(1)}
              aria-label="Volgende afbeelding"
            >
              <FiChevronRight size={16} strokeWidth={2} />
            </button>
          </>
        )}
      </div>

      {/* ── Thumbnails ─────────────────────────── */}
      {images.length > 1 && (
        <div className="thumbs-row">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`thumb-btn${activeIdx === i ? ' active' : ''}`}
              aria-label={`Afbeelding ${i + 1}`}
            >
              <img src={img} alt={`${productName} ${i + 1}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
