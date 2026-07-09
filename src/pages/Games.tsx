import React, { useState } from 'react';

const GAMES = [
  { name: 'Kho Kho', desc: 'Tag game of speed and strategy', img: '/images/kho_kho.png' },
  { name: 'Kabaddi', desc: 'Contact team sport requiring immense strength.', img: '/images/hero_landscape.png' },
  { name: 'Lagori', desc: 'Seven stones game combining aim and agility.', img: '/images/raigad_fort.png' },
  { name: 'Viti-Dandu', desc: 'Traditional village game similar to cricket.', img: '/images/warli_painting.png' },
];

const QUIZ_QUESTIONS = [
  { question: "Who founded the Maratha Empire?", options: ["Peshwa Bajirao", "Chhatrapati Shivaji Maharaj", "Mahadji Shinde", "Sant Tukaram"], answer: 1 },
  { question: "Which festival is considered the Marathi New Year?", options: ["Diwali", "Ganesh Chaturthi", "Gudi Padwa", "Makar Sankranti"], answer: 2 },
  { question: "Which fort served as the capital of the Maratha Empire under Shivaji Maharaj?", options: ["Pratapgad", "Raigad", "Sinhagad", "Shivneri"], answer: 1 },
  { question: "Which traditional folk dance form is highly popular in Maharashtra?", options: ["Garba", "Lavani", "Bhangra", "Kathak"], answer: 1 },
  { question: "What is the famous sweet dish prepared specially during Ganesh Chaturthi?", options: ["Puran Poli", "Shrikhand", "Jalebi", "Modak"], answer: 3 },
  { question: "Which prominent Bhakti saint wrote the 'Dnyaneshwari'?", options: ["Sant Tukaram", "Sant Eknath", "Sant Dnyaneshwar", "Sant Namdev"], answer: 2 },
  { question: "Which river, flowing through Maharashtra, is often called the 'Dakshin Ganga'?", options: ["Krishna", "Godavari", "Bhima", "Tapi"], answer: 1 },
  { question: "The Ajanta and Ellora caves are situated in which district?", options: ["Pune", "Nashik", "Chhatrapati Sambhajinagar", "Nagpur"], answer: 2 },
  { question: "Which traditional long cloth is worn as a turban by Maharashtrian men?", options: ["Pheta", "Safa", "Pagri", "Dhaka"], answer: 0 },
  { question: "What is the traditional poetic form used to narrate historical events and bravery?", options: ["Ovi", "Abhang", "Gondhal", "Powada"], answer: 3 }
];

