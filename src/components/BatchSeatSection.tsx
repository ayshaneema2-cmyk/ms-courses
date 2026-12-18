import { useState, useRef, useEffect, type FormEvent } from 'react';
import checkCircle from '../assets/check-circle.svg';
import arrowDownDark from '../assets/arrow-down-dark.svg';
import { BATCH_CONFIGS, getStreamOptions, type BatchCourse } from '../data/landingData';
import ThankYouModal, { type SubmittedRegistration } from './ThankYouModal';

const HIGHLIGHTS = ['Offline Classes', 'Expert Teachers', 'Exam - Focused'];

const GOOGLE_FORM_ACTION_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSe2SIDD-tD0CGNi7P_IEkT5XpJWbCwxbG7S9ODtzFLHVWRw-g/formResponse';

const GOOGLE_FORM_ENTRIES = {
  name: 'entry.930946912',
  phone: 'entry.7491283',
  stream: 'entry.1942884546',
} as const;

export interface BatchSeatSectionProps {
  batch: BatchCourse;
  stream: string;
  onStreamChange: (stream: string) => void;
}

export default function BatchSeatSection({ batch, stream, onStreamChange }: BatchSeatSectionProps) {
  const { code: batchCode, gradeLabel } = BATCH_CONFIGS[batch];
  const streamOptions = getStreamOptions(batch);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [activeField, setActiveField] = useState<'name' | 'phone' | 'stream' | null>(null);
  const [streamOpen, setStreamOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState<SubmittedRegistration | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const streamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (streamRef.current && !streamRef.current.contains(e.target as Node)) {
        setStreamOpen(false);
        setActiveField((prev) => (prev === 'stream' ? null : prev));
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setStreamOpen(false);
        setActiveField((prev) => (prev === 'stream' ? null : prev));
      }
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const focusBookingForm = () => {
    const el = document.getElementById('book-seat');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setTimeout(() => nameInputRef.current?.focus(), 350);
  };

  const scrollToBatches = () => {
    const el = document.getElementById('batches');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePhoneChange = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 10);
    setPhone(digits);
    setSubmittedInfo(null);
    setErrorMsg('');
  };

  const formatPhoneDisplay = (digits: string) => {
    const p1 = digits.slice(0, 3);
    const p2 = digits.slice(3, 6);
    const p3 = digits.slice(6, 10);
    return [p1, p2, p3].filter(Boolean).join(' ');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrorMsg('Please enter the student name.');
      nameInputRef.current?.focus();
      return;
    }
    if (phone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!stream) {
      setErrorMsg('Please select your stream.');
      setStreamOpen(true);
      setActiveField('stream');
      return;
    }

    setErrorMsg('');
    setSubmittedInfo(null);
    setSubmitting(true);

    try {
      const body = new URLSearchParams();
      body.append(GOOGLE_FORM_ENTRIES.name, trimmedName);
      body.append(GOOGLE_FORM_ENTRIES.phone, phone);
      body.append(GOOGLE_FORM_ENTRIES.stream, stream);

      await fetch(GOOGLE_FORM_ACTION_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        },
        body: body.toString(),
      });

      setSubmittedInfo({
        name: trimmedName,
        phone: formatPhoneDisplay(phone),
        stream,
      });
      setName('');
      setPhone('');
      onStreamChange(batch === 'rms' ? 'SSLC' : '');
      setActiveField(null);
    } catch {
      setErrorMsg('Unable to submit right now. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="ams-batch" className="batch-seat-section" data-node-id="84:3854">
      <div className="batch-seat-container">
        {/* Left Hero Column */}
        <div className="batch-left-col" data-node-id="84:3855">
          <div className="batch-heading-group" data-node-id="84:3856">
            <h2 className="batch-title" data-node-id="84:3857">
              <span className="batch-title-accent">{batch === 'junior' ? 'FMS, LMS & DMS BATCHES' : `${batchCode} BATCH`}</span>
              <span className="batch-title-dark">Master {gradeLabel} with Confidence</span>
            </h2>
            <p className="batch-description" data-node-id="84:3858">
              Concept-focused learning, expert guidance, and exam-ready preparation designed to
              help you achieve your academic goals by MS Solutions.
            </p>
          </div>

          <div className="batch-cta-group" data-node-id="84:3859">
            <div className="batch-btn-row" data-node-id="84:3860">
              <button
                type="button"
                className="btn-primary-pill"
                onClick={focusBookingForm}
              >
                Join MS Coaching Center
              </button>
              <button
                type="button"
                className="btn-outline-pill"
                onClick={scrollToBatches}
              >
                Explore Classes
              </button>
            </div>

            <div className="batch-highlights" data-node-id="84:3863">
              {HIGHLIGHTS.map((label) => (
                <div key={label} className="batch-highlight-item">
                  <img src={checkCircle} alt="" width={24} height={24} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Form Card */}
        <div id="book-seat" className="booking-card" data-node-id="84:3867">
          <h3 className="booking-card-title" data-node-id="84:3869">
            Book Your Seat
          </h3>

          <form className="booking-form" onSubmit={handleSubmit} noValidate>
            <div className="booking-fields" data-node-id="84:3872">
              {/* Name */}
              <div className="form-field" data-node-id="84:3873">
                <label
                  htmlFor="student-name"
                  className={`form-label ${activeField === 'name' ? 'is-focused' : ''}`}
                >
                  <span>Name </span>
                  <span className="required-star">*</span>
                </label>
                <div className={`form-input-box ${activeField === 'name' ? 'is-focused' : ''}`}>
                  <input
                    ref={nameInputRef}
                    id="student-name"
                    type="text"
                    placeholder="Student Name"
                    value={name}
                    onFocus={() => setActiveField('name')}
                    onBlur={() => setActiveField((prev) => (prev === 'name' ? null : prev))}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSubmittedInfo(null);
                      setErrorMsg('');
                    }}
                    className="form-text-input"
                  />
                </div>
              </div>

              {/* Phone number */}
              <div className="form-field" data-node-id="84:3874">
                <label
                  htmlFor="student-phone"
                  className={`form-label ${activeField === 'phone' ? 'is-focused' : ''}`}
                >
                  <span>Phone number </span>
                  <span className="required-star">*</span>
                </label>
                <div
                  className={`form-input-box form-phone-box ${
                    activeField === 'phone' ? 'is-focused' : ''
                  }`}
                >
                  <span className="phone-prefix">+91</span>
                  <input
                    id="student-phone"
                    type="tel"
                    inputMode="numeric"
                    placeholder="000   000   000"
                    value={formatPhoneDisplay(phone)}
                    onFocus={() => setActiveField('phone')}
                    onBlur={() => setActiveField((prev) => (prev === 'phone' ? null : prev))}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    className="form-text-input form-phone-input"
                  />
                </div>
              </div>

              {/* Stream */}
              <div className="form-field" ref={streamRef} data-node-id="84:3875">
                <span className={`form-label ${activeField === 'stream' ? 'is-focused' : ''}`}>
                  Stream *
                </span>
                {batch === 'rms' ? (
                  <div className="form-input-box" aria-label="Stream: SSLC">
                    <span className="select-value">SSLC</span>
                  </div>
                ) : <div className="stream-select-wrap">
                  <button
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={streamOpen}
                    onClick={() => {
                      setActiveField('stream');
                      setStreamOpen((prev) => !prev);
                    }}
                    className={`form-input-box form-select-trigger ${
                      activeField === 'stream' || streamOpen ? 'is-focused' : ''
                    }`}
                  >
                    <span className={stream ? 'select-value' : 'select-placeholder'}>
                      {stream || 'Select stream'}
                    </span>
                    <img
                      src={arrowDownDark}
                      alt=""
                      width={24}
                      height={24}
                      className={`select-arrow ${streamOpen ? 'is-rotated' : ''}`}
                    />
                  </button>

                  {streamOpen && (
                    <ul className="stream-dropdown" role="listbox">
                      {streamOptions.map((option) => (
                        <li key={option}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={stream === option}
                            className={`stream-option ${stream === option ? 'is-selected' : ''}`}
                            onClick={() => {
                              onStreamChange(option);
                              setStreamOpen(false);
                              setActiveField(null);
                              setSubmittedInfo(null);
                              setErrorMsg('');
                            }}
                          >
                            {option}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>}
              </div>
            </div>

            {errorMsg && (
              <p className="booking-feedback booking-feedback-error" role="alert">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="booking-submit-btn"
              disabled={submitting}
              data-node-id="84:3876"
            >
              {submitting ? 'Submitting...' : 'Register Now'}
            </button>
          </form>
        </div>
      </div>

      <ThankYouModal
        batchCode={batchCode}
        registration={submittedInfo}
        onClose={() => setSubmittedInfo(null)}
      />
    </section>
  );
}
