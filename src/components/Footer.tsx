import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import cepLogo from '../assets/CEP logo.png';

const Footer: React.FC = () => {
  return (
    <footer style={{ backgroundColor: 'var(--dark)', color: 'var(--light)', padding: '60px 0 20px 0', marginTop: 'auto' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px', marginBottom: '40px' }}>
        
        <div>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--primary)', fontFamily: 'var(--font-heading)', fontSize: '1.8rem', marginBottom: '20px' }}>
            <img src={cepLogo} alt="CEP Logo" style={{ height: '50px', width: 'auto', borderRadius: '5px' }} />
            <span>मराठी संस्कृती <span style={{ fontSize: '1.2rem', fontFamily: 'var(--font-body)', fontWeight: 300, color: 'var(--light)' }}>Connect</span></span>
          </h3>
          <p style={{ opacity: 0.8, lineHeight: 1.6, marginBottom: '20px' }}>
            Preserving and promoting the rich cultural heritage of Maharashtra. Let's celebrate our roots together.
          </p>
          <div style={{ display: 'flex', gap: '15px' }}>
            <a href="#" style={{ color: 'var(--light)', opacity: 0.8, transition: 'color 0.3s' }} className="hover-text-primary">Facebook</a>
            <a href="#" style={{ color: 'var(--light)', opacity: 0.8, transition: 'color 0.3s' }} className="hover-text-primary">Twitter</a>
            <a href="#" style={{ color: 'var(--light)', opacity: 0.8, transition: 'color 0.3s' }} className="hover-text-primary">Instagram</a>
            <a href="#" style={{ color: 'var(--light)', opacity: 0.8, transition: 'color 0.3s' }} className="hover-text-primary">YouTube</a>
          </div>
        </div>

        <div>
          <h4 style={{ color: 'var(--secondary)', marginBottom: '20px', fontSize: '1.2rem' }}>Quick Links</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li><Link to="/festivals" style={{ opacity: 0.8 }} className="hover-text-primary">Festivals</Link></li>
            <li><Link to="/heritage" style={{ opacity: 0.8 }} className="hover-text-primary">Heritage Sites</Link></li>
            <li><Link to="/arts" style={{ opacity: 0.8 }} className="hover-text-primary">Traditional Arts</Link></li>
            <li><Link to="/food" style={{ opacity: 0.8 }} className="hover-text-primary">Maharashtrian Cuisine</Link></li>
          </ul>
        </div>

        <div>
          <h4 style={{ color: 'var(--secondary)', marginBottom: '20px', fontSize: '1.2rem' }}>Community</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li><Link to="/books" style={{ opacity: 0.8 }} className="hover-text-primary">Library & Books</Link></li>
            <li><Link to="/games" style={{ opacity: 0.8 }} className="hover-text-primary">Traditional Games</Link></li>
            <li><Link to="/auth" style={{ opacity: 0.8 }} className="hover-text-primary">Join Community</Link></li>
            <li><Link to="/feedback" style={{ opacity: 0.8 }} className="hover-text-primary">Send Feedback</Link></li>
          </ul>
        </div>

      </div>

      <div style={{ textAlign: 'center', borderTop: '1px solid rgba(255, 248, 240, 0.1)', paddingTop: '20px' }}>
        <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: 'var(--secondary)', marginBottom: '10px' }}>
          "संस्कृती जपा, वारसा जगा"
        </p>
        <p style={{ fontSize: '0.9rem', opacity: 0.6, marginBottom: '5px' }}>
          &copy; {new Date().getFullYear()} Marathi Sanskruti Connect. Made with <Heart size={14} style={{ color: 'var(--accent)', display: 'inline', verticalAlign: 'middle' }} /> in Maharashtra.
        </p>
        <p style={{ fontSize: '0.85rem', opacity: 0.8, color: 'var(--primary)' }}>
          Created by Onkar Chand and Suhani Thakare
        </p>
      </div>

      <style>{`
        .hover-text-primary:hover {
          color: var(--primary) !important;
          opacity: 1 !important;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
