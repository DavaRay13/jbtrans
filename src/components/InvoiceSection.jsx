import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Building2,
  CheckCircle2,
  FileCheck2,
  ImagePlus,
  Printer,
  Send,
  Sparkles,
} from 'lucide-react';
import PixelTransition from './PixelTransition';
import { buildWhatsAppUrl } from '../data/travelData';
import { WhatsAppIcon } from './Icons';

gsap.registerPlugin(ScrollTrigger);

// Isi 2 path gambar di sini nanti saat asset sudah siap:
// 1. INVOICE_IMAGE -> tampil pertama kali sebelum di-hover
// 2. KWITANSI_IMAGE -> tampil saat kartu di-hover (atau di-tap di mobile)
const INVOICE_IMAGE = '/images/invoice-resmi.png';
const KWITANSI_IMAGE = '/images/kwitansi-resmi.jpg';

const INVOICE_HIGHLIGHTS = [
  {
    icon: Printer,
    title: 'Bisa Cetak Fisik & Kirim Digital (PDF / WA)',
    desc: 'Butuh invoice sebelum berangkat atau kwitansi cetak setelah tiba? Tim admin kami siap cetak dan kirim dokumen resmi sesuai kebutuhan Anda.',
  },
  {
    icon: FileCheck2,
    title: 'Format Lengkap & Sah untuk Reimburse Kantor',
    desc: 'Mencantumkan nama penumpang/instansi, rute perjalanan, tanggal, armada, nominal tarif, serta identitas & stempel resmi JBTRANS Travel.',
  },
  {
    icon: Building2,
    title: 'Mendukung Perjalanan Dinas & Korporasi',
    desc: 'Melayani pemesanan reguler, carter drop bandara, hingga rombongan perusahaan yang membutuhkan administrasi keuangan resmi.',
  },
];