const Games: React.FC = () => {
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const startQuiz = () => {
    setShowQuiz(true);
    setCurrentQ(0);
    setScore(0);
    setShowResult(false);
  };

  const handleAnswer = (optionIdx: number) => {
    if (optionIdx === QUIZ_QUESTIONS[currentQ].answer) {
      setScore(score + 1);
    }
    const nextQ = currentQ + 1;
    if (nextQ < QUIZ_QUESTIONS.length) {
      setCurrentQ(nextQ);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div className="container section-padding">
      <div className="games-header" data-aos="fade-down">
        <h1 className="section-title">Traditional Games</h1>
        <p>Rediscovering India's Playful Past</p>
      </div>

      <div className="games-grid">
        {GAMES.map((game, i) => (
          <div key={game.name} className="glass-panel game-card" data-aos="fade-up" data-aos-delay={i * 100}>
            <div className="game-card-img" style={{ backgroundImage: `url(${game.img})` }}></div>
            <div className="game-card-body">
              <h3 className="game-card-title">{game.name}</h3>
              <p className="game-card-desc">{game.desc}</p>
              <button className="btn-secondary game-rules-btn">Read Rules</button>
            </div>
          </div>
        ))}
      </div>

      <div className="quiz-start-wrapper" data-aos="zoom-in">
        <div className="glass-panel quiz-start-card">
          <h2 className="quiz-start-title">Test Your Cultural Knowledge!</h2>
          <p className="quiz-start-desc">Take our 10-question quiz about Marathi Heritage and Culture to see how much you know.</p>
          <button className="btn-primary" onClick={startQuiz}>Start Quiz</button>
        </div>
      </div>

      {showQuiz && (
        <div className="quiz-modal-overlay">
          <div className="glass-panel quiz-modal">
            <button onClick={() => setShowQuiz(false)} className="quiz-modal-close">&times;</button>
            
            {!showResult ? (
              <>
                <div className="quiz-modal-status">
                  <span>Question {currentQ + 1} of {QUIZ_QUESTIONS.length}</span>
                  <span>Score: {score}</span>
                </div>
                <div className="quiz-progress-bg">
                  <div style={{ width: `${((currentQ) / QUIZ_QUESTIONS.length) * 100}%` }} className="quiz-progress-bar"></div>
                </div>
                <h2 className="quiz-question-text">{QUIZ_QUESTIONS[currentQ].question}</h2>
                <div className="quiz-options-grid">
                  {QUIZ_QUESTIONS[currentQ].options.map((opt, idx) => (
                    <button 
                      key={idx} 
                      className="btn-secondary quiz-option-btn" 
                      onClick={() => handleAnswer(idx)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="quiz-result-container">
                <h2 className="quiz-result-title">Quiz Completed!</h2>
                <div className="quiz-result-score">
                  {score} <span className="quiz-result-total">/ {QUIZ_QUESTIONS.length}</span>
                </div>
                <p className="quiz-result-feedback">
                  {score >= 8 ? 'Excellent! You are a true connoisseur of Marathi culture.' 
                  : score >= 5 ? 'Good job! You know quite a bit about Maharashtra.'
                  : 'Keep exploring Marathi Sanskruti Connect to learn more!'}
                </p>
                <button className="btn-primary" onClick={startQuiz}>Try Again</button>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        .games-header {
          text-align: center;
          margin-bottom: 50px;
        }
        .games-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 30px;
        }
        .game-card {
          border-radius: 15px;
          overflow: hidden;
          text-align: center;
          transition: transform 0.3s;
          display: flex;
          flex-direction: column;
        }
        .game-card:hover {
          transform: translateY(-5px);
        }
        .game-card-img {
          height: 200px;
          background-size: cover;
          background-position: center;
        }
        .game-card-body {
          padding: 20px;
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
        }
        .game-card-title {
          font-family: var(--font-heading);
          color: var(--secondary);
          margin-bottom: 10px;
          font-weight: bold;
        }
        .game-card-desc {
          font-size: 0.9rem;
          margin-bottom: 15px;
        }
        .game-rules-btn {
          padding: 5px 15px;
          font-size: 0.9rem;
        }

        .quiz-start-wrapper {
          text-align: center;
          margin-top: 60px;
        }
        .quiz-start-card {
          padding: 40px;
          border-radius: 20px;
          display: inline-block;
          width: 100%;
          max-width: 600px;
        }
        .quiz-start-title {
          font-family: var(--font-heading);
          color: var(--primary);
          margin-bottom: 20px;
        }
        .quiz-start-desc {
          margin-bottom: 20px;
        }

        .quiz-modal-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background-color: rgba(0,0,0,0.85);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .quiz-modal {
          width: 100%;
          max-width: 600px;
          padding: 40px;
          border-radius: 20px;
          position: relative;
          background: var(--bg-color);
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        }
        .quiz-modal-close {
          position: absolute;
          top: 15px;
          right: 15px;
          background: none;
          border: none;
          font-size: 1.8rem;
          cursor: pointer;
          color: var(--text-color);
          line-height: 1;
        }
        .quiz-modal-status {
          display: flex;
          justify-content: space-between;
          margin-bottom: 10px;
          color: var(--primary);
          font-weight: bold;
        }
        .quiz-progress-bg {
          height: 6px;
          background: var(--glass-border);
          border-radius: 5px;
          margin-bottom: 30px;
          overflow: hidden;
        }
        .quiz-progress-bar {
          height: 100%;
          background: var(--primary);
          transition: width 0.3s ease;
        }
        .quiz-question-text {
          margin-bottom: 30px;
          font-size: 1.4rem;
          line-height: 1.4;
          font-family: var(--font-heading);
          text-align: left;
        }
        .quiz-options-grid {
          display: grid;
          gap: 15px;
        }
        .quiz-option-btn {
          text-align: left;
          padding: 15px 20px;
          font-size: 1.1rem;
          border-radius: 10px;
          width: 100%;
        }
        .quiz-result-container {
          text-align: center;
          padding: 20px 0;
        }
        .quiz-result-title {
          font-size: 2.2rem;
          color: var(--primary);
          margin-bottom: 20px;
          font-family: var(--font-heading);
        }
        .quiz-result-score {
          font-size: 4rem;
          font-weight: bold;
          color: var(--secondary);
          margin-bottom: 20px;
        }
        .quiz-result-total {
          font-size: 1.5rem;
          color: var(--text-color);
          opacity: 0.8;
        }
        .quiz-result-feedback {
          font-size: 1.1rem;
          margin-bottom: 30px;
        }

        @media (max-width: 768px) {
          .games-grid {
            gap: 20px;
          }
          .game-card-img {
            height: 160px;
          }
          .game-card-body {
            padding: 15px;
          }
          .quiz-modal {
            padding: 30px 20px;
          }
        }

        @media (max-width: 480px) {
          .games-grid {
            grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
            gap: 15px;
          }
          .game-card-img {
            height: 110px;
          }
          .game-card-body {
            padding: 10px;
          }
          .game-card-title {
            font-size: 1rem;
            margin-bottom: 5px;
          }
          .game-card-desc {
            font-size: 0.75rem;
            margin-bottom: 10px;
            line-height: 1.3;
          }
          .game-rules-btn {
            font-size: 0.75rem;
            padding: 4px 10px;
          }
          .quiz-start-card {
            padding: 20px;
          }
          .quiz-start-title {
            font-size: 1.3rem;
            margin-bottom: 12px;
          }
          .quiz-start-desc {
            font-size: 0.85rem;
            margin-bottom: 15px;
          }
          .quiz-modal {
            padding: 25px 15px;
          }
          .quiz-question-text {
            font-size: 1.1rem;
            margin-bottom: 20px;
          }
          .quiz-option-btn {
            padding: 10px 15px;
            font-size: 0.9rem;
          }
          .quiz-result-title {
            font-size: 1.8rem;
          }
          .quiz-result-score {
            font-size: 3rem;
          }
          .quiz-result-feedback {
            font-size: 0.95rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Games;
