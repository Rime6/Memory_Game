import React, { createContext, useState } from 'react';

export const GameSessionContext = createContext({
  bestScore: 0,
  streak: 0,
  recordResult: () => {},
});

export const GameSessionProvider = ({ children }) => {
  const [bestScore, setBestScore] = useState(0);
  const [streak, setStreak] = useState(0);

  const recordResult = (score) => {
    setBestScore((prevBest) => Math.max(prevBest, score));
    setStreak((prevStreak) => prevStreak + 1);
  };

  return (
    <GameSessionContext.Provider value={{ bestScore, streak, recordResult }}>
      {children}
    </GameSessionContext.Provider>
  );
};
