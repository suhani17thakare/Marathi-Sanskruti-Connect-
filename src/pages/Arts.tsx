import React from 'react';

const ARTS = [
  { name: 'Warli Painting', desc: 'Tribal art form using geometric shapes.', img: '/images/warli_painting.png', region: 'Palghar', material: 'Rice Paste' },
  { name: 'Paithani Weaving', desc: 'Exquisite silk sarees with zari borders.', img: '/images/paithani.png', region: 'Paithan', material: 'Silk & Zari' },
  { name: 'Ganesh Idol Making', desc: 'Crafting eco-friendly Shadu Mati idols.', img: '/images/ganesh_festival.png', region: 'Pen', material: 'Shadu Clay' },
  { name: 'Kolhapuri Chappal', desc: 'Hand-crafted leather slippers from Kolhapur.', img: '/images/kolhapuri_chappal.png', region: 'Kolhapur', material: 'Leather' },
  { name: 'Chitrakathi', desc: 'Scroll painting from Pinguli depicting epics.', img: '/images/warli_painting.png', region: 'Sindhudurg', material: 'Natural colors' },
  { name: 'Tambat Ali Copper Craft', desc: 'Pune\'s traditional copper shaping distinct for its mathar kaam.', img: '/images/kolhapuri_chappal.png', region: 'Pune', material: 'Copper' },
];

const Arts: React.FC = () => {
  return (
    <div className="container section-padding">
      <div className="arts-header" data-aos="fade-down">
        <h1 className="section-title">Traditional Arts & Crafts</h1>
        <p className="arts-subtitle">Maharashtra's artistic legacy passed down through generations.</p>
      </div>

      <div className="arts-grid">
        {ARTS.map((art, i) => (
          <div key={art.name} className="glass-panel art-card" data-aos="fade-up" data-aos-delay={i * 100}>
            <div style={{ backgroundImage: `url(${art.img})` }} className="art-card-img hover-glow"></div>
            <div className="art-card-body">
              <div className="art-card-badges">
                <span className="art-badge primary-bg">{art.region}</span>
                <span className="art-badge secondary-bg">{art.material}</span>
              </div>
              <h3 className="art-card-title">{art.name}</h3>
              <p className="art-card-desc">{art.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .arts-header {
          text-align: center;
          margin-bottom: 50px;
        }
        .arts-subtitle {
          max-width: 600px;
          margin: 0 auto;
        }
        .arts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 30px;
        }
        .art-card {
          border-radius: 15px;
          overflow: hidden;
          transition: var(--transition);
        }
        .art-card-img {
          height: 250px;
          background-size: cover;
          background-position: center;
        }
        .art-card-body {
          padding: 20px;
        }
        .art-card-badges {
          display: flex;
          justify-content: space-between;
          margin-bottom: 10px;
          gap: 5px;
        }
        .art-badge {
          font-size: 0.75rem;
          font-weight: 600;
          padding: 4px 10px;
          color: white;
          border-radius: 12px;
          white-space: nowrap;
        }
        .art-badge.primary-bg {
          background: var(--primary);
        }
        .art-badge.secondary-bg {
          background: var(--secondary);
        }
        .art-card-title {
          font-family: var(--font-heading);
          color: var(--text-color);
          margin-bottom: 8px;
          font-weight: bold;
        }
        .art-card-desc {
          font-size: 0.95rem;
          color: var(--text-color);
          opacity: 0.85;
        }

        @media (max-width: 768px) {
          .arts-grid {
            gap: 20px;
          }
          .art-card-img {
            height: 200px;
          }
          .art-card-body {
            padding: 15px;
          }
        }

        @media (max-width: 480px) {
          .arts-grid {
            grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
            gap: 15px;
          }
          .art-card-img {
            height: 140px;
          }
          .art-card-body {
            padding: 10px;
          }
          .art-card-badges {
            flex-direction: column;
            gap: 4px;
            margin-bottom: 8px;
          }
          .art-badge {
            font-size: 0.65rem;
            padding: 2px 6px;
            text-align: center;
          }
          .art-card-title {
            font-size: 0.95rem;
            margin-bottom: 4px;
          }
          .art-card-desc {
            font-size: 0.75rem;
            line-height: 1.3;
          }
        }
      `}</style>
    </div>
  );
};

export default Arts;
