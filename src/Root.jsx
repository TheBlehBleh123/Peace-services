// The whole app's routes. Used by the browser (main.jsx) and by the build-time prerender (entry-server.jsx).
import { useState, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import App from './App.jsx'
import ServicePage from './pages/ServicePage.jsx'
import AreaPage from './pages/AreaPage.jsx'
import WindowCityPage from './pages/WindowCityPage.jsx'
import BirdCityPage from './pages/BirdCityPage.jsx'
import ChristmasCityPage from './pages/ChristmasCityPage.jsx'
import PrivacyPage from './pages/PrivacyPage.jsx'
import GiveawayPage from './pages/GiveawayPage.jsx'
import { SiteNavbar, SiteFooter } from './components/Layout.jsx'
import QuizModal from './components/QuizModal.jsx'
import { useEntrances } from './lib/motion.js'
import './styles/site.css'

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const target = hash.length > 1 && document.getElementById(hash.slice(1)); // e.g. "Pricing" in the footer opens /#plans
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- on the same page the browser handles #links itself
  }, [pathname]);
  return null;
}

export default function Root() {
  const [quizOpen, setQuizOpen] = useState(false);
  const { pathname } = useLocation();
  const openQuiz = () => setQuizOpen(true);
  const bare = pathname === "/holiday-giveaway"; // has its own layout and styles
  useEntrances(pathname);

  const routes = (
    <Routes>
      <Route path="/" element={<App onQuizOpen={openQuiz} />} />
      <Route path="/holiday-giveaway" element={<GiveawayPage />} />
      <Route path="/services/:slug" element={<ServicePage onQuizOpen={openQuiz} />} />
      <Route path="/areas/:slug" element={<AreaPage onQuizOpen={openQuiz} />} />
      <Route path="/window-cleaning/:slug" element={<WindowCityPage onQuizOpen={openQuiz} />} />
      <Route path="/bird-proofing/:slug" element={<BirdCityPage onQuizOpen={openQuiz} />} />
      <Route path="/christmas-light-installation/:slug" element={<ChristmasCityPage onQuizOpen={openQuiz} />} />
      <Route path="/privacy-policy" element={<PrivacyPage />} />
      {/* Service+city combo redirects */}
      <Route path="/solar-cleaning/california/*" element={<Navigate to="/services/solar-panel-cleaning" replace />} />
      <Route path="/window-cleaning/california/*" element={<Navigate to="/services/window-cleaning" replace />} />
      <Route path="/bird-proofing/california/*" element={<Navigate to="/services/bird-proofing" replace />} />
      <Route path="/holiday-lighting/california/*" element={<Navigate to="/services/holiday-lighting" replace />} />
      {/* Catch-all: redirect unknown routes to homepage */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );

  return (
    <>
      <ScrollToTop />
      {bare ? routes : (
        <div className="site">
          <SiteNavbar onQuizOpen={openQuiz} />
          {routes}
          <SiteFooter />
        </div>
      )}
      {!bare && quizOpen && <QuizModal onClose={() => setQuizOpen(false)} />}
    </>
  );
}
