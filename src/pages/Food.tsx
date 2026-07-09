import React, { useState } from 'react';

const RECIPES = [
  { name: 'Puran Poli', type: 'Sweet', img: '/images/puran_poli.png', steps: ['Boil chana dal', 'Mix with jaggery to make Puran', 'Stuff in wheat dough', 'Roast with ghee'] },
  { name: 'Misal Pav', type: 'Spicy', img: '/images/misal_pav.png', steps: ['Sprout moth beans', 'Prepare spicy rassa (gravy)', 'Add farsan and onions', 'Serve with pav'] },
  { name: 'Modak', type: 'Sweet', img: '/images/modak.png', steps: ['Grate coconut & mix with jaggery', 'Make rice flour dough', 'Shape into modaks with stuffing', 'Steam for 10-15 mins'] },
  { name: 'Bharli Vangi', type: 'Spicy', img: '/images/bharli_vangi.png', steps: ['Slit baby eggplants', 'Roast peanut and coconut masala', 'Stuff eggplants with masala', 'Cook in tomato onion gravy'] },
  { name: 'Vada Pav', type: 'Spicy', img: '/images/vada_pav.jpg', steps: ['Prepare spicy potato filling', 'Dip in besan (gram flour) batter', 'Deep fry until golden', 'Serve in pav with dry garlic chutney'] },
  { name: 'Kanda Poha', type: 'Breakfast', img: '/images/kanda_poha.jpg', steps: ['Wash and drain flattened rice', 'Temper mustard seeds, green chilies, and peanuts', 'Sauté onions and turmeric', 'Mix poha and garnish with coriander'] },
  { name: 'Shrikhand', type: 'Sweet', img: '/images/shrikhand.jpg', steps: ['Hang yogurt to remove whey (chakka)', 'Mix chakka with powdered sugar', 'Flavor with cardamom and saffron', 'Garnish with nuts and chill'] },
  { name: 'Thalipeeth', type: 'Savory', img: '/images/thalipeeth.jpg', steps: ['Mix bhajani (roasted multigrain flour)', 'Add chopped onions, coriander, and spices', 'Pat flat onto a hot oiled griddle', 'Roast on both sides until crisp'] }
];

const Food: React.FC = () => {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="container section-padding">
      <div className="food-header" data-aos="fade-down">
        <h1 className="section-title">Maharashtrian Cuisine</h1>
        <p className="food-subtitle">A beautiful balance of sweet, sour, and spicy flavors.</p>
      </div>

      <div className="food-grid">
        {RECIPES.map((recipe, i) => (
          <div key={recipe.name} className="glass-panel hover-glow recipe-card" data-aos="fade-up" data-aos-delay={i * 100} onClick={() => setExpanded(expanded === recipe.name ? null : recipe.name)}>
            <div style={{ backgroundImage: `url(${recipe.img})` }} className="recipe-card-img"></div>
            <div className="recipe-card-body">
              <div className="recipe-card-header">
                <h3 className="recipe-card-title">{recipe.name}</h3>
                <span className="recipe-badge">{recipe.type}</span>
              </div>

              {expanded === recipe.name && (
                <div className="recipe-steps" data-aos="fade-down">
                  <h4>Steps:</h4>
                  <ul>
                    {recipe.steps.map((step, idx) => (
                      <li key={idx} data-aos="fade-right" data-aos-delay={idx * 50}>{step}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .food-header {
          text-align: center;
          margin-bottom: 50px;
        }
        .food-subtitle {
          max-width: 600px;
          margin: 0 auto;
        }
        .food-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 30px;
        }
        .recipe-card {
          border-radius: 15px;
          overflow: hidden;
          cursor: pointer;
          display: flex;
          flex-direction: column;
        }
        .recipe-card-img {
          height: 200px;
          background-size: cover;
          background-position: center;
        }
        .recipe-card-body {
          padding: 20px;
          flex: 1;
        }
        .recipe-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
        }
        .recipe-card-title {
          font-family: var(--font-heading);
          color: var(--primary);
          font-size: 1.25rem;
          margin: 0;
        }
        .recipe-badge {
          font-size: 0.8rem;
          padding: 3px 10px;
          background: var(--secondary);
          color: white;
          border-radius: 10px;
          white-space: nowrap;
        }
        .recipe-steps {
          margin-top: 20px;
          border-top: 1px solid var(--glass-border);
          padding-top: 15px;
        }
        .recipe-steps h4 {
          margin-bottom: 10px;
          color: var(--text-color);
        }
        .recipe-steps ul {
          list-style-type: decimal;
          padding-left: 20px;
          font-size: 0.9rem;
          line-height: 1.6;
          color: var(--text-color);
        }

        @media (max-width: 768px) {
          .food-grid {
            gap: 20px;
          }
          .recipe-card-img {
            height: 180px;
          }
          .recipe-card-body {
            padding: 15px;
          }
        }

        @media (max-width: 480px) {
          .food-grid {
            grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
            gap: 15px;
          }
          .recipe-card-img {
            height: 120px;
          }
          .recipe-card-body {
            padding: 10px;
          }
          .recipe-card-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 5px;
          }
          .recipe-card-title {
            font-size: 1rem;
          }
          .recipe-badge {
            font-size: 0.65rem;
            padding: 2px 6px;
          }
          .recipe-steps {
            margin-top: 10px;
            padding-top: 10px;
          }
          .recipe-steps h4 {
            font-size: 0.85rem;
            margin-bottom: 5px;
          }
          .recipe-steps ul {
            font-size: 0.75rem;
            padding-left: 15px;
          }
        }
      `}</style>
    </div>
  );
};

export default Food;
