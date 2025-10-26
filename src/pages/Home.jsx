import { Link } from "react-router-dom";
import { Parallax } from 'react-scroll-parallax';
import { motion } from 'framer-motion';
import "./Home.css";


function Home() {
  return (
    <div className="home">
      <Parallax speed={-10}>
        <section className="hero">
          <h1>🚀 Discover Your Dream Career</h1>
          <p>Explore paths, unlock insights, and build your future with confidence.</p>
          <Link to="/quiz" className="cta-button">Start Career Quiz</Link>
        </section>
      </Parallax>

      <motion.section
        className="section glass-section"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.4 }}
      >
        <h2>💼 Career Explorer</h2>
        <p>Dive deep into curated career insights, skills, salaries, roadmaps, and institutions.</p>
        <Link to="/careers" className="section-link">Explore Careers →</Link>
      </motion.section>

      <motion.section
        className="section glass-section"
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.4 }}
      >
        <h2>🎓 College Suggestor</h2>
        <p>Receive tailored college recommendations aligned with your dream career path.</p>
        <Link to="/college-suggestions" className="section-link">Find Colleges →</Link>
      </motion.section>

      <motion.section
        className="section glass-section"
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.4 }}
      >
        <h2>📆 Career Calendar</h2>
        <p>Stay ahead of every crucial entrance exam and admission deadline with precision.</p>
        <Link to="/calendar" className="section-link">View Calendar →</Link>
      </motion.section>

      <motion.section
        className="section glass-section"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.4 }}
      >
        <h2>🌟 Success Stories</h2>
        <p>Be inspired by real journeys of students transforming ambitions into achievements.</p>
        <Link to="/success-stories" className="section-link">Get Inspired →</Link>
      </motion.section>

      <motion.section
        className="section glass-section"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.4 }}
      >
        <h2>📄 Resume Tips Generator</h2>
        <p>Craft standout resumes with AI-powered, role-specific bullet points and phrasing.</p>
        <Link to="/resume-tips" className="section-link">Generate Tips →</Link>
      </motion.section>

      <motion.section
        className="section glass-section"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.4 }}
      >
        <h2>📰 Career Blog</h2>
        <p>Gain insider knowledge and actionable advice from industry-leading professionals.</p>
        <Link to="/blogs" className="section-link">Read Blog →</Link>
      </motion.section>


      <footer>
        <p>© {new Date().getFullYear()} Career Compass </p>
        <div className="footer-links">
          <Link to="/careers">Careers</Link>
          <Link to="/calendar">Calendar</Link>
          <Link to="/success-stories">Stories</Link>
          <Link to="/resume-tips">Resume Tips</Link>
        </div>
      </footer>
    </div>
  );
}

export default Home;
