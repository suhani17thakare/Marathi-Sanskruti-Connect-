import React, { useEffect, useState } from 'react';

const Loader: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Hide loader after 2 seconds
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'var(--bg-color)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 9999,
      transition: 'opacity 0.5s ease',
    }}>
      <div style={{
        width: '60px',
        height: '60px',
        border: '4px solid var(--primary)',
        borderTopColor: 'var(--secondary)',
        borderRadius: '50%',
        animation: 'spin-rangoli 1.5s linear infinite',
      }}></div>
      <p style={{ marginTop: '20px', fontFamily: 'var(--font-heading)', color: 'var(--primary)', fontWeight: 'bold' }}>
        मराठी संस्कृती
      </p>
    </div>
  );
};

export default Loader;
