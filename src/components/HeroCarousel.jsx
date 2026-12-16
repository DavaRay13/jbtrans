import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';
import { HERO_SLIDES } from '../data/travelData';

const AUTO_SLIDE_MS = 4000;
const MOBILE_MEDIA_QUERY = '(max-width: 600px)';

function DummySlideArt({ variant, isMobile = false }) {
  if (isMobile && variant === 'armada') {
    return (
      <svg
        className="hero-carousel__svg"
        viewBox="0 0 420 560"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="bgArmadaPortrait" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#0C2E2C" />
            <stop offset="55%" stopColor="#134643" />
            <stop offset="100%" stopColor="#185753" />
          </linearGradient>
          <radialGradient id="glowArmadaPortrait" cx="0.5" cy="0.38" r="0.52">
            <stop offset="0%" stopColor="#D59E43" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#D59E43" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="420" height="560" fill="url(#bgArmadaPortrait)" />
        <rect width="420" height="560" fill="url(#glowArmadaPortrait)" />
        {/* Jalan raya portrait */}
        <rect x="0" y="395" width="420" height="165" fill="#092422" />
        <line
          x1="20"
          y1="470"
          x2="400"
          y2="470"
          stroke="#D59E43"
          strokeWidth="4"
          strokeDasharray="24 18"
          opacity="0.65"
        />
        {/* Ilustrasi Van Eksekutif */}
        <g transform="translate(88, 250) scale(2.25)">
          <rect x="6" y="14" width="84" height="28" rx="7" fill="#FFFFFF" />
          <path
            d="M74 14H86C94 14 102 22 104 30V38C104 40.2 102.2 42 100 42H74V14Z"
            fill="#E2E8F0"
          />
          <rect x="14" y="19" width="16" height="10" rx="2.5" fill="#134643" />
          <rect x="34" y="19" width="16" height="10" rx="2.5" fill="#134643" />
          <rect x="54" y="19" width="16" height="10" rx="2.5" fill="#134643" />
          <path d="M74 19H85C90 19 94.5 23 96.5 29H74V19Z" fill="#38BDF8" />
          <rect x="6" y="33" width="98" height="3.5" fill="#D59E43" />
          <circle cx="26" cy="43" r="7" fill="#0C2E2C" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="84" cy="43" r="7" fill="#0C2E2C" stroke="#FFFFFF" strokeWidth="2.5" />
        </g>
      </svg>
    );
  }

  if (variant === 'bandara') {
    return (
      <svg
        className="hero-carousel__svg"
        viewBox="0 0 960 400"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="bgBandara" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0C2E2C" />
            <stop offset="55%" stopColor="#134643" />
            <stop offset="100%" stopColor="#1D635E" />
          </linearGradient>
          <radialGradient id="glowBandara" cx="0.78" cy="0.24" r="0.45">
            <stop offset="0%" stopColor="#D59E43" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#D59E43" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="960" height="400" fill="url(#bgBandara)" />
        <rect width="960" height="400" fill="url(#glowBandara)" />
        <path
          d="M80 280 Q 340 120 690 140"
          fill="none"
          stroke="#D69F44"
          strokeWidth="3"
          strokeDasharray="10 10"
          opacity="0.6"
        />
        <rect x="0" y="310" width="960" height="90" fill="#092422" />
        <path d="M520 310 L560 220 L780 220 L820 310 Z" fill="#17524E" opacity="0.85" />
        <rect x="655" y="150" width="22" height="70" fill="#1B5E5A" />
        <polygon points="642,150 690,150 682,130 650,130" fill="#D59E43" opacity="0.9" />
        <g transform="translate(655, 92) rotate(-14) scale(2.1)">
          <path
            d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"
            fill="#FFFFFF"
          />
        </g>
        <circle cx="80" cy="280" r="10" fill="#25D366" />
        <circle cx="80" cy="280" r="20" fill="#25D366" opacity="0.22" />
      </svg>
    );
  }

  if (variant === 'rute') {
    return (
      <svg
        className="hero-carousel__svg"
        viewBox="0 0 960 400"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="bgRute" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0E3633" />
            <stop offset="60%" stopColor="#134643" />
            <stop offset="100%" stopColor="#0A2826" />
          </linearGradient>
          <radialGradient id="glowRute" cx="0.25" cy="0.3" r="0.5">
            <stop offset="0%" stopColor="#25D366" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#25D366" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="960" height="400" fill="url(#bgRute)" />
        <rect width="960" height="400" fill="url(#glowRute)" />
        <path
          d="M0 320 L160 190 L310 280 L480 165 L650 270 L820 185 L960 290 L960 400 L0 400 Z"
          fill="#0B2A28"
          opacity="0.8"
        />
        <path
          d="M140 250 C 310 250, 390 140, 560 175 C 690 200, 740 130, 830 130"
          fill="none"
          stroke="#D69F44"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="140" cy="250" r="11" fill="#D69F44" />
        <circle cx="560" cy="175" r="9" fill="#FFFFFF" opacity="0.9" />
        <circle cx="830" cy="130" r="12" fill="#25D366" />
        <circle cx="830" cy="130" r="24" fill="#25D366" opacity="0.24" />
      </svg>
    );
  }

  return (
    <svg
      className="hero-carousel__svg"
      viewBox="0 0 960 400"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bgArmada" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0C2E2C" />
          <stop offset="50%" stopColor="#134643" />
          <stop offset="100%" stopColor="#185753" />
        </linearGradient>
        <radialGradient id="glowArmada" cx="0.72" cy="0.35" r="0.48">
          <stop offset="0%" stopColor="#D59E43" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#D59E43" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="960" height="400" fill="url(#bgArmada)" />
      <rect width="960" height="400" fill="url(#glowArmada)" />
      <rect x="0" y="295" width="960" height="105" fill="#092422" />
      <line
        x1="40"
        y1="348"
        x2="920"
        y2="348"
        stroke="#D59E43"
        strokeWidth="4"
        strokeDasharray="28 22"
        opacity="0.65"
      />
      <g transform="translate(500, 148) scale(2.9)">
        <rect x="6" y="14" width="84" height="28" rx="7" fill="#FFFFFF" />
        <path
          d="M74 14H86C94 14 102 22 104 30V38C104 40.2 102.2 42 100 42H74V14Z"
          fill="#E2E8F0"
        />
        <rect x="14" y="19" width="16" height="10" rx="2.5" fill="#134643" />
        <rect x="34" y="19" width="16" height="10" rx="2.5" fill="#134643" />
        <rect x="54" y="19" width="16" height="10" rx="2.5" fill="#134643" />
        <path d="M74 19H85C90 19 94.5 23 96.5 29H74V19Z" fill="#38BDF8" />
        <rect x="6" y="33" width="98" height="3.5" fill="#D59E43" />
        <circle cx="26" cy="43" r="7" fill="#0C2E2C" stroke="#FFFFFF" strokeWidth="2.5" />
        <circle cx="84" cy="43" r="7" fill="#0C2E2C" stroke="#FFFFFF" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(MOBILE_MEDIA_QUERY).matches : false
  );
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_MEDIA_QUERY);
    const handleChange = (event) => setIsMobile(event.matches);

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const activeSlide = HERO_SLIDES[activeIndex];
  const getSlideVideoSrc = (slide) =>
    isMobile && slide?.videoMobile ? slide.videoMobile : slide?.video;

  const activeVideoSrc = getSlideVideoSrc(activeSlide);
  const isVideoSlideActive = Boolean(activeVideoSrc && !videoError);

  useEffect(() => {
    setVideoReady(false);
    setVideoError(false);
  }, [activeVideoSrc]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (isPaused || isVideoSlideActive || prefersReduced) return undefined;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTO_SLIDE_MS);

    return () => clearInterval(timer);
  }, [isPaused, isVideoSlideActive, activeIndex]);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (activeVideoSrc && !videoError) {
      videoEl.currentTime = 0;
      videoEl.play().catch(() => {});
    } else {
      videoEl.pause();
    }
  }, [activeIndex, activeVideoSrc, videoError]);

  const toggleSound = () => {
    const videoEl = videoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoEl) {
      videoEl.muted = nextMuted;
      if (!nextMuted) {
        videoEl.play().catch(() => {});
      }
    }
  };

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <div
      className="hero-carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Galeri Layanan JBTRANS Travel"
    >
      <div className="hero-carousel__track">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          const slideVideoSrc = getSlideVideoSrc(slide);
          const showVideo = Boolean(slideVideoSrc) && !videoError;

          return (
            <div
              key={slide.id}
              className={`hero-carousel__slide ${isActive ? 'hero-carousel__slide--active' : ''}`}
              aria-hidden={!isActive}
            >
              {showVideo ? (
                <video
                  key={slideVideoSrc}
                  ref={videoRef}
                  src={slideVideoSrc}
                  poster={slide.image || undefined}
                  className="hero-carousel__video"
                  autoPlay
                  muted={isMuted}
                  playsInline
                  preload="metadata"
                  onLoadedData={() => setVideoReady(true)}
                  onEnded={goToNext}
                  onError={() => setVideoError(true)}
                />
              ) : slide.image ? (
                <img src={slide.image} alt={slide.alt} className="hero-carousel__img" />
              ) : (
                <DummySlideArt variant={slide.variant} isMobile={isMobile} />
              )}
            </div>
          );
        })}
      </div>

      {activeVideoSrc && videoReady && !videoError && (
        <button
          type="button"
          className="hero-carousel__sound-btn"
          onClick={toggleSound}
          aria-label={isMuted ? 'Aktifkan suara video' : 'Matikan suara video'}
        >
          {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          <span>{isMuted ? 'Aktifkan Suara' : 'Suara Aktif'}</span>
        </button>
      )}

      <button
        type="button"
        className="hero-carousel__arrow hero-carousel__arrow--prev"
        onClick={goToPrev}
        aria-label="Slide sebelumnya"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        type="button"
        className="hero-carousel__arrow hero-carousel__arrow--next"
        onClick={goToNext}
        aria-label="Slide berikutnya"
      >
        <ChevronRight size={20} />
      </button>

      <div className="hero-carousel__dots" role="tablist" aria-label="Pilih slide">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Tampilkan slide ${index + 1}: ${slide.alt}`}
              className={`hero-carousel__dot ${isActive ? 'hero-carousel__dot--active' : ''}`}
              onClick={() => setActiveIndex(index)}
            />
          );
        })}
      </div>
    </div>
  );
}
