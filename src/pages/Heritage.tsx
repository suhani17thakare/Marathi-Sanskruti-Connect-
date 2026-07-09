import React from 'react';

const FORTS = [
  { name: 'Raigad Fort', desc: 'Capital of Chhatrapati Shivaji Maharaj\'s empire', img: '/images/raigad_fort.png', location: 'Mahad' },
  { name: 'Pratapgad Fort', desc: 'Famous for the Battle of Pratapgad and valor of Maratha warriors.', img: '/images/purandar_fort.png', location: 'Mahabaleshwar' },
  { name: 'Sinhagad Fort', desc: '"Gad aala pan sinh gela" - A symbol of Tanaji Malusare\'s bravery.', img: '/images/hero_landscape.png', location: 'Pune' },
  { name: 'Lohagad Fort', desc: 'An iron fort representing the unyielding strength of the Maratha dynasty.', img: '/images/purandar_fort.png', location: 'Lonavala' },
];

const TEMPLES = [
  { name: 'Pandharpur', desc: 'The holy abode of Lord Vithoba, the center of the Warkari movement.', img: '/images/pandharpur_temple.png', location: 'Solapur' },
  { name: 'Trimbakeshwar', desc: 'One of the 12 Jyotirlingas, located near Nashik.', img: '/images/pandharpur_temple.png', location: 'Nashik' },
  { name: 'Alandi', desc: 'Known for the Samadhi of Sant Dnyaneshwar Maharaj.', img: '/images/pandharpur_temple.png', location: 'Pune' },
];

const Heritage: React.FC = () => {
  return (
    <div className="heritage-page">
      <div className="container section-padding">
        
        <div style={{ textAlign: 'center', marginBottom: '60px' }} data-aos="fade-up">
          <h1 className="section-title">Magnificent Forts</h1>
          <p style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem', opacity: 0.8 }}>
            Discover the invincible forts that stand as a testament to the strategic brilliance of the Maratha Empire.
          </p>
        </div>

        <div className="heritage-grid">
          {FORTS.map((fort, idx) => (
            <div key={fort.name} className="heritage-card" data-aos="zoom-in" data-aos-delay={idx * 100}>
              <div className="heritage-img" style={{ backgroundImage: `url(${fort.img})` }}></div>
              <div className="heritage-overlay glass-panel">
                <div className="heritage-overlay-header">
                  <h3 className="heritage-card-title">{fort.name}</h3>
                  <span className="heritage-card-location primary-badge">📍 {fort.location}</span>
                </div>
                <p className="heritage-card-desc">{fort.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', margin: '80px 0 60px' }} data-aos="fade-up">
          <h1 className="section-title">Sacred Temples</h1>
          <p style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem', opacity: 0.8 }}>
            Maharashtra is a land of spirituality. Explore the ancient temples where devotion echoes through time.
          </p>
        </div>

        <div className="heritage-grid">
          {TEMPLES.map((temple, idx) => (
            <div key={temple.name} className="heritage-card" data-aos="zoom-in" data-aos-delay={idx * 100}>
              <div className="heritage-img" style={{ backgroundImage: `url(${temple.img})` }}></div>
              <div className="heritage-overlay glass-panel">
                <div className="heritage-overlay-header">
                  <h3 className="heritage-card-title">{temple.name}</h3>
                  <span className="heritage-card-location secondary-badge">📍 {temple.location}</span>
                </div>
                <p className="heritage-card-desc">{temple.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        .heritage-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 30px;
        }
        .heritage-card {
          border-radius: 15px;
          overflow: hidden;
          position: relative;
          height: 350px;
          cursor: pointer;
        }
        .heritage-img {
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        .heritage-card:hover .heritage-img {
          transform: scale(1.1);
        }
        .heritage-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          padding: 20px;
          transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          border-top: 2px solid var(--primary);
          transform: translateY(calc(100% - 65px));
          background: var(--glass-bg);
        }
        .heritage-card:hover .heritage-overlay {
          transform: translateY(0);
        }
        .heritage-overlay-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }
        .heritage-card-title {
          font-family: var(--font-heading);
          color: var(--text-color);
          margin: 0;
          font-weight: bold;
          font-size: 1.25rem;
        }
        .heritage-card-location {
          font-size: 0.7rem;
          padding: 2px 8px;
          color: white;
          border-radius: 10px;
          white-space: nowrap;
        }
        .primary-badge {
          background: var(--primary);
        }
        .secondary-badge {
          background: var(--secondary);
        }
        .heritage-card-desc {
          font-size: 0.9rem;
          color: var(--text-color);
          opacity: 0.9;
          line-height: 1.4;
        }

        @media (max-width: 768px) {
          .heritage-grid {
            grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
            gap: 20px;
          }
          .heritage-card {
            height: 320px;
          }
          .heritage-overlay {
            transform: translateY(0);
            padding: 15px;
          }
        }

        @media (max-width: 480px) {
          .heritage-grid {
            grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
            gap: 15px;
          }
          .heritage-card {
            height: 250px;
          }
          .heritage-overlay {
            padding: 10px;
          }
          .heritage-overlay-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 5px;
            margin-bottom: 8px;
          }
          .heritage-card-title {
            font-size: 0.95rem;
          }
          .heritage-card-location {
            font-size: 0.65rem;
            padding: 1px 6px;
          }
          .heritage-card-desc {
            font-size: 0.75rem;
            line-height: 1.3;
          }
        }
      `}</style>
    </div>
  );
};

export default Heritage;
