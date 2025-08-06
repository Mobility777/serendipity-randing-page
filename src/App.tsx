import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import DevelopmentProcess from './components/DevelopmentProcess';
import TargetAudience from './components/TargetAudience';
import CompetitiveAdvantage from './components/CompetitiveAdvantage';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import ApplicationForm from './components/ApplicationForm';
import AdminDashboard from './components/AdminDashboard';

const HomePage = () => (
  <>
    <Hero />
    <Problem />
    <Solution />
    <DevelopmentProcess />
    <TargetAudience />
    <CompetitiveAdvantage />
    <Testimonials />
    <CTA />
  </>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/apply/:type" element={<ApplicationForm />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;