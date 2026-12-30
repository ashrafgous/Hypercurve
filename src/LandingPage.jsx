import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Stack from './components/Stack';
import Services from './components/Services';
import Process from './components/Process';
import WhyUs from './components/WhyUs';
import Motion from './components/Motion';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import './hypercurve.css';
import './studio.css';

export default function LandingPage() {
  return (
    <div className="hc-site" id="top">
      <Navigation />
      <main id="hc-main">
        <Hero />
        <Stack />
        <Services />
        <Process />
        <WhyUs />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
      <Motion />
    </div>
  );
}
