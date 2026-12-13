import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ResultsSection from './components/ResultsSection';
import ProblemSection from './components/ProblemSection';
import MethodSection from './components/MethodSection';
import AboutSection from './components/AboutSection';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-transparent text-white">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <ResultsSection />
        <ProblemSection />
        <MethodSection />
        <AboutSection />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;
