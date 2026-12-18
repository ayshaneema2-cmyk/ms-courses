import { useState } from 'react';
import faqArrowDown from '../assets/faq-arrow-down.svg';
import faqArrowUp from '../assets/faq-arrow-up.svg';
import { getFaqItems, type BatchCourse } from '../data/landingData';

interface FaqSectionProps {
  batch: BatchCourse;
}

export default function FaqSection({ batch }: FaqSectionProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const faqItems = getFaqItems(batch);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="faq" className="faq-section" data-node-id="84:3918">
      <div className="section-container">
        <div className="section-header" data-node-id="84:3919">
          <h2 className="section-title" data-node-id="84:3920">
            FAQ
          </h2>
          <p className="section-subtitle section-subtitle--wide" data-node-id="84:3921">
            Frequently asked questions about us.
          </p>
        </div>

        <div className="faq-list" data-node-id="84:3922">
          {faqItems.map((item) => {
            const isOpen = Boolean(openIds[item.id]);
            return (
              <div key={item.id} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-panel`}
                  onClick={() => toggleItem(item.id)}
                >
                  <div className="faq-text-col">
                    <span className="faq-question">{item.question}</span>
                    {isOpen && (
                      <span id={`${item.id}-panel`} className="faq-answer">
                        {item.answer}
                      </span>
                    )}
                  </div>
                  <img
                    src={isOpen ? faqArrowUp : faqArrowDown}
                    alt=""
                    width={24}
                    height={24}
                    className="faq-icon"
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
