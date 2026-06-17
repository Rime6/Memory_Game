import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  // Configuration state
  const [difficulty, setDifficulty] = useState('beginner');
  const [flashSpeed, setFlashSpeed] = useState('medium');
  const [tileTheme, setTileTheme] = useState('neon');

  // Tile color themes
  const themes = {
    neon: {
      name: 'Neon',
      colors: ['#FF4136', '#00F5D4', '#FFD700', '#2ECC40', '#AF3DFF', '#FF9F1C'],
      swatches: ['#FF4136', '#00F5D4', '#FFD700', '#2ECC40'],
    },
    pastel: {
      name: 'Pastel',
      colors: ['#FFB3C6', '#A0C4FF', '#FDFFB6', '#B7E4C7', '#D6A4E4', '#FFC9DE'],
      swatches: ['#FFB3C6', '#A0C4FF', '#FDFFB6', '#B7E4C7'],
    },
    earth: {
      name: 'Earth',
      colors: ['#C9634A', '#6B7C4C', '#D4A96A', '#7C7C7C', '#A96B4C', '#5A6A44'],
      swatches: ['#C9634A', '#6B7C4C', '#D4A96A', '#7C7C7C'],
    },
  };

  const startGame = () => {
    navigate('/game', {
      state: {
        difficulty,
        flashSpeed,
        tileTheme,
        colors: themes[tileTheme].colors,
      },
    });
  };

  return (
    <div className="home-container">
      <div className="home-card">
        {/* Logo and Tagline */}
        <div className="logo-section">
          <h1 className="logo">ChromaMatch</h1>
          <p className="tagline">Test your memory. Beat your streak.</p>
        </div>

        {/* Configuration Sections */}
        <div className="config-sections">
          {/* Difficulty */}
          <div className="config-section">
            <label className="section-label">Difficulty</label>
            <div className="button-group">
              <button
                className={`config-btn ${difficulty === 'beginner' ? 'active' : ''}`}
                onClick={() => setDifficulty('beginner')}
              >
                Beginner
              </button>
              <button
                className={`config-btn ${difficulty === 'advanced' ? 'active' : ''}`}
                onClick={() => setDifficulty('advanced')}
              >
                Advanced
              </button>
            </div>
          </div>

          {/* Flash Speed */}
          <div className="config-section">
            <label className="section-label">Flash Speed</label>
            <div className="button-group">
              <button
                className={`config-btn ${flashSpeed === 'slow' ? 'active' : ''}`}
                onClick={() => setFlashSpeed('slow')}
              >
                Slow
              </button>
              <button
                className={`config-btn ${flashSpeed === 'medium' ? 'active' : ''}`}
                onClick={() => setFlashSpeed('medium')}
              >
                Medium
              </button>
              <button
                className={`config-btn ${flashSpeed === 'fast' ? 'active' : ''}`}
                onClick={() => setFlashSpeed('fast')}
              >
                Fast
              </button>
            </div>
          </div>

          {/* Tile Theme */}
          <div className="config-section">
            <label className="section-label">Tile Theme</label>
            <div className="swatch-group">
              {Object.entries(themes).map(([key, theme]) => (
                <div
                  key={key}
                  className={`swatch-option ${tileTheme === key ? 'active' : ''}`}
                  onClick={() => setTileTheme(key)}
                >
                  <div className="swatch-container">
                    {theme.swatches.map((color, idx) => (
                      <div
                        key={idx}
                        className="swatch"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <span className="swatch-label">{theme.name}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Start Game Button */}
        <button className="start-btn" onClick={startGame}>
          Start Game
        </button>
      </div>
    </div>
  );
};

export default Home;
