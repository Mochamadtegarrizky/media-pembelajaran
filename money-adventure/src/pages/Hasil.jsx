import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/layout/PageHeader';
import Button from '../components/ui/Button';
import Mascot from '../components/mascot/Mascot';
import ConfettiEffect from '../components/game/ConfettiEffect';
import { useApp } from '../store/AppContext';
import soal from '../data/soalKuis.json';

function StarBadge({ stars }) {
  const labels = {
    5: { label: 'Luar Biasa! 🏆', color: 'from-yellow-400 to-amber-500', emoji: '🌟' },
    4: { label: 'Sangat Baik! 🥇', color: 'from-indigo-400 to-indigo-600', emoji: '⭐' },
    3: { label: 'Baik! 🥈', color: 'from-cyan-400 to-cyan-600', emoji: '👍' },
    2: { label: 'Cukup! 🥉', color: 'from-green-400 to-green-600', emoji: '📈' },
    1: { label: 'Perlu Belajar Lagi 💪', color: 'from-gray-400 to-gray-600', emoji: '📚' },
  };
  const info = labels[stars] || labels[1];

  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 300, delay: 0.5 }}
      className={`bg-gradient-to-r ${info.color} text-white rounded-2xl px-6 py-3 text-center shadow-xl`}
    >
      <p className="text-3xl mb-1">{info.emoji}</p>
      <p className="font-black text-xl">{info.label}</p>
      <div className="flex justify-center gap-1 mt-2">
        {[1, 2, 3, 4, 5].map(i => (
          <motion.span
            key={i}
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.6 + i * 0.1, type: 'spring', stiffness: 400 }}
            className={`text-2xl ${i <= stars ? 'star-filled' : 'star-empty'}`}
          >
            {i <= stars ? '⭐' : '☆'}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Hasil() {
  const navigate = useNavigate();
  const { kuisScore, kuisAnswers, kuisCompleted, stars } = useApp();
  const [confetti, setConfetti] = useState(false);

  useEffect(() => {
    if (kuisCompleted) {
      const t = setTimeout(() => setConfetti(true), 500);
      return () => clearTimeout(t);
    }
  }, [kuisCompleted]);

  if (!kuisCompleted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8">
        <p className="text-2xl font-bold text-gray-600 mb-4">Kamu belum mengerjakan kuis!</p>
        <Button onClick={() => navigate('/kuis')}>Mulai Kuis 📝</Button>
      </div>
    );
  }

  const correct = kuisAnswers.filter((a, i) => a === soal[i].jawaban).length;
  const wrong = soal.length - correct;
  const pct = Math.round((correct / soal.length) * 100);
  const badgeStars = pct >= 90 ? 5 : pct >= 75 ? 4 : pct >= 60 ? 3 : pct >= 40 ? 2 : 1;

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #EEF2FF 0%, #DBEAFE 40%, #FFFFFF 100%)' }}>
      <PageHeader title="Hasil Kuis" emoji="🏆" subtitle="Lihat pencapaianmu!" showStats={false} />
      <ConfettiEffect trigger={confetti} duration={5000} />

      <div className="max-w-xl mx-auto px-4 py-8 text-center space-y-6">
        {/* Mascot */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex justify-center"
        >
          <Mascot mood={pct >= 60 ? 'jump' : 'normal'} size={130} />
        </motion.div>

        {/* Score circle */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
          className="relative inline-block"
        >
          <svg viewBox="0 0 160 160" width="160" height="160" className="mx-auto">
            <circle cx="80" cy="80" r="70" fill="none" stroke="#E0E7FF" strokeWidth="14" />
            <motion.circle
              cx="80" cy="80" r="70"
              fill="none"
              stroke="url(#scoreGrad)"
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 70}`}
              initial={{ strokeDashoffset: 2 * Math.PI * 70 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 70 * (1 - pct / 100) }}
              transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
              transform="rotate(-90 80 80)"
            />
            <defs>
              <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#4F46E5" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
            </defs>
            <text x="80" y="75" textAnchor="middle" fill="#4F46E5" fontSize="28" fontWeight="900">{pct}%</text>
            <text x="80" y="98" textAnchor="middle" fill="#6B7280" fontSize="11">Skor Kamu</text>
          </svg>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Benar', value: correct, icon: '✅', color: 'bg-green-100 text-green-700 border-green-200' },
            { label: 'Salah', value: wrong, icon: '❌', color: 'bg-red-100 text-red-700 border-red-200' },
            { label: 'Total', value: soal.length, icon: '📝', color: 'bg-indigo-100 text-indigo-700 border-indigo-200' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className={`border-2 rounded-2xl p-3 ${s.color}`}
            >
              <div className="text-3xl">{s.icon}</div>
              <div className="text-2xl font-black">{s.value}</div>
              <div className="text-xs font-semibold">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Badge */}
        <StarBadge stars={badgeStars} />

        {/* Motivation message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="glass rounded-2xl p-4 text-sm text-gray-700"
        >
          {pct >= 90
            ? '🌟 Wow! Kamu sangat hebat! Kamu sudah menguasai materi tentang uang dengan sangat baik!'
            : pct >= 75
            ? '👏 Bagus sekali! Kamu sudah memahami sebagian besar materi. Tetap semangat belajar!'
            : pct >= 60
            ? '😊 Bagus! Kamu sudah cukup memahami materi. Pelajari lagi bab yang belum kamu kuasai!'
            : '💪 Jangan menyerah! Pelajari kembali materinya dan coba kuis lagi. Kamu pasti bisa!'}
        </motion.div>

        {/* Action buttons */}
        <div className="flex gap-3 justify-center flex-wrap">
          <Button variant="accent" onClick={() => navigate('/kuis')}>🔄 Main Lagi</Button>
          <Button variant="ghost" onClick={() => navigate('/pembahasan')}>💡 Lihat Pembahasan</Button>
          <Button variant="primary" onClick={() => navigate('/home')}>🏠 Kembali Home</Button>
        </div>
      </div>
    </div>
  );
}
