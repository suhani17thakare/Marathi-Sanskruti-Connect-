import React, { useState } from 'react';
import { Star, CheckCircle } from 'lucide-react';

const Feedback: React.FC = () => {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMSG, setErrorMSG] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted. Rating:", rating, "Name:", name);
    
    if (rating === 0) {
      setErrorMSG('Please select a star rating before submitting.');
      return;
    }

    setIsSubmitting(true);
    setErrorMSG('');

    try {
      const backendUrl = `http://${window.location.hostname}:5000/api/feedback`;
      console.log("Fetching", backendUrl);
      const response = await fetch(backendUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, rating, feedback }),
      });
      console.log("Response received:", response.status);

      const data = await response.json();

      if (response.ok) {
        setSubmitted(true);
        setRating(0);
        setName('');
        setEmail('');
        setFeedback('');
      } else {
        setErrorMSG(data.error || 'Failed to submit feedback');
      }
    } catch (error) {
      console.error("Error submitting feedback:", error);
      setErrorMSG('Unable to reach server. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container section-padding" style={{ display: 'flex', justifyContent: 'center' }}>
      <div className="glass-panel feedback-card" data-aos="zoom-in">
        
        {submitted ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }} data-aos="fade-up">
            <CheckCircle size={60} color="var(--primary)" style={{ margin: '0 auto 20px' }} />
            <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--primary)', marginBottom: '10px' }}>Thank You!</h2>
            <p>Your feedback helps us preserve and promote our culture better.</p>
          </div>
        ) : (
          <>
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
              <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--primary)', fontSize: '2rem' }}>Share Your Thoughts</h2>
              <p style={{ opacity: 0.8 }}>We'd love to hear your feedback.</p>
              {errorMSG && <p style={{ color: 'red', marginTop: '10px', fontSize: '0.9rem' }}>{errorMSG}</p>}
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>How would you rate us?</label>
                <div style={{ display: 'flex', gap: '5px' }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', outline: 'none' }}
                    >
                      <Star 
                        size={30} 
                        fill={star <= (hoveredRating || rating) ? 'var(--secondary)' : 'none'} 
                        color={star <= (hoveredRating || rating) ? 'var(--secondary)' : 'rgba(255,255,255,0.3)'} 
                        style={{ transition: 'color 0.2s' }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  required 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{ width: '100%', padding: '15px', borderRadius: '10px', border: '1px solid var(--glass-border)', background: 'var(--glass-bg)', color: 'var(--text-color)', fontFamily: 'var(--font-body)', outline: 'none' }}
                />
              </div>

              <div>
                <input 
                  type="email" 
                  placeholder="Your Email ID" 
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ width: '100%', padding: '15px', borderRadius: '10px', border: '1px solid var(--glass-border)', background: 'var(--glass-bg)', color: 'var(--text-color)', fontFamily: 'var(--font-body)', outline: 'none' }}
                />
              </div>

              <div>
                <textarea 
                  placeholder="Your Feedback" 
                  required 
                  rows={4}
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  style={{ width: '100%', padding: '15px', borderRadius: '10px', border: '1px solid var(--glass-border)', background: 'var(--glass-bg)', color: 'var(--text-color)', fontFamily: 'var(--font-body)', outline: 'none', resize: 'vertical' }}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '10px' }} disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
              </button>
            </form>
          </>
        )}
      </div>
      
      <style>{`
        .feedback-card {
          width: 100%;
          maxWidth: 500px;
          padding: 40px;
          border-radius: 20px;
          background-image: linear-gradient(135deg, rgba(232, 82, 10, 0.1), rgba(245, 166, 35, 0.1));
        }
        input:focus, textarea:focus {
          border-color: var(--primary) !important;
          box-shadow: 0 0 10px rgba(232, 82, 10, 0.2);
        }
        @media (max-width: 480px) {
          .feedback-card {
            padding: 25px 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default Feedback;
