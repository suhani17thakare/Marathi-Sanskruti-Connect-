import React, { useState } from 'react';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';

const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="auth-page" style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'linear-gradient(rgba(26, 10, 0, 0.6), rgba(26, 10, 0, 0.6)), url("/images/hero_landscape.png") no-repeat center center',
      backgroundSize: 'cover',
      padding: '40px 20px',
      marginTop: '-70px'
    }}>
      <div className={`auth-card glass-panel ${isLogin ? '' : 'flipped'}`}>
        
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', color: 'var(--secondary)' }}>
            {isLogin ? 'Login' : 'Sign Up'}
          </h2>
          <p style={{ opacity: 0.8 }}>{isLogin ? 'Welcome back to Marathi Sanskruti' : 'Join our cultural community'}</p>
        </div>

        <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {!isLogin && (
            <div className="input-group">
              <User size={20} className="input-icon" />
              <input type="text" placeholder="Username" required />
            </div>
          )}

          <div className="input-group">
            <Mail size={20} className="input-icon" />
            <input type="email" placeholder="Email Address" required />
          </div>

          <div className="input-group">
            <Lock size={20} className="input-icon" />
            <input type="password" placeholder="Password" required />
          </div>

          {!isLogin && (
            <div className="input-group">
              <Lock size={20} className="input-icon" />
              <input type="password" placeholder="Repeat Password" required />
            </div>
          )}

          {isLogin && (
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
                <input type="checkbox" /> Remember Me
              </label>
              <a href="#" style={{ color: 'var(--secondary)' }}>Forgot Password?</a>
            </div>
          )}

          <button className="btn-primary" style={{ width: '100%', marginTop: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
            {isLogin ? 'Login to Connect' : 'Create Account'} <ArrowRight size={18} />
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '30px', fontSize: '0.9rem' }}>
          {isLogin ? "Don't have an account?" : "Already have an account?"} 
          <button 
            onClick={() => setIsLogin(!isLogin)}
            style={{ 
              background: 'none', 
              border: 'none', 
              color: 'var(--secondary)', 
              fontWeight: 'bold', 
              cursor: 'pointer',
              marginLeft: '5px',
              fontSize: '1rem'
            }}
          >
            {isLogin ? 'Sign Up' : 'Login From Here'}
          </button>
        </p>

      </div>

      <style>{`
        .input-group {
          position: relative;
          display: flex;
          align-items: center;
        }
        .input-icon {
          position: absolute;
          left: 15px;
          color: rgba(255,255,255,0.7);
        }
        .input-group input {
          width: 100%;
          padding: 15px 15px 15px 45px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.2);
          background: rgba(0,0,0,0.3);
          color: white;
          font-family: var(--font-body);
          transition: var(--transition);
        }
        .input-group input::placeholder {
          color: rgba(255,255,255,0.5);
        }
        .input-group input:focus {
          outline: none;
          border-color: var(--primary);
          box-shadow: 0 0 10px rgba(232, 82, 10, 0.5);
          background: rgba(0,0,0,0.5);
        }
        .input-group input:focus + .input-icon {
          color: var(--primary);
        }
        
        .auth-card {
          width: 100%;
          maxWidth: 450px;
          padding: 40px;
          border-radius: 20px;
          position: relative;
          color: white;
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          animation: fade-in-up 0.5s ease-out forwards;
        }
        @media (max-width: 480px) {
          .auth-card {
            padding: 25px 20px;
          }
          .auth-card h2 {
            font-size: 2rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Auth;
