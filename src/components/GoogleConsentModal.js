import React, { useEffect, useState } from 'react';
import ConsentCheckbox, { MarketingConsentCheckbox } from './ConsentCheckbox';

// Shown before redirecting to Google, so no Google account data is collected before the
// user has agreed to the policy and confirmed their age. The box starts unticked every time.
const GoogleConsentModal = ({ isOpen, onClose, onContinue }) => {
  const [checked, setChecked] = useState(false);
  const [marketing, setMarketing] = useState(false); // optional
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) { setChecked(false); setMarketing(false); setError(''); }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleContinue = () => {
    if (!checked) {
      setError('Please tick the box to continue with Google.');
      return;
    }
    onContinue(marketing);
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/50" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="google-consent-title"
        className="bg-white rounded-xl shadow-xl w-full max-w-md p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="google-consent-title" className="text-lg font-semibold text-gray-900">Continue with Google</h2>
        <p className="text-sm text-gray-600 mt-2">
          Before we create or open your account with Google, please confirm the following.
        </p>
        <div className="mt-4">
          <ConsentCheckbox id="google-privacy-consent" checked={checked} onChange={(v) => { setChecked(v); if (v) setError(''); }} error={error} />
        </div>
        <div className="mt-3">
          <MarketingConsentCheckbox id="google-marketing-consent" checked={marketing} onChange={setMarketing} />
        </div>
        <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="py-2.5 px-4 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleContinue}
            className={`py-2.5 px-4 rounded-lg text-white font-medium transition-colors ${checked ? 'bg-lime-500 hover:bg-lime-600' : 'bg-lime-500/60 cursor-not-allowed'}`}
          >
            Continue with Google
          </button>
        </div>
      </div>
    </div>
  );
};

export default GoogleConsentModal;
