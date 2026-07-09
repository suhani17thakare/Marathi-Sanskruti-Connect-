import React from 'react';

import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="parallax-bg"></div>
        <div className="hero-overlay"></div>
        <div className="warli-overlay"></div>
        <div className="hero-content container" data-aos="fade-up" data-aos-duration="1500">
          <h1 className="hero-title" style={{ fontFamily: 'var(--font-heading)' }}>
            मराठी संस्कृती Connect
          </h1>
          <p className="hero-tagline marathi-text">"संस्कृती जपा, वारसा जगा"</p>
          <p className="hero-tagline-eng">Preserve Culture, Live the Legacy</p>
          <div className="hero-buttons">
            <Link to="/heritage" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              Explore Culture <ArrowRight size={18} />
            </Link>
            <Link to="/auth" className="btn-secondary" style={{ color: 'white', borderColor: 'white', display: 'inline-flex', alignItems: 'center' }}>
              Join Community
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container stats-grid">
          <div className="stat-card" data-aos="fade-up" data-aos-delay="0">
            <h3>250+</h3>
            <p>Users Engaged</p>
          </div>
          <div className="stat-card" data-aos="fade-up" data-aos-delay="100">
            <h3>10+</h3>
            <p>Heritage Sites</p>
          </div>
          <div className="stat-card" data-aos="fade-up" data-aos-delay="200">
            <h3>5+</h3>
            <p>Art Forms</p>
          </div>
          <div className="stat-card" data-aos="fade-up" data-aos-delay="300">
            <h3>20+</h3>
            <p>Recipes</p>
          </div>
        </div>
      </section>

      {/* Highlight & Quick Links */}
      <section className="section-padding" style={{ backgroundColor: 'transparent' }}>
        <div className="container">
          <h2 className="section-title" data-aos="fade-up">Today's Cultural Highlight</h2>
          
          <div className="highlight-card hover-glow glass-panel" data-aos="zoom-in">
            <div className="highlight-content">
              <h3>The Art of Warli Painting</h3>
              <p>
                Warli painting is a form of tribal art mostly created by the tribal people from the North Sahyadri Range in Maharashtra, India. 
                These paintings mainly depict daily activities such as farming, dancing, hunting, praying, and more.
              </p>
              <Link to="/arts" className="btn-primary" style={{ marginTop: '20px' }}>Learn More</Link>
            </div>
            <div className="highlight-image" style={{ background: `url('/images/warli_painting.png') no-repeat center center`, backgroundSize: 'cover', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '200px' }}>
            </div>
          </div>

          <h2 className="section-title" style={{ marginTop: '80px' }} data-aos="fade-up">Explore Maharashtra</h2>
          <div className="explore-grid">
            {['Festivals', 'Heritage', 'Arts', 'Food'].map((item, idx) => (
              <Link key={item} to={`/${item.toLowerCase()}`} className="explore-card hover-glow" data-aos="fade-up" data-aos-delay={idx * 100}>
                <div className="explore-icon">{item === 'Festivals' ? '🎉' : item === 'Heritage' ? '🏛️' : item === 'Arts' ? '🎨' : '🍱'}</div>
                <h3>{item}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .hero-section {
          height: 90vh;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: white;
          overflow: hidden;
          margin-top: -70px; /* offset navbar */
        }
        .parallax-bg {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(rgba(26, 10, 0, 0.3), rgba(26, 10, 0, 0.2)), url('/images/hero_landscape.png') no-repeat center center;
          background-size: cover;
          background-attachment: fixed;
          z-index: -2;
        }
        .hero-overlay {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0, 0, 0, 0.45);
          z-index: -1;
        }
        .warli-overlay {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background-image: radial-gradient(rgba(255, 255, 255, 0.05) 2px, transparent 2px);
          background-size: 40px 40px;
          z-index: -1;
          opacity: 0.5;
        }
        .hero-title {
          font-size: 4.5rem;
          margin-bottom: 20px;
          text-shadow: 0 4px 15px rgba(0,0,0,0.6);
          color: var(--secondary);
        }
        .hero-tagline {
          font-size: 2.2rem;
          font-weight: 600;
          margin-bottom: 8px;
          color: #ffffff;
          text-shadow: 0 4px 12px rgba(0, 0, 0, 0.7), 0 0 20px rgba(0, 0, 0, 0.4);
        }
        .hero-tagline-eng {
          font-size: 1.25rem;
          color: #ffffff;
          margin-bottom: 35px;
          letter-spacing: 3px;
          text-transform: uppercase;
          font-weight: 500;
          text-shadow: 0 2px 6px rgba(0, 0, 0, 0.7);
        }
        .hero-buttons {
          display: flex;
          gap: 24px;
          justify-content: center;
          align-items: center;
          margin-top: 10px;
        }
        
        .stats-section {
          background: linear-gradient(135deg, rgba(232, 82, 10, 0.95), rgba(200, 60, 5, 0.95));
          color: white;
          padding: 24px 0;
          margin-top: -50px;
          position: relative;
          z-index: 10;
          border-radius: 16px;
          max-width: 1100px;
          margin-left: auto;
          margin-right: auto;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15), 0 4px 10px rgba(232, 82, 10, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        @media (max-width: 1200px) {
          .stats-section {
            margin-left: 20px;
            margin-right: 20px;
          }
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
          gap: 20px;
          text-align: center;
        }
        .stat-card h3 {
          font-size: 2.5rem;
          font-family: var(--font-heading);
          margin-bottom: 8px;
          color: var(--secondary);
        }
        .stat-card p {
          font-size: 0.95rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          font-weight: 500;
          opacity: 0.85;
        }

        .highlight-card {
          display: flex;
          border-radius: 20px;
          overflow: hidden;
          background-color: var(--glass-bg);
          border: 1px solid var(--glass-border);
          margin-top: 30px;
        }
        .highlight-content {
          padding: 40px;
          flex: 1;
        }
        .highlight-content h3 {
          font-size: 2rem;
          color: var(--primary);
          margin-bottom: 15px;
          font-family: var(--font-heading);
        }
        .highlight-image {
          flex: 1;
        }

        .explore-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
          gap: 20px;
          margin-top: 40px;
        }
        .explore-card {
          background-color: var(--glass-bg);
          border: 1px solid var(--glass-border);
          padding: 30px 15px;
          text-align: center;
          border-radius: 15px;
          transition: transform 0.3s, box-shadow 0.3s;
          cursor: pointer;
        }
        .explore-icon {
          font-size: 2.5rem;
          margin-bottom: 15px;
        }
        .explore-card h3 {
          font-size: 1.25rem;
          color: var(--text-color);
        }
        .explore-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.1);
          border-color: var(--primary);
        }
        
        @media (max-width: 768px) {
          .hero-section {
            height: auto;
            min-height: 80vh;
            padding: 100px 0 50px;
          }
          .hero-title { font-size: 3rem; }
          .hero-tagline { font-size: 1.5rem; }
          .hero-tagline-eng { font-size: 1.1rem; margin-bottom: 25px; }
          .highlight-card { flex-direction: column; }
          .highlight-content { padding: 25px; }
          .highlight-image { min-height: 250px; }
          .stats-section { margin-top: -20px; padding: 20px 0; }
          .stat-card h3 { font-size: 2rem; }
          .stat-card p { font-size: 0.8rem; }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 2.25rem;
          }
          .hero-tagline {
            font-size: 1.25rem;
          }
          .hero-tagline-eng {
            font-size: 0.9rem;
            letter-spacing: 1.5px;
            margin-bottom: 20px;
          }
          .hero-buttons {
            flex-direction: column;
            width: 100%;
            gap: 12px;
          }
          .hero-buttons a {
            width: 100%;
            justify-content: center;
          }
          .explore-card {
            padding: 20px 10px;
          }
          .explore-icon {
            font-size: 2rem;
            margin-bottom: 10px;
          }
          .explore-card h3 {
            font-size: 1.1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
