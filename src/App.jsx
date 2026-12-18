import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ExperiencePage from './pages/ExperiencePage';
import CertificationsPage from './pages/CertificationsPage';
import CustomCursor from './components/CustomCursor';
import NeuralLoader from './components/NeuralLoader';
import LenisProvider from './components/LenisProvider';
import NeuralAIChatbot from './components/NeuralAIChatbot';
import FilmGrain from './components/FilmGrain';
import RouteWipe from './components/RouteWipe';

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
      </Routes>
    </AnimatePresence>
  );
}
function App() {
  return (
    <Router>
      <LenisProvider>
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
