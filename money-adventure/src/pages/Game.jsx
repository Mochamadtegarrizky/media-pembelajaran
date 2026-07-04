import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, useDragControls } from 'framer-motion';
import PageHeader from '../components/layout/PageHeader';
import Mascot from '../components/mascot/Mascot';
import ConfettiEffect from '../components/game/ConfettiEffect';
import Button from '../components/ui/Button';
import { useApp } from '../store/AppContext';
import gameData from '../data/gameData.json';

// Shuffle utility
function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

// Pick N random pairs
function pickPairs(n = 5) {
  return shuffle(gameData).slice(0, n);
}

export default function Game() {
  const { addCoins, updateGameScore } = useApp();
  const [pairs, setPairs] = useState(() => pickPairs(6));
  const [terms, setTerms] = useState(() => shuffle(pickPairs(6).map(p => p.term)));
  const [definitions, setDefinitions] = useState(() => []);
  const [matched, setMatched] = useState({}); // termId -> true
  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState(0);
  const [feedback, setFeedback] = useState(null); // 'correct' | 'wrong'
  const [selectedTerm, setSelectedTerm] = useState(null);
  const [shakeId, setShakeId] = useState(null);
  const [confetti, setConfetti] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [mascotMood, setMascotMood] = useState('normal');
  const [wrongDef, setWrongDef] = useState(null);

  // Initialize
  const startGame = useCallback(() => {
    const p = pickPairs(6);
    setPairs(p);
    setTerms(shuffle(p));
    setDefinitions(shuffle(p));
    setMatched({});
    setScore(0);
    setCoins(0);
    setFeedback(null);
    setSelectedTerm(null);
    setGameOver(false);
    setMascotMood('normal');
    setConfetti(false);
    setWrongDef(null);
  }, []);

  useEffect(() => {
    const p = pickPairs(6);
    setPairs(p);
    setTerms(shuffle(p));
    setDefinitions(shuffle(p));
  }, []);

  const handleSelectTerm = (term) => {
    if (matched[term.id]) return;
    setSelectedTerm(term);
    setWrongDef(null);
  };

  const handleSelectDef = (def) => {
    if (!selectedTerm) return;
    if (matched[def.id]) return;

    if (selectedTerm.id === def.id) {
      // Correct!
      const newMatched = { ...matched, [def.id]: true };
      setMatched(newMatched);
      const newScore = score + 10;
      const newCoins = coins + 5;
      setScore(newScore);
      setCoins(newCoins);
      setFeedback('correct');
      setMascotMood('happy');
      addCoins(5);
      setSelectedTerm(null);
      setWrongDef(null);

      // Check game over
      if (Object.keys(newMatched).length === pairs.length) {
        setTimeout(() => {
          setGameOver(true);
          setConfetti(true);
          setMascotMood('jump');
          updateGameScore(newScore);
        }, 600);
      }

      setTimeout(() => {
        setFeedback(null);
        if (!gameOver) setMascotMood('normal');
      }, 1200);
    } else {
      // Wrong!
      setFeedback('wrong');
      setShakeId(def.id);
      setWrongDef(def.id);
      setMascotMood('sad');
      setTimeout(() => {
        setShakeId(null);
        setFeedback(null);
        setMascotMood('normal');
        setWrongDef(null);
      }, 1000);
    }
  };

  const matchedCount = Object.keys(matched).length;
  const totalPairs = pairs.length;

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #FFF7ED 0%, #FFFBEB 50%, #FFFFFF 100%)' }}>
      <PageHeader title="Game Matching" emoji="🎮" subtitle="Cocokkan istilah dengan pengertiannya!" />
      <ConfettiEffect trigger={confetti} duration={4000} />

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Score bar */}
        <div className="glass rounded-2xl p-4 mb-6 flex items-center justify-between shadow-md">
          <div className="flex gap-4">
            <div className="text-center">
              <p className="text-2xl font-black text-indigo-600">{score}</p>
              <p className="text-xs text-gray-500 font-semibold">Skor</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-black text-amber-500">🪙{coins}</p>
              <p className="text-xs text-gray-500 font-semibold">Koin</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-black text-green-600">{matchedCount}/{totalPairs}</p>
              <p className="text-xs text-gray-500 font-semibold">Cocok</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Mascot mood={mascotMood} size={70} />
          </div>
        </div>

        {/* Feedback banner */}
        <AnimatePresence>
          {feedback && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`rounded-2xl p-3 text-center font-bold text-lg mb-4 shadow-md ${
                feedback === 'correct'
                  ? 'bg-green-100 border-2 border-green-400 text-green-700'
                  : 'bg-red-100 border-2 border-red-400 text-red-700'
              }`}
            >
              {feedback === 'correct' ? '✅ Benar! +10 Skor +5 Koin 🎉' : '❌ Salah! Coba lagi!'}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Instructions */}
        {!selectedTerm && matchedCount === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-indigo-50 border border-indigo-200 rounded-2xl p-3 text-center text-sm text-indigo-700 font-semibold mb-4"
          >
            👆 Klik sebuah istilah di kiri, lalu klik definisinya di kanan!
          </motion.div>
        )}
        {selectedTerm && (
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            className="bg-yellow-50 border-2 border-yellow-400 rounded-2xl p-3 text-center text-sm text-yellow-700 font-bold mb-4"
          >
            🎯 Kamu memilih: <span className="text-indigo-700">"{selectedTerm.term}"</span> — Sekarang klik definisinya!
          </motion.div>
        )}

        {/* Game Grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Terms column */}
          <div className="space-y-3">
            <h3 className="text-center font-bold text-gray-700 text-sm mb-2">📌 ISTILAH</h3>
            {terms.map((term) => {
              const isMatched = matched[term.id];
              const isSelected = selectedTerm?.id === term.id;
              return (
                <motion.div
                  key={term.id}
                  whileHover={!isMatched ? { scale: 1.03 } : {}}
                  whileTap={!isMatched ? { scale: 0.97 } : {}}
                  onClick={() => !isMatched && handleSelectTerm(term)}
                  className={`
                    rounded-2xl p-3 text-center font-bold text-sm shadow-md transition-all cursor-pointer border-2
                    ${isMatched
                      ? 'bg-green-100 border-green-400 text-green-700 opacity-60'
                      : isSelected
                      ? 'bg-indigo-500 border-indigo-600 text-white scale-105 shadow-xl shadow-indigo-200'
                      : 'bg-white border-gray-200 text-gray-700 hover:border-indigo-400'
                    }
                  `}
                >
                  <div className="text-2xl mb-1">{term.emoji}</div>
                  <div>{term.term}</div>
                  {isMatched && <div className="text-green-500 text-lg mt-1">✓</div>}
                </motion.div>
              );
            })}
          </div>

          {/* Definitions column */}
          <div className="space-y-3">
            <h3 className="text-center font-bold text-gray-700 text-sm mb-2">📖 DEFINISI</h3>
            {definitions.map((def) => {
              const isMatched = matched[def.id];
              const isWrong = wrongDef === def.id;
              return (
                <motion.div
                  key={def.id}
                  animate={shakeId === def.id ? { x: [-8, 8, -8, 8, 0] } : {}}
                  transition={{ duration: 0.4 }}
                  whileHover={!isMatched ? { scale: 1.03 } : {}}
                  whileTap={!isMatched ? { scale: 0.97 } : {}}
                  onClick={() => !isMatched && handleSelectDef(def)}
                  className={`
                    rounded-2xl p-3 text-center text-xs shadow-md transition-all cursor-pointer border-2 leading-relaxed
                    ${isMatched
                      ? 'bg-green-100 border-green-400 text-green-700 opacity-60'
                      : isWrong
                      ? 'bg-red-100 border-red-400 text-red-700'
                      : 'bg-white border-gray-200 text-gray-700 hover:border-cyan-400 hover:bg-cyan-50'
                    }
                  `}
                >
                  {def.definition}
                  {isMatched && <div className="text-green-500 text-lg mt-1">✓</div>}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Game Over */}
        <AnimatePresence>
          {gameOver && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-6 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-3xl p-8 text-center text-white shadow-2xl"
            >
              <Mascot mood="jump" size={100} className="mx-auto mb-3" />
              <h2 className="text-3xl font-black mb-2">🎉 Luar Biasa!</h2>
              <p className="text-xl font-bold mb-1">Skor Akhir: <span className="text-yellow-300">{score}</span></p>
              <p className="text-lg mb-4">Koin Didapat: <span className="text-yellow-300">🪙 {coins}</span></p>
              <div className="flex gap-3 justify-center">
                <Button variant="accent" onClick={startGame}>🔄 Main Lagi</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reset button */}
        {!gameOver && (
          <div className="text-center mt-6">
            <Button variant="ghost" size="sm" onClick={startGame}>🔄 Reset Game</Button>
          </div>
        )}
      </div>
    </div>
  );
}
