import { useRef, useState } from 'react';
import { FAQS, STEPS } from '../data/travelData';

export default function HowToOrder() {
  const [activeStep, setActiveStep] = useState(0);
  const stepsGridRef = useRef(null);

  const handleStepsScroll = () => {
    const container = stepsGridRef.current;
    if (!container) return;

    const cards = container.querySelectorAll('.step-card');
    if (!cards.length) return;

    const containerLeft = container.getBoundingClientRect().left;
    let closestIdx = 0;
    let minDistance = Infinity;

    cards.forEach((card, index) => {
      const distance = Math.abs(card.getBoundingClientRect().left - containerLeft);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = index;
      }
    });

    setActiveStep(closestIdx);
  };

  const scrollToStep = (index) => {
    const container = stepsGridRef.current;
    const targetCard = container?.querySelectorAll('.step-card')[index];
    if (!targetCard) return;

    targetCard.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'start',
    });
  };

  return (
    <section id="cara-pesan" className="section section--tinted">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">3 Langkah Praktis Pesan Travel</h2>
          <p className="section-desc">
            Tanpa aplikasi tambahan dan tanpa ribet. Cukup melalui WhatsApp, kursi perjalanan Anda
            langsung terjadwal.
          </p>
        </div>

        <div
          ref={stepsGridRef}
          className="steps-grid"
          onScroll={handleStepsScroll}
        >
          {STEPS.map((step) => (
            <article key={step.badge} className="step-card">
              <span className="step-card__badge">{step.badge}</span>
              <h3 className="step-card__title">{step.title}</h3>
              <p className="step-card__desc">{step.desc}</p>
            </article>
          ))}
        </div>

        <div className="steps-dots" role="tablist" aria-label="Navigasi langkah pemesanan">
          {STEPS.map((step, index) => (
            <button
              key={step.badge}
              type="button"
              role="tab"
              aria-selected={activeStep === index}
              aria-label={`Langkah ${step.badge}: ${step.title}`}
              className={`steps-dot${activeStep === index ? ' steps-dot--active' : ''}`}
              onClick={() => scrollToStep(index)}
            />
          ))}
        </div>

        <div className="faq-wrapper">
          <h3 className="faq-title">Pertanyaan yang Sering Diajukan</h3>
          <div className="faq-list">
            {FAQS.map((faq) => (
              <details key={faq.id} className="faq-item" open={faq.defaultOpen}>
                <summary>{faq.question}</summary>
                <div className="faq-item__content">{faq.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
