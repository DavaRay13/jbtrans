import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Quote } from 'lucide-react';
import PeekRating from './PeekRating';
import { CUSTOMER_REVIEWS, buildWhatsAppUrl } from '../data/travelData';
import { WhatsAppIcon } from './Icons';

gsap.registerPlugin(ScrollTrigger);

export default function ReviewsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.review-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const reviewWaUrl = buildWhatsAppUrl(
    'Halo Admin JBTRANS Travel, saya ingin pesan travel door-to-door. Mohon info jadwalnya.'
  );

  return (
    <section
      ref={sectionRef}
      id="ulasan"
      className="section relative overflow-hidden py-16 sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[-10%] h-80 w-80 rounded-full bg-[#D59E43]/10 blur-3xl sm:h-96 sm:w-96"
      />

      <div className="container relative">
        {/* Wide Editorial Header */}
        <div className="review-reveal max-w-4xl">
          <h2 className="text-[clamp(1.6rem,4.4vw,2.75rem)] leading-[1.15] font-extrabold tracking-[-0.025em] text-white">
            Cerita Nyaman Penumpang{' '}
            <span className="text-[#D59E43]">
              dari Jawa Barat ke Jabodetabek &amp; Bandara Soeta.
            </span>
          </h2>
          <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[#E2E8F0]/90 sm:mt-4 sm:text-base">
            Pengalaman perjalanan door-to-door bersama driver berpengalaman dan armada yang selalu
            terjaga kebersihannya.
          </p>
        </div>

        {/* Gapless Bento Grid (Row 1: 7+5, Row 2: 5+7) */}
        <div className="mt-8 grid grid-flow-dense grid-cols-1 gap-4 sm:mt-10 sm:gap-5 md:grid-cols-12 lg:mt-12">
          {CUSTOMER_REVIEWS.map((review) => {
            const spanClass = review.featured ? 'md:col-span-7' : 'md:col-span-5';
            return (
              <article
                key={review.id}
                className={`review-reveal group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_20px_44px_-18px_rgba(4,20,19,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D59E43] sm:p-6 ${spanClass}`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2">
                      <PeekRating
                        value={review.rating}
                        count={5}
                        shape="star"
                        activeColor="#f5b400"
                        idleColor="#d4d4d8"
                        size={15}
                        lift={0}
                        readOnly
                        ariaLabel={`Rating ${review.rating} dari 5 bintang`}
                        className="peek-rating--compact"
                      />
                      <span className="text-xs font-bold text-[#B37E29]">
                        {review.rating.toFixed(1)}
                      </span>
                    </div>

                    <span className="rounded-full border border-[#D59E43]/40 bg-[#D59E43]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#8C5F18]">
                      {review.service}
                    </span>
                  </div>

                  <Quote
                    size={22}
                    strokeWidth={1.7}
                    className="mt-4 text-[#D59E43]"
                    aria-hidden="true"
                  />

                  <blockquote className="mt-2 text-sm leading-relaxed text-[#1E293B] sm:text-[15.5px]">
                    “{review.quote}”
                  </blockquote>
                </div>

                <footer className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-4">
                  <div>
                    <div className="text-sm font-bold text-[#082B2A]">{review.name}</div>
                    <div className="text-xs text-slate-500">{review.city}</div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D4341]">
                    <MapPin size={13} className="shrink-0 text-[#D59E43]" />
                    {review.route}
                  </span>
                </footer>
              </article>
            );
          })}
        </div>

        {/* Action Strip */}
        <div className="review-reveal mt-8 flex flex-col items-stretch gap-3 sm:mt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#CBD5E1]/85 sm:text-sm">
            Ingin merasakan perjalanan door-to-door yang nyaman dan tepat waktu?
          </p>
          <a
            href={reviewWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--wa w-full justify-center sm:w-auto"
          >
            <WhatsAppIcon size={18} />
            Pesan Kursi via WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
