import { useEffect } from 'react';

import { type BatchCode } from '../data/landingData';

export interface SubmittedRegistration {
  name: string;
  phone: string;
  stream: string;
}

interface ThankYouModalProps {
  batchCode: BatchCode;
  registration: SubmittedRegistration | null;
  onClose: () => void;
}

export default function ThankYouModal({ batchCode, registration, onClose }: ThankYouModalProps) {
  useEffect(() => {
    if (!registration) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [registration, onClose]);

  if (!registration) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="thankyou-modal-title"
      onClick={onClose}
    >
      <div className="thankyou-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="thankyou-close-btn"
          aria-label="Close thank you modal"
          onClick={onClose}
        >
          ✕
        </button>

        {/* Gratitude Celebration Vector */}
        <div className="thankyou-vector-wrap" aria-hidden="true">
          <svg
            width="136"
            height="136"
            viewBox="0 0 136 136"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Soft outer halo */}
            <circle cx="68" cy="68" r="60" fill="#EFF6FF" />
            <circle
              cx="68"
              cy="68"
              r="50"
              fill="#E9F0FF"
              stroke="#A8D0FF"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            {/* Floating celebratory sparkles & confetti */}
            <path
              d="M24 38L26.2 43.2L31.4 45.4L26.2 47.6L24 52.8L21.8 47.6L16.6 45.4L21.8 43.2L24 38Z"
              fill="#FDC00F"
            />
            <path
              d="M112 30L113.7 34.1L117.8 35.8L113.7 37.5L112 41.6L110.3 37.5L106.2 35.8L110.3 34.1L112 30Z"
              fill="#0066FF"
            />
            <path
              d="M108 92L109.5 95.5L113 97L109.5 98.5L108 102L106.5 98.5L103 97L106.5 95.5L108 92Z"
              fill="#55BEFF"
            />
            <circle cx="31" cy="96" r="4" fill="#55BEFF" />
            <circle cx="96" cy="24" r="3" fill="#FDC00F" />
            <circle cx="42" cy="23" r="2.5" fill="#0066FF" />

            {/* Main badge */}
            <circle cx="68" cy="70" r="36" fill="url(#thankyouBadgeGrad)" />
            <circle cx="68" cy="70" r="31" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />

            {/* Checkmark */}
            <path
              d="M53.5 70.5L63.5 80.5L83.5 60.5"
              stroke="#FFFFFF"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Mini graduation cap accent on top of badge */}
            <g transform="translate(50, 17)">
              <path d="M18 0L36 8.5L18 17L0 8.5L18 0Z" fill="#001C44" />
              <path
                d="M8 12.2V19.5C8 21.8 12.5 24 18 24C23.5 24 28 21.8 28 19.5V12.2L18 17L8 12.2Z"
                fill="#08367E"
              />
              <path d="M33 10V19" stroke="#FDC00F" strokeWidth="2" strokeLinecap="round" />
              <circle cx="33" cy="20.5" r="2" fill="#FDC00F" />
            </g>

            <defs>
              <linearGradient
                id="thankyouBadgeGrad"
                x1="32"
                y1="34"
                x2="104"
                y2="106"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#0066FF" />
                <stop offset="1" stopColor="#025CD0" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="thankyou-copy">
          <h3 id="thankyou-modal-title" className="thankyou-title">
            Thank You for Registering!
          </h3>
          <p className="thankyou-subtitle">
            We appreciate your interest in the <strong>{batchCode} Batch</strong>,{' '}
            <strong>{registration.name}</strong>. Our academic team will reach out to you shortly
            with batch schedules and admission details.
          </p>
        </div>

        <div className="thankyou-summary">
          <div className="thankyou-summary-row">
            <span className="thankyou-summary-label">Student</span>
            <span className="thankyou-summary-val">{registration.name}</span>
          </div>
          <div className="thankyou-summary-row">
            <span className="thankyou-summary-label">Phone</span>
            <span className="thankyou-summary-val">+91 {registration.phone}</span>
          </div>
          <div className="thankyou-summary-row">
            <span className="thankyou-summary-label">Stream</span>
            <span className="thankyou-summary-val">{registration.stream}</span>
          </div>
        </div>

        <button type="button" className="booking-submit-btn" onClick={onClose}>
          Done
        </button>
      </div>
    </div>
  );
}
