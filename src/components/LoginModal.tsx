import { useState, type FormEvent } from 'react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!phoneOrEmail.trim() || !password.trim()) {
      setMessage('Please enter both your student ID/phone and password.');
      return;
    }
    setMessage('Student portal login request submitted. Redirecting to MS Solutions App...');
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 id="login-modal-title" className="modal-title">
            Student Login
          </h3>
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close login modal"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="login-id" className="form-label">
              Phone Number or Email <span className="required-star">*</span>
            </label>
            <div className="form-input-box">
              <input
                id="login-id"
                type="text"
                placeholder="Enter phone or email"
                value={phoneOrEmail}
                onChange={(e) => {
                  setPhoneOrEmail(e.target.value);
                  setMessage('');
                }}
                className="form-text-input"
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="login-password" className="form-label">
              Password <span className="required-star">*</span>
            </label>
            <div className="form-input-box">
              <input
                id="login-password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setMessage('');
                }}
                className="form-text-input"
              />
            </div>
          </div>

          {message && <p className="modal-feedback">{message}</p>}

          <button type="submit" className="booking-submit-btn">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
