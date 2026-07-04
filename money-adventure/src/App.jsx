import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AppProvider } from './store/AppContext';

import SplashScreen from './pages/SplashScreen';
import Home from './pages/Home';
import Informasi from './pages/Informasi';
import Materi from './pages/Materi';
import Game from './pages/Game';
import Kuis from './pages/Kuis';
import Hasil from './pages/Hasil';
import Pembahasan from './pages/Pembahasan';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/home" element={<Home />} />
        <Route path="/informasi" element={<Informasi />} />
        <Route path="/materi" element={<Materi />} />
        <Route path="/game" element={<Game />} />
        <Route path="/kuis" element={<Kuis />} />
        <Route path="/hasil" element={<Hasil />} />
        <Route path="/pembahasan" element={<Pembahasan />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}
