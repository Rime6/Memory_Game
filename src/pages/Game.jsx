import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import useChromaMatch from '../hooks/useChromaMatch';
import { MdClose } from 'react-icons/md';
import './Game.css';

const Game = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state || {};

  // Extract configuration from state
  const difficulty = state.difficulty || 'beginner';
  const flashSpeed = state.flashSpeed || 'medium';
  const tileTheme = state.tileTheme || 'neon';
  const colors = state.colors || ['#FF4136', '#00F5D4', '#FFD700', '#2ECC40', '#AF3DFF', '#FF9F1C'];

  const tileCount = difficulty === 'advanced' ? 6 : 4;

  // Game logic hook
  const {
    sequence,
    playerSequence,
    gameState,
    activeIndex,
    score,
    rounds,
    isClickable,
    statusMessage,
    handleTileClick,
  } = useChromaMatch(
    difficulty,
    flashSpeed,
    () => {
      // onGameOver callback - navigate to results after a delay
      setTimeout(() => {
        navigate('/results', {
          state: {
            score,
            rounds: rounds - 1, // -1 because rounds incremented before game over
            difficulty,
            flashSpeed,
            tileTheme,
            colors,
          },
        });
      }, 1500);
    },
    () => {
      // onScoreUpdate callback - score updated in game
    }
  );

  // Quit game
  const handleQuit = () => {
    navigate('/');
  };

  return (
    <div className="game-container">
      {/* Quit Button */}
      <button className="quit-btn" onClick={handleQuit} title="Quit to Home">
        <MdClose size={24} />
      </button>

      {/* Status Bar */}
      <div className="status-bar">
        <div className="round-display">
          <span className="label">Round</span>
          <span className="value">{rounds}</span>
        </div>
        <div className="score-display">
          <span className="label">Score</span>
          <span className="value">{score}</span>
        </div>
      </div>

      {/* Phase Indicator */}
      <div className="phase-indicator">
        <p>{statusMessage}</p>
      </div>

      {/* Tile Grid */}
      <div className="tile-grid">
        {Array.from({ length: tileCount }, (_, index) => (
          <button
            key={index}
            className={`tile ${activeIndex === index ? 'active' : ''}`}
            style={{
              backgroundColor: colors[index],
              cursor: isClickable ? 'pointer' : 'default',
            }}
            onClick={() => handleTileClick(index)}
            disabled={!isClickable}
            title={`Tile ${index + 1}`}
          />
        ))}
      </div>

      {/* Game State Debug Info (optional) */}
      <div className="game-info">
        <p style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.4)' }}>
          Difficulty: <strong>{difficulty}</strong> | Speed: <strong>{flashSpeed}</strong> | Theme: <strong>{tileTheme}</strong>
        </p>
      </div>
    </div>
  );
};

export default Game;
