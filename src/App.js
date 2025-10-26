import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ParallaxProvider } from 'react-scroll-parallax';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Careers from './pages/Careers';
import SavedCareers from './pages/SavedCareers';
import CareerDetail from './pages/CareerDetail';
import CareerQuiz from './pages/CareerQuiz';
import CareerCompare from './pages/CareerCompare';
import SkillGap from './pages/SkillGap';
import Chatbot from './components/Chatbot';
import BlogList from './pages/BlogList';
import BlogDetail from './pages/BlogDetail';
import CollegeSuggestor from './pages/CollegeSuggestor';
import CareerCalendar from "./pages/CareerCalendar";
import SuccessStories from "./pages/SuccessStories";
import ResumeTips from "./pages/ResumeTips";
import './App.css';

function App() {
    const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = darkMode ? 'dark' : '';
  }, [darkMode]);

  return (
    <ParallaxProvider>

      <Router>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/saved" element={<SavedCareers />} />
          <Route path="/career/:id" element={<CareerDetail />} />
          <Route path="/quiz" element={<CareerQuiz />} />
          <Route path="/compare" element={<CareerCompare />} />
          <Route path="/skill-gap" element={<SkillGap />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route path="/college-suggestions" element={<CollegeSuggestor />} />
          <Route path="/calendar" element={<CareerCalendar />} />
          <Route path="/success-stories" element={<SuccessStories />} />
          <Route path="/resume-tips" element={<ResumeTips />} />
        </Routes>
        <Chatbot />
      </Router>
    </ParallaxProvider>

  );
}

export default App;
