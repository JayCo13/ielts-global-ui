import React from 'react';

// Consent box required at sign-up (Vietnam Law 91/2025/QH15): never pre-ticked, and both
// documents open in a new tab so the user can read them without losing the form.
const linkCls = 'text-[#0096b1] font-medium underline underline-offset-2 hover:text-[#007a90]';

// compact: smaller type for the sign-up form, where height matters.
const textCls = (compact) => (compact ? 'text-[13px] leading-snug' : 'text-sm leading-relaxed');

const ConsentCheckbox = ({ checked, onChange, error, id = 'privacy-consent', compact = false }) => (
  <div>
    <label htmlFor={id} className={`flex items-start ${compact ? 'gap-2.5' : 'gap-3'} cursor-pointer select-none`}>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 text-lime-600 focus:ring-lime-500 cursor-pointer"
        aria-invalid={!!error}
      />
      <span className={`${textCls(compact)} text-gray-700`}>
        I have read and agree to the{' '}
        <a href="/comp-policy" target="_blank" rel="noopener noreferrer" className={linkCls}>Terms of Use</a>
        {' '}and the{' '}
        <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className={linkCls}>Personal Data Protection Policy</a>
        {' '}of ieltscomputertest.com, and I confirm that I am at least 16 years old (or have the consent of my parent or legal guardian).
      </span>
    </label>
    {error && <p className={`text-red-500 ${compact ? 'text-xs' : 'text-sm'} mt-1 ml-7`}>{error}</p>}
  </div>
);

// Optional second box: promotional email. Never pre-ticked and never required — the
// account is created either way; without it the user only gets service emails.
export const MarketingConsentCheckbox = ({ checked, onChange, id = 'marketing-consent', label, compact = false }) => (
  <label htmlFor={id} className={`flex items-start ${compact ? 'gap-2.5' : 'gap-3'} cursor-pointer select-none`}>
    <input
      id={id}
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 text-lime-600 focus:ring-lime-500 cursor-pointer"
    />
    <span className={`${textCls(compact)} text-gray-700`}>
      {label || 'I agree to receive emails from ieltscomputertest.com about new products, new features, special offers and other promotional news.'}
    </span>
  </label>
);

export default ConsentCheckbox;
