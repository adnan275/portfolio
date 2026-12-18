import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ExperiencePage from './pages/ExperiencePage';
import CertificationsPage from './pages/CertificationsPage';
import NotFoundPage from './pages/NotFoundPage';
import CustomCursor from './components/CustomCursor';
import NeuralLoader from './components/NeuralLoader';
import LenisProvider from './components/LenisProvider';
import NeuralAIChatbot from './components/NeuralAIChatbot';
import FilmGrain from './components/FilmGrain';
import RouteWipe from './components/RouteWipe';
import ScrollProgress from './components/ScrollProgress';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } }
};

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
              <HomePage />
            </motion.div>
          }
        />
        <Route
          path="/projects"
          element={
            <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
              <ProjectsPage />
            </motion.div>
          }
        />
        <Route
          path="/experience"
          element={
            <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
              <ExperiencePage />
            </motion.div>
          }
        />
        <Route
          path="/certifications"
          element={
            <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
              <CertificationsPage />
            </motion.div>
          }
        />
        <Route
          path="*"
          element={
            <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
              <NotFoundPage />
            </motion.div>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}
function App() {
  useEffect(() => {
    const handlePointerMove = (e) => {
      const card = e.target.closest('.experience-card, .dashboard-card, .cert-preview-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
    };

    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => document.removeEventListener('pointermove', handlePointerMove);
  }, []);

  return (
    <Router>
      <LenisProvider>
        <ScrollProgress />
        <FilmGrain />
        <RouteWipe />
        <NeuralLoader />
        <AnimatedRoutes />
        <CustomCursor />
        <NeuralAIChatbot />
      </LenisProvider>
    </Router>
  );
}

export default App;
