import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext(null);

const STORAGE_KEY = 'moneyAdventure_v1';

const getDefaultState = () => ({
  coins: 0,
  stars: 0,
  badges: [],
  materiProgress: { 1: false, 2: false, 3: false, 4: false, 5: false },
  kuisScore: 0,
  kuisAnswers: [],
  kuisCompleted: false,
  gameScore: 0,
  gameHighScore: 0,
  totalCoins: 0,
});

export function AppProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...getDefaultState(), ...JSON.parse(saved) } : getDefaultState();
    } catch {
      return getDefaultState();
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('LocalStorage not available:', e);
    }
  }, [state]);

  const addCoins = (amount) => {
    setState(prev => ({
      ...prev,
      coins: prev.coins + amount,
      totalCoins: prev.totalCoins + amount,
    }));
  };

  const addStars = (amount) => {
    setState(prev => ({
      ...prev,
      stars: Math.min(5, prev.stars + amount),
    }));
  };

  const markMateriRead = (babId) => {
    setState(prev => ({
      ...prev,
      materiProgress: { ...prev.materiProgress, [babId]: true },
    }));
  };

  const setKuisResult = (answers, score) => {
    const starsEarned = score >= 90 ? 5 : score >= 75 ? 4 : score >= 60 ? 3 : score >= 40 ? 2 : 1;
    const coinsEarned = Math.floor(score);
    setState(prev => ({
      ...prev,
      kuisScore: score,
      kuisAnswers: answers,
      kuisCompleted: true,
      coins: prev.coins + coinsEarned,
      totalCoins: prev.totalCoins + coinsEarned,
      stars: Math.max(prev.stars, starsEarned),
    }));
  };

  const updateGameScore = (score) => {
    setState(prev => ({
      ...prev,
      gameScore: score,
      gameHighScore: Math.max(prev.gameHighScore, score),
    }));
  };

  const addBadge = (badge) => {
    setState(prev => {
      if (prev.badges.includes(badge)) return prev;
      return { ...prev, badges: [...prev.badges, badge] };
    });
  };

  const resetAll = () => {
    setState(getDefaultState());
    localStorage.removeItem(STORAGE_KEY);
  };

  const materiReadCount = Object.values(state.materiProgress).filter(Boolean).length;
  const totalMateri = 5;

  return (
    <AppContext.Provider value={{
      ...state,
      addCoins,
      addStars,
      markMateriRead,
      setKuisResult,
      updateGameScore,
      addBadge,
      resetAll,
      materiReadCount,
      totalMateri,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
