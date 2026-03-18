import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

import Layout from './components/layout/Layout';
import Overview from './pages/Overview';
import Trends from './pages/Trends';
import Alerts from './pages/Alerts';
import SleepMode from './pages/SleepMode';
import Settings from './pages/Settings';
import BabysitterView from './pages/BabysitterView';
import History from './pages/History';

const pageTransition = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.25 },
};

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <motion.div {...pageTransition}>
              <Overview />
            </motion.div>
          }
        />
        <Route
          path="/trends"
          element={
            <motion.div {...pageTransition}>
              <Trends />
            </motion.div>
          }
        />
        <Route
          path="/alerts"
          element={
            <motion.div {...pageTransition}>
              <Alerts />
            </motion.div>
          }
        />
        <Route
          path="/sleep"
          element={
            <motion.div {...pageTransition}>
              <SleepMode />
            </motion.div>
          }
        />
        <Route
          path="/settings"
          element={
            <motion.div {...pageTransition}>
              <Settings />
            </motion.div>
          }
        />
        <Route
          path="/quick"
          element={
            <motion.div {...pageTransition}>
              <BabysitterView />
            </motion.div>
          }
        />
        <Route
          path="/history"
          element={
            <motion.div {...pageTransition}>
              <History />
            </motion.div>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <AnimatedRoutes />
      </Layout>
    </BrowserRouter>
  );
}
