import React, { useState } from 'react';
import { motion } from 'framer-motion';
import PageHeader from '../components/layout/PageHeader';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { useApp } from '../store/AppContext';
import { BookOpen, Target, Award, HelpCircle, Users, RotateCcw } from 'lucide-react';

const sections = [
  {
    icon: <BookOpen className="text-indigo-600" size={28} />,
    emoji: '📖',
    title: 'Tentang Media Pembelajaran',
    bg: 'from-indigo-50 to-blue-50',
    border: 'border-indigo-200',
    content: `Money Adventure adalah media pembelajaran interaktif berbasis game yang dirancang khusus untuk siswa Sekolah Dasar. Aplikasi ini menggabungkan teknologi modern dengan konten pembelajaran yang menyenangkan untuk membantu siswa memahami konsep uang dengan cara yang mudah dan menarik.`,
  },
  {
    icon: <BookOpen className="text-cyan-600" size={28} />,
    emoji: '📚',
    title: 'Nama Materi',
    bg: 'from-cyan-50 to-teal-50',
    border: 'border-cyan-200',
    content: 'Mengenal Uang — Mata Pelajaran Ilmu Pengetahuan Sosial (IPS) Sekolah Dasar',
    chip: 'Kelas IV–VI SD',
  },
  {
    icon: <Target className="text-green-600" size={28} />,
    emoji: '🎯',
    title: 'Tujuan Pembelajaran',
    bg: 'from-green-50 to-emerald-50',
    border: 'border-green-200',
    list: [
      'Siswa dapat menjelaskan pengertian barter dan kelebihan serta kekurangannya',
      'Siswa dapat mengidentifikasi fungsi asli dan fungsi turunan uang',
      'Siswa dapat membedakan jenis-jenis uang berdasarkan berbagai klasifikasi',
      'Siswa dapat membandingkan uang kartal dan uang giral',
      'Siswa dapat menyebutkan syarat-syarat uang yang baik',
    ],
  },
  {
    icon: <Award className="text-yellow-600" size={28} />,
    emoji: '🏆',
    title: 'Kompetensi',
    bg: 'from-yellow-50 to-amber-50',
    border: 'border-yellow-200',
    content: 'Setelah menggunakan aplikasi ini, siswa diharapkan memiliki:',
    list: [
      'Kompetensi Kognitif: Memahami konsep, fungsi, dan jenis uang',
      'Kompetensi Afektif: Menghargai peran uang dalam kehidupan sehari-hari',
      'Kompetensi Psikomotorik: Mampu mengidentifikasi dan mengklasifikasikan jenis uang',
    ],
  },
  {
    icon: <HelpCircle className="text-purple-600" size={28} />,
    emoji: '❓',
    title: 'Petunjuk Penggunaan',
    bg: 'from-purple-50 to-pink-50',
    border: 'border-purple-200',
    steps: [
      { n: '1', text: 'Mulai dari menu Materi untuk mempelajari konsep dasar tentang uang', icon: '📚' },
      { n: '2', text: 'Mainkan Game untuk menguji pemahaman kamu secara interaktif', icon: '🎮' },
      { n: '3', text: 'Kerjakan Kuis 15 soal pilihan ganda untuk mengukur kemampuanmu', icon: '📝' },
      { n: '4', text: 'Lihat Pembahasan untuk memahami jawaban yang benar dari setiap soal', icon: '💡' },
      { n: '5', text: 'Kumpulkan koin dan bintang sebanyak mungkin!', icon: '🪙' },
    ],
  },
  {
    icon: <Users className="text-rose-600" size={28} />,
    emoji: '👥',
    title: 'Pengembang',
    bg: 'from-rose-50 to-pink-50',
    border: 'border-rose-200',
    content: 'Aplikasi ini dikembangkan sebagai media pembelajaran interaktif untuk mendukung kegiatan belajar mengajar IPS di Sekolah Dasar dengan pendekatan gamifikasi.',
  },
];

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 200 } },
};

