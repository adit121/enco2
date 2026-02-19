import React from 'react';
import { ScrollProgress } from '../components/ScrollProgress';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Services } from '../components/Services';
import { TrustedEngineering } from '../components/TrustedEngineering';
import { ProjectHighlights } from '../components/ProjectHighlights';
import { CTABanner } from '../components/CTABanner';
import { Footer } from '../components/Footer';
export function Home() {
  return (
    <div className="bg-white min-h-screen text-[#1a1d2e] selection:bg-[#e8194b]/20 selection:text-[#e8194b]">
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <TrustedEngineering />
        <ProjectHighlights />
        <CTABanner />
      </main>
      <Footer />
    </div>);

}