import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * Custom hook that manages ChromaMatch game logic
 * 
 * @param {string} difficulty - 'beginner' or 'advanced'
 * @param {string} flashSpeed - 'slow', 'medium', or 'fast'
 * @param {Function} onGameOver - callback when game ends
 * @param {Function} onScoreUpdate - callback when score updates
 * 
 * @returns {Object} Game state and controls
 */
export const useChromaMatch = (difficulty, flashSpeed, onGameOver, onScoreUpdate) => {
  // State
  const [sequence, setSequence] = useState([]);
  const [playerSequence, setPlayerSequence] = useState([]);
  const [gameState, setGameState] = useState('ready'); // 'ready' | 'playing-sequence' | 'waiting-input' | 'game-over'
  const [activeIndex, setActiveIndex] = useState(null);
  const [score, setScore] = useState(0);
  const [rounds, setRounds] = useState(0);
  const [isClickable, setIsClickable] = useState(false);

  // Refs
  const gameStateRef = useRef('ready');
  const sequenceRef = useRef([]);
  const playerSequenceRef = useRef([]);

  // Flash duration based on speed
  const getFlashDuration = useCallback(() => {
    switch (flashSpeed) {
      case 'slow': return 600;
      case 'medium': return 400;
      case 'fast': return 250;
      default: return 400;
    }
  }, [flashSpeed]);

  // Gap between tile flashes
  const getGapDuration = useCallback(() => {
    switch (flashSpeed) {
      case 'slow': return 400;
      case 'medium': return 300;
      case 'fast': return 200;
      default: return 300;
    }
  }, [flashSpeed]);

  const getTileCount = useCallback(() => {
    return difficulty === 'advanced' ? 6 : 4;
  }, [difficulty]);

  // Play the computer's sequence
  const playSequence = useCallback(
    async (seq) => {
      gameStateRef.current = 'playing-sequence';
      setGameState('playing-sequence');
      setIsClickable(false);
      setActiveIndex(null);

      const flashDuration = getFlashDuration();
      const gapDuration = getGapDuration();

      for (let i = 0; i < seq.length; i++) {
        await new Promise((resolve) => setTimeout(resolve, gapDuration));

        const tileIndex = seq[i];
        setActiveIndex(tileIndex);

        await new Promise((resolve) => setTimeout(resolve, flashDuration));
        setActiveIndex(null);
      }

      // After sequence plays, wait a bit then enable player input
      await new Promise((resolve) => setTimeout(resolve, 500));
      gameStateRef.current = 'waiting-input';
      setGameState('waiting-input');
      setIsClickable(true);
      setPlayerSequence([]);
      playerSequenceRef.current = [];
    },
    [getFlashDuration, getGapDuration]
  );

  // Initialize game - called once on mount
  const startGame = useCallback(async () => {
    gameStateRef.current = 'playing-sequence';
    setGameState('playing-sequence');
    setIsClickable(false);

    const tileCount = getTileCount();
    const newSequence = [Math.floor(Math.random() * tileCount)];
    sequenceRef.current = newSequence;
    setSequence(newSequence);
    setPlayerSequence([]);
    playerSequenceRef.current = [];
    setRounds(1);

    // Play the initial sequence
    await playSequence(newSequence);
  }, [getTileCount, playSequence]);

  // Handle tile click
  const handleTileClick = useCallback(
    (tileIndex) => {
      if (!isClickable || gameStateRef.current !== 'waiting-input') {
        return;
      }

      const newPlayerSequence = [...playerSequenceRef.current, tileIndex];
      playerSequenceRef.current = newPlayerSequence;
      setPlayerSequence(newPlayerSequence);

      // Flash the tile immediately
      setActiveIndex(tileIndex);
      const flashDuration = getFlashDuration();

      setTimeout(() => {
        setActiveIndex(null);
      }, flashDuration);

      // Check if the click was correct
      const expectedTile = sequenceRef.current[newPlayerSequence.length - 1];

      if (tileIndex !== expectedTile) {
        // Wrong tile - game over
        gameStateRef.current = 'game-over';
        setGameState('game-over');
        setIsClickable(false);
        if (onGameOver) {
          onGameOver();
        }
        return;
      }

      // Correct tile
      // Check if player has completed the sequence
      if (newPlayerSequence.length === sequenceRef.current.length) {
        // Round complete!
        setIsClickable(false);
        gameStateRef.current = 'ready';

        const newScore = score + 1;
        setScore(newScore);
        if (onScoreUpdate) {
          onScoreUpdate(newScore);
        }

        // Pause before next round
        setTimeout(async () => {
          const tileCount = getTileCount();
          const newSequence = [
            ...sequenceRef.current,
            Math.floor(Math.random() * tileCount),
          ];
          sequenceRef.current = newSequence;
          setSequence(newSequence);
          setRounds((r) => r + 1);
          setPlayerSequence([]);
          playerSequenceRef.current = [];

          // Play the new, longer sequence
          await playSequence(newSequence);
        }, 1000);
      }
    },
    [isClickable, score, getFlashDuration, playSequence, onGameOver, onScoreUpdate]
  );

  // Initialize on mount
  useEffect(() => {
    startGame();
  }, [startGame]);

  // Determine status message
  let statusMessage = 'Watch carefully...';
  if (gameState === 'waiting-input') {
    statusMessage = 'Your turn!';
  } else if (gameState === 'game-over') {
    statusMessage = 'Wrong tile! Game over.';
  } else if (gameState === 'ready') {
    statusMessage = 'Correct! Get ready...';
  }

  return {
    sequence: sequenceRef.current,
    playerSequence: playerSequenceRef.current,
    gameState,
    activeIndex,
    score,
    rounds,
    isClickable,
    statusMessage,
    handleTileClick,
  };
};

export default useChromaMatch;
