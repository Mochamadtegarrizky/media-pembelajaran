import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import { useApp } from '../store/AppContext';
import materi from '../data/materi.json';

// ====== Chapter content renderers ======
function Bab1({ data }) {
  return (
    <div className="space-y-4">
      {data.sections.map((sec, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          className="bg-white/80 border border-indigo-100 rounded-2xl p-4 shadow-md"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">{sec.icon}</span>
            <h3 className="font-bold text-gray-800 text-lg">{sec.title}</h3>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed mb-3">{sec.content}</p>
          {sec.highlight && (
            <div className="bg-indigo-100 border border-indigo-200 rounded-xl px-4 py-2 text-indigo-800 font-bold text-center text-sm">
              💡 {sec.highlight}
            </div>
          )}
          {sec.list && (
            <ul className="space-y-1 mt-2">
              {sec.list.map((li, j) => (
                <li key={j} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="mt-0.5">{i === 2 ? '✅' : '❌'}</span>
                  <span>{li}</span>
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      ))}
    </div>
  );
}

function Bab2({ data }) {
  return (
    <div className="space-y-4">
      {data.sections.map((sec, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="bg-white/80 border border-cyan-100 rounded-2xl p-4 shadow-md"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">{sec.icon}</span>
            <h3 className="font-bold text-gray-800 text-lg">{sec.title}</h3>
          </div>
          <p className="text-gray-600 text-sm mb-3">{sec.content}</p>
          {sec.subsections && sec.subsections.map((sub, j) => (
            <div key={j} className="bg-cyan-50 border border-cyan-200 rounded-xl p-3 mb-2">
              <div className="flex items-center gap-2 mb-1">
                <span>{sub.icon}</span>
                <h4 className="font-bold text-cyan-800 text-sm">{sub.title}</h4>
              </div>
              <p className="text-gray-600 text-xs mb-2">{sub.content}</p>
              <div className="bg-cyan-100 rounded-lg px-3 py-1 text-xs font-semibold text-cyan-700">
                📌 {sub.example}
              </div>
            </div>
          ))}
          {sec.list_items && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
              {sec.list_items.map((li, j) => (
                <div key={j} className="bg-blue-50 border border-blue-200 rounded-xl p-3 flex items-start gap-2">
                  <span className="text-xl">{li.icon}</span>
                  <div>
                    <p className="font-bold text-blue-800 text-xs">{li.title}</p>
                    <p className="text-gray-600 text-xs mt-0.5">{li.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}

function Bab3({ data }) {
  return (
    <div className="space-y-4">
      {data.sections.map((sec, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="bg-white/80 border border-yellow-100 rounded-2xl p-4 shadow-md"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">{sec.icon}</span>
            <h3 className="font-bold text-gray-800 text-lg">{sec.title}</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {sec.items && sec.items.map((it, j) => (
              <div key={j} className={`rounded-xl p-3 border ${it.color || 'bg-amber-50 border-amber-200'}`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-2xl">{it.icon}</span>
                  <p className="font-bold text-gray-800 text-sm">{it.name}</p>
                </div>
                <p className="text-gray-600 text-xs">{it.desc}</p>
                {it.examples && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {it.examples.map(ex => (
                      <span key={ex} className="bg-amber-200 text-amber-800 text-xs px-2 py-0.5 rounded-full font-semibold">{ex}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function Bab4({ data }) {
  const { headers, rows } = data.tableData;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-center">
        <span className="text-4xl">⚖️</span>
        <p className="font-bold text-green-800 mt-2">Perbandingan Uang Kartal vs Uang Giral</p>
        <p className="text-sm text-gray-600 mt-1">Temukan perbedaan antara kedua jenis uang ini!</p>
      </div>
      <div className="overflow-x-auto rounded-2xl shadow-lg">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">
              {headers.map(h => (
                <th key={h} className="px-4 py-3 text-left font-bold text-sm">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <motion.tr
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                className={`${i % 2 === 0 ? 'bg-white' : 'bg-green-50'} border-b border-green-100`}
              >
                <td className="px-4 py-3 font-bold text-gray-700 text-sm">{row[0]}</td>
                <td className="px-4 py-3 text-sm text-blue-700">{row[1]}</td>
                <td className="px-4 py-3 text-sm text-purple-700">{row[2]}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid grid-cols-2 gap-4 mt-2">
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 text-center shadow-md">
          <div className="text-4xl mb-2">🏦</div>
          <p className="font-black text-blue-700 text-lg">Uang Kartal</p>
          <p className="text-xs text-gray-600 mt-1">Diterbitkan Bank Indonesia</p>
          <p className="text-xs text-gray-500 mt-1">Uang kertas & koin yang kita gunakan sehari-hari</p>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-2xl p-4 text-center shadow-md">
          <div className="text-4xl mb-2">💳</div>
          <p className="font-black text-purple-700 text-lg">Uang Giral</p>
          <p className="text-xs text-gray-600 mt-1">Diterbitkan Bank Umum</p>
          <p className="text-xs text-gray-500 mt-1">Cek, bilyet giro, & transfer bank</p>
        </div>
      </div>
    </motion.div>
  );
}

function Bab5({ data }) {
  return (
    <div className="space-y-3">
      <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-center mb-4">
        <span className="text-4xl">📋</span>
        <p className="font-bold text-red-700 mt-2">7 Syarat Uang yang Baik</p>
        <p className="text-xs text-gray-600 mt-1">Semua syarat ini harus dipenuhi agar uang dapat berfungsi dengan baik</p>
      </div>
      {data.requirements.map((req, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08 }}
          className="bg-white/80 border border-red-100 rounded-2xl p-4 shadow-md"
        >
          <div className="flex items-start gap-3">
            <div className="bg-red-100 rounded-2xl p-3 text-2xl flex-shrink-0">{req.emoji}</div>
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">#{i + 1}</span>
                <h3 className="font-black text-gray-800">{req.term}</h3>
                <span className="text-red-600 font-bold text-sm">({req.meaning})</span>
              </div>
              <p className="text-gray-600 text-sm mt-1 leading-relaxed">{req.desc}</p>
              <div className="bg-red-50 border border-red-200 rounded-xl px-3 py-1.5 mt-2 text-xs font-semibold text-red-700">
                📌 {req.example}
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

const CHAPTER_COMPONENTS = [Bab1, Bab2, Bab3, Bab4, Bab5];

export default function Materi() {
  const [currentBab, setCurrentBab] = useState(0);
  const { materiProgress, markMateriRead, addCoins } = useApp();

  const bab = materi[currentBab];
  const ChapterComp = CHAPTER_COMPONENTS[currentBab];
  const isRead = materiProgress[bab.id];
  const readCount = Object.values(materiProgress).filter(Boolean).length;

  const handleMarkRead = () => {
    if (!isRead) {
      markMateriRead(bab.id);
      addCoins(10);
    }
  };

  const goNext = () => {
    handleMarkRead();
    if (currentBab < materi.length - 1) setCurrentBab(c => c + 1);
  };

  const goPrev = () => {
    if (currentBab > 0) setCurrentBab(c => c - 1);
  };

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 50%, #FFFFFF 100%)' }}>
      <PageHeader title="Materi" emoji="📚" subtitle="Belajar Mengenal Uang" />

      <div className="max-w-3xl mx-auto px-4 py-6">
        {/* Progress */}
        <div className="glass rounded-2xl p-4 mb-4 shadow-md">
          <ProgressBar value={readCount} max={5} label="Progress Belajar" color="primary" />
          <p className="text-xs text-center text-gray-500 mt-2">{readCount} dari 5 bab telah dibaca</p>
        </div>

        {/* Chapter tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 snap-x">
          {materi.map((m, i) => (
            <motion.button
              key={m.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentBab(i)}
              className={`snap-start flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all ${
                i === currentBab
                  ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-200'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-indigo-300'
              }`}
            >
              <span>{m.emoji}</span>
              <span className="hidden sm:inline">Bab {m.id}</span>
              {materiProgress[m.id] && <CheckCircle size={14} className={i === currentBab ? 'text-white' : 'text-green-500'} />}
            </motion.button>
          ))}
        </div>

        {/* Chapter header */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentBab}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ type: 'spring', stiffness: 250, damping: 25 }}
          >
            {/* Title card */}
            <div className={`bg-gradient-to-r ${bab.bgGradient} rounded-2xl p-5 mb-4 text-white shadow-xl`}>
              <div className="flex items-center gap-3">
                <div className="text-5xl">{bab.emoji}</div>
                <div>
                  <p className="text-white/80 text-sm font-semibold">Bab {bab.id}</p>
                  <h2 className="text-2xl font-black">{bab.title}</h2>
                  <p className="text-white/90 text-sm">{bab.subtitle}</p>
                </div>
                {isRead && (
                  <div className="ml-auto bg-white/20 rounded-xl px-3 py-2 text-center">
                    <CheckCircle className="text-white mx-auto" size={20} />
                    <p className="text-xs text-white/90 mt-0.5">Selesai</p>
                  </div>
                )}
              </div>
            </div>

            {/* Content */}
            <ChapterComp data={bab} />

            {/* Mark read + coin reward */}
            {!isRead && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4 bg-yellow-50 border border-yellow-200 rounded-2xl p-4 text-center"
              >
                <p className="text-sm text-yellow-700 font-semibold mb-2">
                  🪙 Tandai bab ini selesai dan dapatkan <strong>+10 koin!</strong>
                </p>
                <Button variant="accent" size="sm" onClick={handleMarkRead}>
                  ✅ Tandai Selesai
                </Button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-6 gap-4">
          <Button
            variant="ghost"
            onClick={goPrev}
            disabled={currentBab === 0}
            icon={<ChevronLeft size={18} />}
          >
            Previous
          </Button>
          <span className="text-gray-500 font-semibold text-sm">
            {currentBab + 1} / {materi.length}
          </span>
          <Button
            variant="primary"
            onClick={goNext}
            disabled={currentBab === materi.length - 1}
          >
            Next <ChevronRight size={18} />
          </Button>
        </div>
      </div>
    </div>
  );
}
