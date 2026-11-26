import React from 'react';
import { useLenisScroll } from './hooks/useLenisScroll';
import Header from './components/Header';
import Hero from './components/Hero';
import ExpertiseSection from './components/ExpertiseSection';
import ConsultationSection from './components/ConsultationSection';
import ServicesSection from './components/ServicesSection';
import WebsiteDevelopmentSection from './components/WebsiteDevelopmentSection';
import ProcessSection from './components/ProcessSection';
import GlobalCoverageSection from './components/GlobalCoverageSection';
import IndustriesSection from './components/IndustriesSection';
import PortfolioSection from './components/PortfolioSection';
// import DiagonalCaseStudiesSection from './components/DiagonalCaseStudiesSection';
import HangingInsightsSection from './components/HangingInsightsSection';
import TrustedClientsSection from './components/TrustedClientsSection';
import TechnologyEcosystemSection from './components/TechnologyEcosystemSection';
import FAQSection from './components/FAQSection';
import FinalCTASection from './components/FinalCTASection';
import Footer from './components/Footer';
export default function App() {
  useLenisScroll();

  return (
    <div className="min-h-screen bg-white text-[#111111] flex flex-col antialiased selection:bg-[#FF4D0A] selection:text-white relative overflow-x-clip">
      {/* Sticky Premium Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1">
        <Hero />
        <ConsultationSection />
        <ExpertiseSection />
        <ServicesSection />
        <WebsiteDevelopmentSection />
        <ProcessSection />
        <GlobalCoverageSection />
        <IndustriesSection />
        <PortfolioSection />
        {/* <DiagonalCaseStudiesSection /> */}
        <HangingInsightsSection />
        <TrustedClientsSection />
         <TechnologyEcosystemSection />
         <FAQSection />
         <FinalCTASection />
         <Footer />
      </main>
    </div>
  );
}
