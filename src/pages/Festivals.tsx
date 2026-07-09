import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
// @ts-ignore
import 'swiper/css';
// @ts-ignore
import 'swiper/css/effect-fade';
// @ts-ignore
import 'swiper/css/pagination';

const FESTIVALS = [
  { name: 'Gudi Padwa', season: 'Spring', date: 'March/April', desc: 'The Marathi New Year. Celebrated by hoisting the Gudi, representing victory and joy.', img: '/images/gudi_padwa_img.png' },
  { name: 'Akshaya Tritiya', season: 'Summer', date: 'April/May', desc: 'An auspicious day for new beginnings and buying gold.', img: '/images/pandharpur_temple.png' },
  { name: 'Vat Pournima', season: 'Summer', date: 'May/June', desc: 'Women pray for the long life of their husbands by tying threads around a banyan tree.', img: '/images/hero_landscape.png' },
  { name: 'Ashadhi Ekadashi', season: 'Monsoon', date: 'June/July', desc: 'The great Wari pilgrimage concludes at Pandharpur to worship Lord Vithoba.', img: '/images/ashadhi_ekadashi.png' },
  { name: 'Ganesh Chaturthi', season: 'Monsoon', date: 'August/September', desc: 'The grandest 10-day festival of Maharashtra welcoming Lord Ganesha.', img: '/images/ganesh_festival.png' },
  { name: 'Navratri', season: 'Autumn', date: 'September/October', desc: 'Nine nights of worship of the Goddess, ending with Dussehra.', img: '/images/warli_painting.png' },
  { name: 'Diwali', season: 'Autumn', date: 'October/November', desc: 'The festival of lights. Celebrated with faral (sweets) and diyas.', img: '/images/diwali_festival.png' },
  { name: 'Makar Sankranti', season: 'Winter', date: 'January', desc: 'Harvest festival exchanging Tilgul - "Tilgul ghya, goad goad bola".', img: '/images/hero_landscape.png' },
];

