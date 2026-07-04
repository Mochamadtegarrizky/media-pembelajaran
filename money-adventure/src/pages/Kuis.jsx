import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/layout/PageHeader';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import Modal from '../components/ui/Modal';
import { useApp } from '../store/AppContext';
import soal from '../data/soalKuis.json';

const TIMER_DURATION = 30; // seconds per question

export default function Kuis() {
  const navigate = useNavigate();
  const { setKuisResult } = useApp();

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState(Array(soal.length).fill(null));
  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [timer, setTimer] = useState(TIMER_DURATION);
  const [timerActive, setTimerActive] = useState(true);
  const [finished, setFinished] = useState(false);

  const q = soal[current];

  // Timer
  useEffect(() => {
    if (!timerActive || showModal || finished) return;
    if (timer <= 0) {
      handleTimeUp();
      return;
    }
    const t = setTimeout(() => setTimer(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timer, timerActive, showModal, finished]);

  const handleTimeUp = () => {
    setTimerActive(false);
    const newAnswers = [...answers];
    newAnswers[current] = -1; // -1 = timeout
    setAnswers(newAnswers);
    setIsCorrect(false);
    setSelected(-1);
    setShowModal(true);
  };

  const handleSelect = (idx) => {
    if (selected !== null) return;
    setTimerActive(false);
    const newAnswers = [...answers];
    newAnswers[current] = idx;
    setAnswers(newAnswers);
    setSelected(idx);
    setIsCorrect(idx === q.jawaban);
    setShowModal(true);
  };

  const handleNext = useCallback(() => {
    setShowModal(false);
    setSelected(null);
    setTimerActive(false);

    if (current + 1 >= soal.length) {
      // Calculate score
      const correct = answers.filter((a, i) => a === soal[i].jawaban).length;
      const score = Math.round((correct / soal.length) * 100);
      setKuisResult(answers, score);
      setFinished(true);
      setTimeout(() => navigate('/hasil'), 300);
    } else {
      setCurrent(c => c + 1);
      setTimer(TIMER_DURATION);
      setTimeout(() => setTimerActive(true), 300);
    }
  }, [current, answers, navigate, setKuisResult]);

  // Auto advance after modal
  useEffect(() => {
    if (showModal) {
      const t = setTimeout(() => handleNext(), 3000);
      return () => clearTimeout(t);
    }
  }, [showModal]);

  const timerPct = (timer / TIMER_DURATION) * 100;
  const timerColor = timer > 15 ? 'success' : timer > 7 ? 'accent' : 'danger';

  const optionLetters = ['A', 'B', 'C', 'D'];

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 30%, #FFFFFF 100%)' }}>
      <PageHeader title="Kuis" emoji="📝" subtitle="Pilihan Ganda — 15 Soal" />

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Header stats */}
        <div className="glass rounded-2xl p-4 mb-4 shadow-md">
          <div className="flex justify-between items-center mb-2">
            <span className="font-bold text-gray-700 text-sm">
              📝 Soal {current + 1} dari {soal.length}
            </span>
            <motion.div
              animate={{ scale: timer <= 5 ? [1, 1.2, 1] : 1 }}
              transition={{ repeat: Infinity, duration: 0.5 }}
              className={`font-black text-lg px-3 py-1 rounded-xl ${
                timer > 15 ? 'text-green-600 bg-green-100' :
                timer > 7 ? 'text-amber-600 bg-amber-100' :
                'text-red-600 bg-red-100'
              }`}
            >
              ⏱️ {timer}s
            </motion.div>
          </div>
          <ProgressBar value={current + (selected !== null ? 1 : 0)} max={soal.length} color="success" />
          <div className="mt-2">
            <ProgressBar value={timer} max={TIMER_DURATION} color={timerColor} />
            <p className="text-xs text-gray-400 text-right mt-0.5">Waktu tersisa</p>
          </div>
        </div>

        {/* Question card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ type: 'spring', stiffness: 250, damping: 25 }}
            className="bg-white rounded-3xl p-6 shadow-xl mb-4"
          >
            <div className="flex items-start gap-3 mb-6">
              <div className="bg-green-500 text-white font-black rounded-xl px-3 py-1.5 text-sm flex-shrink-0">
                Q{current + 1}
              </div>
              <p className="text-gray-800 font-semibold text-base leading-relaxed">{q.pertanyaan}</p>
            </div>

            <div className="space-y-3">
              {q.opsi.map((opsi, idx) => {
                let style = 'bg-gray-50 border-gray-200 text-gray-700 hover:border-green-400 hover:bg-green-50';
                if (selected !== null) {
                  if (idx === q.jawaban) {
                    style = 'bg-green-100 border-green-500 text-green-800';
                  } else if (idx === selected && idx !== q.jawaban) {
                    style = 'bg-red-100 border-red-500 text-red-800';
                  } else {
                    style = 'bg-gray-50 border-gray-200 text-gray-400 opacity-60';
                  }
                }

                return (
                  <motion.button
                    key={idx}
                    whileHover={selected === null ? { scale: 1.02, x: 4 } : {}}
                    whileTap={selected === null ? { scale: 0.98 } : {}}
                    onClick={() => handleSelect(idx)}
                    disabled={selected !== null}
                    className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-2xl border-2 font-medium text-sm transition-all ${style} cursor-pointer`}
                  >
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 ${
                      selected !== null && idx === q.jawaban ? 'bg-green-500 text-white' :
                      selected !== null && idx === selected && idx !== q.jawaban ? 'bg-red-500 text-white' :
                      'bg-gray-200 text-gray-600'
                    }`}>
                      {optionLetters[idx]}
                    </span>
                    {opsi}
                    {selected !== null && idx === q.jawaban && <span className="ml-auto text-green-500 text-lg">✅</span>}
                    {selected !== null && idx === selected && idx !== q.jawaban && <span className="ml-auto text-red-500 text-lg">❌</span>}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Manual next button */}
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <p className="text-xs text-gray-400 mb-2">Auto-lanjut dalam 3 detik...</p>
            <Button variant="primary" onClick={handleNext}>
              {current + 1 === soal.length ? '🏆 Lihat Hasil' : 'Soal Berikutnya →'}
            </Button>
          </motion.div>
        )}
      </div>

      {/* Feedback Modal */}
      <Modal isOpen={showModal} onClose={() => {}}>
        <div className={`p-6 text-center rounded-3xl ${isCorrect ? 'bg-gradient-to-b from-green-50 to-white' : 'bg-gradient-to-b from-red-50 to-white'}`}>
          <motion.div
            animate={{ scale: [0.5, 1.2, 1] }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="text-6xl mb-3"
          >
            {isCorrect ? '✅' : '❌'}
          </motion.div>
          <h3 className={`text-2xl font-black mb-2 ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
            {isCorrect ? 'Benar! 🎉' : 'Salah!'}
          </h3>
          {!isCorrect && (
            <p className="text-sm text-gray-600 mb-2">
              Jawaban benar: <strong className="text-green-700">{q.opsi[q.jawaban]}</strong>
            </p>
          )}
          <div className={`rounded-2xl p-3 text-xs text-left leading-relaxed mt-2 ${isCorrect ? 'bg-green-50 border border-green-200 text-green-800' : 'bg-blue-50 border border-blue-200 text-blue-800'}`}>
            <strong>📚 Pembahasan:</strong> {q.pembahasan}
          </div>
          {isCorrect && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-amber-600 font-bold mt-3 text-sm"
            >
              🪙 +{Math.round(100 / soal.length)} Koin ditambahkan!
            </motion.p>
          )}
        </div>
      </Modal>
    </div>
  );
}