export default function Informasi() {
  const { resetAll } = useApp();
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleReset = () => {
    resetAll();
    setShowConfirm(false);
    setShowSuccess(true);
  };

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 50%, #FFFFFF 100%)' }}>
      <PageHeader title="Informasi" emoji="ℹ️" subtitle="Tentang Media Pembelajaran" />

      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Hero Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 rounded-3xl p-8 text-center text-white mb-8 shadow-2xl"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-6xl mb-3"
          >
            💰
          </motion.div>
          <h2 className="text-3xl font-black mb-2">Money Adventure</h2>
          <p className="text-white/90 font-medium">Media Pembelajaran Interaktif Mengenal Uang</p>
          <div className="flex justify-center gap-4 mt-4 flex-wrap">
            {['5 Bab Materi', '15 Soal Kuis', '10 Game Match'].map(t => (
              <div key={t} className="bg-white/20 backdrop-blur-sm rounded-xl px-3 py-1 text-sm font-semibold">
                ✅ {t}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Info Cards */}
        <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-4">
          {sections.map((sec) => (
            <motion.div key={sec.title} variants={item}>
              <div className={`bg-gradient-to-br ${sec.bg} border ${sec.border} rounded-2xl p-5 shadow-md`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-white rounded-xl p-2 shadow-sm flex-shrink-0">
                    {sec.icon}
                  </div>
                  <div>
                    <span className="text-xl">{sec.emoji}</span>
                    <h3 className="font-bold text-gray-800 text-lg inline ml-2">{sec.title}</h3>
                    {sec.chip && (
                      <span className="ml-3 bg-cyan-200 text-cyan-800 text-xs font-bold px-2 py-0.5 rounded-full">
                        {sec.chip}
                      </span>
                    )}
                  </div>
                </div>

                {sec.content && <p className="text-gray-700 text-sm leading-relaxed">{sec.content}</p>}

                {sec.list && (
                  <ul className="space-y-2 mt-2">
                    {sec.list.map((li, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="text-green-500 font-bold mt-0.5">✓</span>
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.steps && (
                  <div className="space-y-2 mt-2">
                    {sec.steps.map((s) => (
                      <div key={s.n} className="flex items-center gap-3 bg-white/60 rounded-xl p-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-500 text-white font-black flex items-center justify-center text-sm flex-shrink-0">
                          {s.n}
                        </div>
                        <span className="text-lg">{s.icon}</span>
                        <p className="text-sm text-gray-700">{s.text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Reset Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8 bg-red-50 border border-red-200 rounded-3xl p-6 text-center shadow-lg"
        >
          <div className="text-3xl mb-2">🔄</div>
          <h3 className="font-black text-red-800 text-lg mb-1">Mulai Ulang Petualangan</h3>
          <p className="text-sm text-gray-600 mb-4 max-w-md mx-auto">
            Gunakan tombol ini jika ingin menghapus semua koin, bintang, progress materi yang sudah dibaca, dan hasil kuis untuk mulai belajar dari awal.
          </p>
          <Button variant="danger" size="md" onClick={() => setShowConfirm(true)} icon={<RotateCcw size={18} />}>
            Reset Semua Data
          </Button>
        </motion.div>
      </div>

      {/* Confirmation Modal */}
      <Modal isOpen={showConfirm} onClose={() => setShowConfirm(false)}>
        <div className="p-6 text-center space-y-4">
          <p className="text-5xl">⚠️</p>
          <h3 className="text-xl font-black text-gray-800">Apakah kamu yakin?</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Semua koin, bintang, bab materi yang sudah dibaca, dan hasil kuis kamu akan dihapus dan tidak bisa dikembalikan.
          </p>
          <div className="flex gap-3 justify-center pt-2">
            <Button variant="ghost" onClick={() => setShowConfirm(false)}>Batal</Button>
            <Button variant="danger" onClick={handleReset}>Ya, Hapus Semua</Button>
          </div>
        </div>
      </Modal>

      {/* Success Modal */}
      <Modal isOpen={showSuccess} onClose={() => setShowSuccess(false)}>
        <div className="p-6 text-center space-y-4">
          <p className="text-5xl">🎉</p>
          <h3 className="text-xl font-black text-green-600">Berhasil Direset!</h3>
          <p className="text-sm text-gray-600">
            Progress kamu sekarang sudah kembali ke 0. Mari mulai petualangan baru!
          </p>
          <div className="flex justify-center pt-2">
            <Button variant="primary" onClick={() => setShowSuccess(false)}>Siap!</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