const Festivals: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [activeFlippedCard, setActiveFlippedCard] = useState<string | null>(null);

  const filtered = filter === 'All' ? FESTIVALS : FESTIVALS.filter(f => f.season === filter);

  return (
    <div className="festivals-page">
      {/* Hero Carousel */}
      <section className="festival-hero">
        <Swiper
          modules={[Autoplay, EffectFade, Pagination]}
          effect="fade"
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className="festival-swiper"     
        >
          {FESTIVALS.slice(0, 4).map((fest, idx) => (
            <SwiperSlide key={idx}>
              <div style={{ backgroundImage: `url(${fest.img})` }} className="slide-bg">
                <div className="slide-content" data-aos="fade-up">
                  <h1 className="swiper-slide-title">
                    {fest.name}
                  </h1>
                  <p className="swiper-slide-desc">{fest.desc}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="container section-padding">
        <div style={{ textAlign: 'center', marginBottom: '40px' }} data-aos="fade-in">
          <h2 className="section-title">Explore Festivals</h2>
          <div className="filter-buttons">
            {['All', 'Spring', 'Summer', 'Monsoon', 'Autumn', 'Winter'].map(season => (
              <button 
                key={season}
                onClick={() => setFilter(season)}
                className={`btn-filter ${filter === season ? 'active' : ''}`}
              >
                {season}
              </button>
            ))}
          </div>
        </div>

        <div className="festivals-grid">
          {filtered.map((fest, idx) => (
            <div 
              key={fest.name} 
              className="fest-card-wrapper" 
              data-aos="flip-up" 
              data-aos-delay={idx * 50}
              onClick={() => setActiveFlippedCard(activeFlippedCard === fest.name ? null : fest.name)}
            >
              <div className={`fest-card ${activeFlippedCard === fest.name ? 'flipped' : ''}`}>
                <div className="fest-card-front" style={{ backgroundImage: `url(${fest.img})` }}>
                  <div className="fest-card-overlay">
                    <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--secondary)' }}>{fest.name}</h3>
                    <p>{fest.date}</p>
                  </div>
                </div>
                <div className="fest-card-back glass-panel">
                  <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--primary)', marginBottom: '15px' }}>{fest.name}</h3>
                  <p style={{ fontSize: '0.9rem', marginBottom: '15px' }}>{fest.desc}</p>
                  <p style={{ fontWeight: 'bold' }}>Season: {fest.season}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        .festival-hero {
          height: 60vh;
          width: 100%;
        }
        .festival-swiper {
          height: 100%;
        }
        .slide-bg {
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }
        .slide-bg::before {
          content: '';
          position: absolute;
          top:0; left:0; right:0; bottom:0;
          background: rgba(0,0,0,0.4);
        }
        .slide-content {
          position: relative;
          z-index: 10;
          text-align: center;
          max-width: 800px;
          padding: 20px;
        }
        .swiper-slide-title {
          font-family: var(--font-heading);
          font-size: 4rem;
          color: var(--secondary);
          text-shadow: 2px 2px 10px rgba(0,0,0,0.8);
          margin-bottom: 10px;
        }
        .swiper-slide-desc {
          font-size: 1.5rem;
          color: white;
          text-shadow: 1px 1px 5px rgba(0,0,0,0.8);
        }

        .filter-buttons {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
        }
        .btn-filter {
          padding: 8px 20px;
          border-radius: 20px;
          border: 1px solid var(--primary);
          background: transparent;
          color: var(--text-color);
          cursor: pointer;
          transition: var(--transition);
          font-weight: 500;
        }
        .btn-filter.active, .btn-filter:hover {
          background: var(--primary);
          color: white;
        }

        .festivals-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 30px;
        }

        .fest-card-wrapper {
          perspective: 1000px;
          height: 350px;
        }
        .fest-card {
          width: 100%;
          height: 100%;
          position: relative;
          transition: transform 0.8s;
          transform-style: preserve-3d;
          cursor: pointer;
        }
        .fest-card-wrapper:hover .fest-card,
        .fest-card.flipped {
          transform: rotateY(180deg);
        }
        .fest-card-front, .fest-card-back {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          border-radius: 15px;
          overflow: hidden;
        }
        .fest-card-front {
          background-size: cover;
          background-position: center;
        }
        .fest-card-overlay {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          background: linear-gradient(transparent, rgba(0,0,0,0.9));
          padding: 20px;
          color: white;
        }
        .fest-card-overlay h3 {
          font-size: 1.5rem;
          margin-bottom: 5px;
        }
        .fest-card-back {
          transform: rotateY(180deg);
          padding: 30px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          text-align: center;
          border: 1px solid var(--primary);
        }

        @media (max-width: 768px) {
          .festival-hero {
            height: 40vh;
          }
          .swiper-slide-title {
            font-size: 2.5rem;
          }
          .swiper-slide-desc {
            font-size: 1.1rem;
          }
          .festivals-grid {
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 20px;
          }
          .fest-card-wrapper {
            height: 300px;
          }
          .fest-card-back {
            padding: 15px;
          }
        }

        @media (max-width: 480px) {
          .festival-hero {
            height: 35vh;
          }
          .swiper-slide-title {
            font-size: 2rem;
          }
          .swiper-slide-desc {
            font-size: 0.95rem;
          }
          .festivals-grid {
            grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
            gap: 15px;
          }
          .fest-card-wrapper {
            height: 250px;
          }
          .fest-card-overlay {
            padding: 10px;
          }
          .fest-card-overlay h3 {
            font-size: 1.15rem;
          }
          .fest-card-overlay p {
            font-size: 0.8rem;
          }
          .fest-card-back h3 {
            font-size: 1.15rem;
            margin-bottom: 8px !important;
          }
          .fest-card-back p {
            font-size: 0.8rem !important;
            margin-bottom: 8px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Festivals;
