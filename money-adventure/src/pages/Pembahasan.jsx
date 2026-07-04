import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/layout/PageHeader';
import Button from '../components/ui/Button';
import { useApp } from '../store/AppContext';
import soal from '../data/soalKuis.json';

function AccordionItem({ q, idx, userAnswer }) {
  const [open, setOpen] = useState(false);
  const isCorrect = userAnswer === q.jawaban;
  const notAnswered = userAnswer === null || userAnswer === undefined;
  const optionLetters = ['A', 'B', 'C', 'D'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.04 }}
      className={`border-2 rounded-2xl overflow-hidden shadow-md ${
        notAnswered ? 'border-gray-200' :
        isCorrect ? 'border-green-300' : 'border-red-300'
      }`}
    >
      <button
        onClick={() => setOpen(o => !o)}
        className={`w-full flex items-center gap-3 px-4 py-4 text-left font-semibold transition-colors ${
          notAnswered ? 'bg-gray-50 hover:bg-gray-100' :
          isCorrect ? 'bg-green-50 hover:bg-green-100' : 'bg-red-50 hover:bg-red-100'
        }`}
      >
        <div className={`w-8 h-8 rounded-full font-black text-sm flex items-center justify-center flex-shrink-0 ${
          notAnswered ? 'bg-gray-300 text-gray-700' :
          isCorrect ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
        }`}>
          {notAnswered ? idx + 1 : isCorrect ? '✓' : '✗'}
        </div>
        <p className="flex-1 text-sm text-gray-800 leading-snug">{q.pertanyaan}</p>
        <div className="flex items-center gap-2 flex-shrink-0">
          {!notAnswered && (
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${isCorrect ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
              {isCorrect ? 'Benar' : 'Salah'}
            </span>
          )}
          {open ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-2 bg-white space-y-3">
              {/* Options */}
              <div className="space-y-2">
                {q.opsi.map((opsi, i) => {
                  const isUserAnswer = userAnswer === i;
                  const isJawaban = i === q.jawaban;
                  return (
                    <div
                      key={i}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm ${
                        isJawaban ? 'bg-green-100 border border-green-300 text-green-800' :
                        isUserAnswer && !isJawaban ? 'bg-red-100 border border-red-300 text-red-800' :
                        'bg-gray-50 border border-gray-200 text-gray-600'
                      }`}
                    >
                      <span className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center flex-shrink-0 ${
                        isJawaban ? 'bg-green-500 text-white' :
                        isUserAnswer && !isJawaban ? 'bg-red-500 text-white' :
                        'bg-gray-300 text-gray-600'
                      }`}>
                        {optionLetters[i]}
                      </span>
                      <span>{opsi}</span>
                      {isJawaban && <span className="ml-auto text-green-500">✅ Jawaban Benar</span>}
                      {isUserAnswer && !isJawaban && <span className="ml-auto text-red-500">❌ Jawabanmu</span>}
                    </div>
                  );
                })}
              </div>

              {/* User answer summary */}
              {!notAnswered && (
                <div className={`rounded-xl p-3 text-xs ${isCorrect ? 'bg-green-50 border border-green-200' : 'bg-orange-50 border border-orange-200'}`}>
                  <p className="font-semibold text-gray-700 mb-0.5">
                    {isCorrect ? '✅ Jawabanmu sudah benar!' : `❌ Jawabanmu: "${q.opsi[userAnswer]}" — Jawaban benar: "${q.opsi[q.jawaban]}"`}
                  </p>
                </div>
              )}

              {/* Explanation */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
                <p className="text-xs font-bold text-blue-700 mb-1">📚 Pembahasan:</p>
                <p className="text-xs text-blue-800 leading-relaxed">{q.pembahasan}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Pembahasan() {
  const navigate = useNavigate();
  const { kuisAnswers, kuisCompleted } = useApp();
  const [expandAll, setExpandAll] = useState(false);

  const correct = kuisCompleted
    ? kuisAnswers.filter((a, i) => a === soal[i].jawaban).length
    : 0;

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #FDF4FF 0%, #FAE8FF 30%, #FFFFFF 100%)' }}>
      <PageHeader title="Pembahasan" emoji="💡" subtitle="Review semua jawaban kuis" />

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Summary card */}
        <div className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl p-5 mb-6 text-white shadow-xl text-center">
          <h2 className="font-black text-xl mb-3">📊 Ringkasan Kuis</h2>
          {kuisCompleted ? (
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white/20 rounded-xl p-2">
                <p className="text-2xl font-black">✅ {correct}</p>
                <p className="text-xs">Benar</p>
              </div>
              <div className="bg-white/20 rounded-xl p-2">
                <p className="text-2xl font-black">❌ {soal.length - correct}</p>
                <p className="text-xs">Salah</p>
              </div>
              <div className="bg-white/20 rounded-xl p-2">
                <p className="text-2xl font-black">{Math.round((correct / soal.length) * 100)}%</p>
                <p className="text-xs">Skor</p>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-white/80 mb-3">Kamu belum mengerjakan kuis!</p>
              <Button variant="accent" size="sm" onClick={() => navigate('/kuis')}>
                Mulai Kuis 📝
              </Button>
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="flex gap-3 mb-4 text-xs font-semibold flex-wrap">
          <div className="flex items-center gap-1 text-green-700"><span className="w-3 h-3 rounded-full bg-green-500 inline-block"></span> Benar</div>
          <div className="flex items-center gap-1 text-red-700"><span className="w-3 h-3 rounded-full bg-red-500 inline-block"></span> Salah</div>
          <div className="flex items-center gap-1 text-gray-500"><span className="w-3 h-3 rounded-full bg-gray-400 inline-block"></span> Belum dijawab</div>
        </div>

        {/* Accordion list */}
        <div className="space-y-3">
          {soal.map((q, i) => (
            <AccordionItem
              key={q.id}
              q={q}
              idx={i}
              userAnswer={kuisCompleted ? kuisAnswers[i] : null}
            />
          ))}
        </div>

        <div className="flex gap-3 justify-center mt-8 flex-wrap">
          <Button variant="primary" onClick={() => navigate('/kuis')}>🔄 Coba Kuis Lagi</Button>
          <Button variant="ghost" onClick={() => navigate('/home')}>🏠 Kembali Home</Button>
        </div>
      </div>
    </div>
  );
}
