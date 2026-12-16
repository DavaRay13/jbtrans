import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookingFormSection from './components/BookingFormSection';
import FleetSection from './components/FleetSection';
import RoutesSection from './components/RoutesSection';
import InvoiceSection from './components/InvoiceSection';
import GallerySection from './components/GallerySection';
import ReviewsSection from './components/ReviewsSection';
import HowToOrder from './components/HowToOrder';
import AboutSection from './components/AboutSection';
import ContactBanner from './components/ContactBanner';
import SectionDivider from './components/SectionDivider';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const stackStageRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const stage = stackStageRef.current;
    const heroEl = stage?.querySelector('.hero');
    const carouselEl = stage?.querySelector('.hero-carousel');
    if (prefersReduced || !stage || !heroEl || !carouselEl) return undefined;

    const getNavOffset = () => document.querySelector('.navbar')?.offsetHeight || 76;

    const ctx = gsap.context(() => {
      gsap.to(carouselEl, {
        scale: 0.93,
        opacity: 0.45,
        borderRadius: 24,
        ease: 'none',
        scrollTrigger: {
          trigger: stage,
          start: () => `top ${getNavOffset()}px`,
          end: () => `+=${heroEl.offsetHeight}`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    }, stackStageRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <div ref={stackStageRef} className="hero-stack-stage">
          <Hero />
          <div className="hero-stack-sheet">
            <SectionDivider variant="strip" />
            <BookingFormSection />
          </div>
        </div>
        <SectionDivider variant="wave" topBg="#0D4341" bottomBg="#0D4341" />
        <AboutSection />
        <SectionDivider variant="wave" topBg="#0D4341" bottomBg="#0D4341" />
        <FleetSection />
        <SectionDivider variant="curve" topBg="#0D4341" bottomBg="#0D4341" />
        <RoutesSection />
        <SectionDivider variant="wave" topBg="#0D4341" bottomBg="#0D4341" />
        <InvoiceSection />
        <SectionDivider variant="wave" topBg="#0D4341" bottomBg="#0D4341" />
        <GallerySection />
        <SectionDivider variant="wave" topBg="#0D4341" bottomBg="#0D4341" />
        <ReviewsSection />
        <SectionDivider variant="wave" topBg="#0D4341" bottomBg="#0A3533" flip />
        <HowToOrder />
        <SectionDivider variant="curve" topBg="#0A3533" bottomBg="#0D4341" />
        <ContactBanner />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
