import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LearningSection } from './components/LearningSection';
import { TargetAudience } from './components/TargetAudience';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen font-sans text-slate-900 selection:bg-brand-200 selection:text-brand-900">
      <Navbar />
      <Hero />
      <LearningSection />
      <TargetAudience />
      <Gallery />
      <Testimonials />
      <Pricing />
      <Footer />
    </div>
  );
}

export default App;