function DocumentPlaceholder({ title, badge, hint, variant = 'invoice' }) {
  const isInvoice = variant === 'invoice';
  return (
    <div
      className={`flex h-full w-full flex-col justify-between p-5 sm:p-6 ${
        isInvoice
          ? 'bg-gradient-to-br from-[#0F4946] via-[#093230] to-[#062120]'
          : 'bg-gradient-to-br from-[#174E45] via-[#0C3631] to-[#072320]'
      }`}
    >
      <div className="flex items-start justify-between border-b border-white/15 pb-3.5">
        <div className="space-y-1.5">
          <span className="inline-block rounded-full border border-[#D59E43]/40 bg-[#D59E43]/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#D59E43] uppercase">
            {badge}
          </span>
          <div className="h-2 w-32 rounded-full bg-white/25" />
        </div>
        <div className="rounded-lg border border-[#D59E43]/45 bg-black/25 px-2.5 py-1 text-[11px] font-extrabold tracking-widest text-[#D59E43]">
          {isInvoice ? 'INVOICE' : 'KWITANSI'}
        </div>
      </div>

      <div className="my-auto flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#D59E43]/45 bg-black/20 px-4 py-7 text-center">
        <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D59E43]/35 bg-[#D59E43]/15 text-[#D59E43]">
          <ImagePlus size={26} strokeWidth={1.6} />
        </span>
        <p className="text-sm font-bold tracking-wide text-white uppercase sm:text-base">
          {title}
        </p>
        <p className="mt-1.5 max-w-[240px] text-xs leading-relaxed text-[#CBD5E1]/85">
          {hint}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-white/15 pt-3.5 text-[11px] text-[#CBD5E1]">
        <span>JBTRANS Official Document</span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#D59E43]">
          <Send size={11} />
          Siap Cetak &amp; PDF
        </span>
      </div>
    </div>
  );
}

export default function InvoiceSection() {
  const [isKwitansiActive, setIsKwitansiActive] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.invoice-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.invoice-showcase', {
        scale: 0.94,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.invoice-showcase',
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const invoiceWaUrl = buildWhatsAppUrl(
    'Halo Admin JBTRANS Travel, saya ingin pesan travel dan butuh cetak *Invoice / Kwitansi resmi*. Mohon dibantu.'
  );

  return (
    <section
      ref={sectionRef}
      id="kwitansi-invoice"
      className="section relative overflow-hidden py-16 sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-80 w-80 rounded-full bg-[#D59E43]/12 blur-3xl sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[-12%] h-72 w-72 rounded-full bg-[#135451]/35 blur-3xl"
      />

      <div className="container relative">
        {/* Wide Editorial Header */}
        <div className="invoice-reveal max-w-4xl">
          <h2 className="text-[clamp(1.6rem,4.6vw,2.75rem)] leading-[1.15] font-extrabold tracking-[-0.025em] text-white">
            Perjalanan Dinas atau Reimburse Kantor?{' '}
            <span className="text-[#D59E43]">
              JBTRANS Siap Cetak Invoice &amp; Kwitansi Resmi.
            </span>
          </h2>

          <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[#E2E8F0]/90 sm:mt-4 sm:text-base">
            Setiap pemesanan reguler maupun carter armada dapat langsung diterbitkan{' '}
            <strong className="text-white">Invoice</strong> dan{' '}
            <strong className="text-white">Kwitansi Resmi</strong>—siap cetak fisik maupun format
            PDF/digital untuk klaim kantor dan laporan keuangan Anda.
          </p>
        </div>

        {/* Gapless Asymmetric Grid: Mobile-first stacked, Desktop 7/5 split */}
        <div className="mt-8 grid grid-flow-dense grid-cols-1 items-center gap-8 sm:mt-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          {/* Document Showcase: First visually on mobile for immediate proof */}
          <div className="invoice-showcase order-1 lg:order-2 lg:col-span-5">
            <div className="group mx-auto flex w-full max-w-[340px] flex-col items-center sm:max-w-[400px] lg:max-w-none">
              <div className="mb-3 flex w-full max-w-[400px] items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1 rounded-full border border-[#D59E43]/30 bg-[#082B2A] p-1 text-[11px] font-semibold sm:text-xs">
                  <span
                    className={`rounded-full px-3 py-1 transition-colors ${
                      !isKwitansiActive
                        ? 'bg-[#D59E43] text-[#082B2A]'
                        : 'text-[#CBD5E1]'
                    }`}
                  >
                    Invoice Resmi
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 transition-colors ${
                      isKwitansiActive
                        ? 'bg-[#D59E43] text-[#082B2A]'
                        : 'text-[#CBD5E1]'
                    }`}
                  >
                    Kwitansi Lunas
                  </span>
                </div>

                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#D59E43]">
                  <Sparkles size={13} />
                  <span className="sm:hidden">Ketuk kartu</span>
                  <span className="hidden sm:inline">Hover / Ketuk</span>
                </span>
              </div>

              <div className="w-full max-w-[400px] transition-transform duration-500 ease-out group-hover:-translate-y-1">
                <PixelTransition
                  firstContent={
                    INVOICE_IMAGE ? (
                      <img
                        src={INVOICE_IMAGE}
                        alt="Contoh Invoice Resmi JBTRANS Travel"
                        className="h-full w-full bg-white object-contain"
                      />
                    ) : (
                      <DocumentPlaceholder
                        variant="invoice"
                        badge="Invoice Resmi"
                        title="Contoh Invoice Resmi"
                        hint="Isi INVOICE_IMAGE untuk menampilkan foto contoh Invoice resmi JBTRANS."
                      />
                    )
                  }
                  secondContent={
                    KWITANSI_IMAGE ? (
                      <img
                        src={KWITANSI_IMAGE}
                        alt="Contoh Kwitansi Resmi JBTRANS Travel"
                        className="h-full w-full bg-white object-contain"
                      />
                    ) : (
                      <DocumentPlaceholder
                        variant="kwitansi"
                        badge="Kwitansi Lunas"
                        title="Contoh Kwitansi Resmi"
                        hint="Isi KWITANSI_IMAGE untuk menampilkan foto contoh Kwitansi resmi JBTRANS."
                      />
                    )
                  }
                  pixelColor="#D59E43"
                  mosaic={0.35}
                  gridSize={10}
                  pixelShape="rounded"
                  gap={2}
                  pattern="ripple"
                  pixelAnimation="pop"
                  randomness={0.35}
                  animationStepDuration={0.35}
                  trigger="hover"
                  once={false}
                  onActiveChange={setIsKwitansiActive}
                  aspectRatio="115%"
                  className="w-full border border-[#D59E43]/40 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.65)]"
                  style={{ width: '100%', maxWidth: 400 }}
                />
              </div>

              <p className="mt-3 text-center text-xs text-[#CBD5E1]/85">
                <span className="sm:hidden">Ketuk kartu di atas untuk melihat</span>
                <span className="hidden sm:inline">Arahkan kursor pada kartu di atas untuk melihat</span>{' '}
                <strong className="text-[#D59E43]">Invoice ↔ Kwitansi</strong>.
              </p>
            </div>
          </div>

          {/* Highlights & Mobile-Friendly Full-Width CTA */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="space-y-3 sm:space-y-4">
              {INVOICE_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="invoice-reveal group flex items-start gap-3.5 rounded-2xl border border-[#D59E43]/20 bg-[#0A3533]/80 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D59E43]/45 sm:gap-4 sm:p-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D59E43]/35 bg-[#D59E43]/15 text-[#D59E43] transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10">
                      <Icon size={18} strokeWidth={1.9} />
                    </span>
                    <div>
                      <h3 className="text-[14.5px] font-bold text-white sm:text-base">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="invoice-reveal mt-6 flex flex-col items-stretch gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href={invoiceWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--wa w-full justify-center sm:w-auto"
              >
                <WhatsAppIcon size={19} />
                Pesan &amp; Minta Invoice / Kwitansi
              </a>
              <span className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#CBD5E1] sm:justify-start">
                <CheckCircle2 size={15} className="shrink-0 text-[#D59E43]" />
                Gratis penerbitan Invoice &amp; Kwitansi resmi
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
