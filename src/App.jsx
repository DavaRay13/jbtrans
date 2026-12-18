import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookingFormSection from './components/BookingFormSection';
import FleetSection from './components/FleetSection';
import RoutesSection from './components/RoutesSection';
import InvoiceSection from './components/InvoiceSection';
import FadeContent from './components/FadeContent';
import Masonry from './components/Masonry';
import ReviewsSection from './components/ReviewsSection';
import HowToOrder from './components/HowToOrder';
import AboutSection from './components/AboutSection';
import SocialProofSection from './components/SocialProofSection';
import ContactBanner from './components/ContactBanner';
import SectionDivider from './components/SectionDivider';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

gsap.registerPlugin(ScrollTrigger);

const GALLERY_ITEMS = [
  {
    id: '1',
    img: '/images/gallery/mg1.jpg',
    width: 600,
    height: 880,
    alt: 'Dokumentasi layanan JBTRANS 1',
  },
  {
    id: '2',
    img: '/images/gallery/mg2.jpg',
    width: 600,
    height: 460,
    alt: 'Dokumentasi layanan JBTRANS 2',
  },
  {
    id: '3',
    img: '/images/gallery/mg3.jpg',
    width: 600,
    height: 780,
    alt: 'Dokumentasi layanan JBTRANS 3',
  },
  {
    id: '4',
    img: '/images/gallery/mg4.jpg',
    width: 600,
    height: 500,
    alt: 'Dokumentasi layanan JBTRANS 4',
  },
  {
    id: '5',
    img: '/images/gallery/mg5.jpg',
    width: 600,
    height: 860,
    alt: 'Dokumentasi layanan JBTRANS 5',
  },
  {
    id: '6',
    img: '/images/gallery/mg6.jpg',
    width: 600,
    height: 480,
    alt: 'Dokumentasi layanan JBTRANS 6',
  },
];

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
        <SocialProofSection />
        <SectionDivider variant="wave" topBg="#0D4341" bottomBg="#0D4341" />
        <FleetSection />
        <SectionDivider variant="curve" topBg="#0D4341" bottomBg="#0D4341" />
        <RoutesSection />
        <SectionDivider variant="wave" topBg="#0D4341" bottomBg="#0D4341" />
        <InvoiceSection />
        <SectionDivider variant="wave" topBg="#0D4341" bottomBg="#0D4341" />
        <section id="galeri" className="section">
          <div className="container">
            <FadeContent
              effect="mist"
              duration={1.4}
              ease="power2.out"
              stagger={0.1}
              threshold={0.1}
              className="section-header"
            >
              <h2 className="section-title">Momen &amp; Dokumentasi Layanan JBTRANS</h2>
              <p className="section-desc">
                Sekilas dokumentasi aktivitas penjemputan, kenyamanan kabin armada, dan perjalanan
                pelanggan bersama JBTRANS Travel.
              </p>
            </FadeContent>

            <Masonry
              items={GALLERY_ITEMS}
              columnWidth={240}
              minColumns={2}
              gap={12}
              radius={12}
              animateFrom="bottom"
              hoverEffect="zoom"
              captions="none"
              lightbox
              draggable
            />
          </div>
        </section>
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
