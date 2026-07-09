import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
// @ts-ignore
import 'swiper/css';
// @ts-ignore
import 'swiper/css/navigation';
// @ts-ignore
import 'swiper/css/pagination';

const BOOKS = [
  { title: 'Shivcharitra', author: 'Babasaheb Purandare', category: 'History', cover: '/images/shivcharitra_book.png', year: '1965', pages: '~1000' },
  { title: 'Shriman Yogi', author: 'Ranjit Desai', category: 'History', cover: '/images/shriman_yogi_book.png', year: '1964', pages: '~800' },
  { title: 'Maharashtrachi Lokdhara', author: 'Various', category: 'Folk', cover: '/images/lokdhara_book.png', year: '1980', pages: '~400' },
  { title: 'Jai Bhawani', author: 'N.S. Inamdar', category: 'History', cover: '/images/jai_bhawani_book.png', year: '1979', pages: '~650' },
  { title: 'Samagra Gadkari', author: 'Ram Ganesh Gadkari', category: 'Literature', cover: '/images/samagra_gadkari_book.png', year: '1920', pages: '~500' },
];

const Books: React.FC = () => {
  return (
    <div className="container section-padding">
      <div style={{ textAlign: 'center', marginBottom: '50px' }} data-aos="fade-down">
        <h1 className="section-title">Cultural Library</h1>
        <p>Explore the rich literature and history of Maharashtra.</p>
      </div>

      <div style={{ padding: '0 20px' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-color)', marginBottom: '20px' }}>Historical Masterpieces</h2>
        <Swiper 
          modules={[Navigation, Pagination]} 
          navigation 
          pagination={{ clickable: true }}
          spaceBetween={25} 
          slidesPerView={1} 
          breakpoints={{ 
            480: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 } 
          }}
          className="book-swiper"
        >
          {BOOKS.map((book, i) => (
            <SwiperSlide key={i} style={{ display: 'flex', justifyContent: 'center' }}>
              <div className="book-card" data-aos="zoom-in" data-aos-delay={i * 100}>
                <div className="book-cover" style={{ backgroundImage: `url(${book.cover})` }}></div>
                <div className="book-info glass-panel">
                  <h4>{book.title}</h4>
                  <p className="book-author">{book.author}</p>
                  <div className="book-meta">
                    <span>📅 {book.year}</span>
                    <span>📖 {book.pages} pages</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style>{`
        .book-swiper {
          padding-bottom: 40px !important;
        }
        .book-card {
          width: 200px;
          perspective: 1000px;
          cursor: pointer;
          margin: 15px 0 25px;
        }
        .book-cover {
          width: 100%;
          height: 280px;
          background-size: cover;
          border-radius: 5px 15px 15px 5px;
          box-shadow: 5px 5px 15px rgba(0,0,0,0.3);
          transition: transform 0.4s;
          transform-origin: left;
        }
        .book-card:hover .book-cover {
          transform: rotateY(-20deg) scale(1.05);
          box-shadow: 15px 15px 25px rgba(0,0,0,0.4);
        }
        .book-info {
          margin-top: 15px;
          padding: 12px;
          text-align: center;
          border-radius: 10px;
        }
        .book-info h4 {
          color: var(--text-color);
          font-family: var(--font-heading);
          margin-bottom: 5px;
          font-weight: bold;
        }
        .book-author {
          font-size: 0.85rem;
          color: var(--text-color);
          opacity: 0.9;
          margin-bottom: 8px;
        }
        .book-meta {
          display: flex;
          justify-content: space-around;
          font-size: 0.75rem;
          color: var(--text-color);
          opacity: 0.8;
          border-top: 1px solid var(--glass-border);
          padding-top: 8px;
        }
        .swiper-pagination-bullet-active {
          background-color: var(--primary) !important;
        }
        @media (max-width: 768px) {
          .swiper-button-next, .swiper-button-prev {
            display: none !important;
          }
        }
        @media (max-width: 480px) {
          .book-card {
            width: 160px;
          }
          .book-cover {
            height: 220px;
          }
          .book-info h4 {
            font-size: 0.95rem;
          }
          .book-author {
            font-size: 0.75rem;
          }
          .book-meta {
            font-size: 0.65rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Books;
