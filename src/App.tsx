/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { CollectionsSection } from './components/CollectionsSection';
import { TailoringSection } from './components/TailoringSection';
import { EditorialGallery } from './components/EditorialGallery';
import { VisitStoreSection } from './components/VisitStoreSection';
import { Footer } from './components/Footer';
import { EnquiryModal } from './components/EnquiryModal';

export default function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryInterest, setEnquiryInterest] = useState('Custom Tailoring Consultation');

  const openEnquiry = (interest = 'Custom Tailoring Consultation') => {
    setEnquiryInterest(interest);
    setEnquiryOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#141414]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#C81925] focus:text-[#FFFFFF] focus:text-xs"
        >
          Skip to content
        </a>

        <Header onOpenEnquiry={() => openEnquiry('Custom Tailoring Consultation')} />

        <main id="main-content" className="flex-1">
          <Hero />
          <AboutSection />
          <CollectionsSection onEnquireCategory={(category) => openEnquiry(category)} />
          <TailoringSection onEnquireNow={() => openEnquiry('Custom Tailoring Consultation')} />
          <EditorialGallery />
          <VisitStoreSection onOpenEnquiry={() => openEnquiry('Custom Tailoring Consultation')} />
        </main>

        <Footer />

        <EnquiryModal
          isOpen={enquiryOpen}
          initialInterest={enquiryInterest}
          onClose={() => setEnquiryOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
