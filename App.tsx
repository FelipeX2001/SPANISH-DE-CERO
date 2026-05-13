import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Reviews from './pages/Reviews';
import FAQs from './pages/FAQs';
import TrialLesson from './pages/TrialLesson';
import Practice from './pages/Practice';
import Ebooks from './pages/Ebooks';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen font-sans">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/faqs" element={<FAQs />} />
            <Route path="/trial-lesson" element={<TrialLesson />} />
            <Route path="/ebooks" element={<Ebooks />} />
            <Route path="/practice" element={<Practice />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;