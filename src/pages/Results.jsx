import React, { useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { GameSessionContext } from '../context/GameSessionContext';
import './Results.css';

const Results = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state || {};

  // Extract results data
  const score = typeof state.score === 'number' ? state.score : 0;
  const difficulty = state.difficulty || 'beginner';
  const flashSpeed = state.flashSpeed || 'medium';
  const tileTheme = state.tileTheme || 'neon';
  const colors = state.colors || ['#FF4136', '#00F5D4', '#FFD700', '#2ECC40'];
  const { bestScore, streak } = useContext(GameSessionContext);

  // Determine performance label
  const getPerformanceLabel = (finalScore) => {
    if (finalScore <= 3) {
      return { text: 'Keep Practicing' };
    } else if (finalScore <= 6) {
      return { text: 'Getting Sharp' };
    } else if (finalScore <= 10) {
      return { text: 'Memory Master' };
    } else {
      return { text: 'ChromaChampion' };
    }
  };

  const performance = getPerformanceLabel(score);

  // Play again with same settings
  const playAgain = () => {
    navigate('/game', {
      state: {
        difficulty,
        flashSpeed,
        tileTheme,
        colors,
      },
    });
  };

  // Go back to home with reset settings
  const changeSettings = () => {
    navigate('/');
  };

  return (
    <div className="results-container">
      <div className="results-card">
        {/* Heading */}
        <h1 className="results-heading">Game Over</h1>

        {/* Performance Label */}
        <div className="performance-section">
          <p className="performance-label">{performance.text}</p>
        </div>

        {/* Result Card */}
        <div className="result-card">
          <div className="result-item">
            <span className="result-label">Score</span>
            <span className="result-value">{score}</span>
          </div>

          <div className="result-item">
            <span className="result-label">Best Score</span>
            <span className="result-value">{bestScore}</span>
          </div>

          <div className="result-item">
            <span className="result-label">Streak</span>
            <span className="result-value">{streak}</span>
          </div>

          <div className="result-item">
            <span className="result-label">Difficulty</span>
            <span className="result-value-text">{difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}</span>
          </div>

          <div className="result-item">
            <span className="result-label">Speed</span>
            <span className="result-value-text">{flashSpeed.charAt(0).toUpperCase() + flashSpeed.slice(1)}</span>
          </div>

          <div className="result-item">
            <span className="result-label">Theme</span>
            <span className="result-value-text">{tileTheme.charAt(0).toUpperCase() + tileTheme.slice(1)}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="button-group">
          <button className="btn btn-primary" onClick={playAgain}>
            Play Again
          </button>
          <button className="btn btn-secondary" onClick={changeSettings}>
            Change Settings
          </button>
        </div>

        {/* Footer */}
        <footer className="results-footer">
          <p>Designed by Rime Nasser Eddine</p>
        </footer>
      </div>
    </div>
  );
};

export default Results;
