import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import BlogGenerator from './components/BlogGenerator';
import './index.css';

function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-gradient-mesh">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/generate" element={<BlogGenerator />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
