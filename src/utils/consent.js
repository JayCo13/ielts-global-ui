// Consent to the Terms of Use + Personal Data Protection Policy (2026-12-11,
// Vietnam Law 91/2025/QH15 + Decree 356/2025/ND-CP).
//
// The box is never pre-ticked. After the account exists we POST /student/consent so the
// backend keeps proof of when / how / which policy version the user agreed to.
// Google sign-in leaves the site, so the tick is parked in sessionStorage and sent from
// /auth-callback once the token comes back.
import API_BASE from '../config/api';

// Bump this when the privacy policy changes in a way users must agree to again.
export const POLICY_VERSION = '2026-12-11';

const PENDING_KEY = 'pendingConsent';
const LOCAL_KEY = 'privacyConsentVersion';

export const hasLocalConsent = () => {
  try { return localStorage.getItem(LOCAL_KEY) === POLICY_VERSION; } catch (e) { return false; }
};

const rememberLocally = () => {
  try { localStorage.setItem(LOCAL_KEY, POLICY_VERSION); } catch (e) { /* ignore */ }
};

export const recordConsent = async (token, method = 'register') => {
  rememberLocally();
  if (!token) return false;
  try {
    const res = await fetch(`${API_BASE}/student/consent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ policy_version: POLICY_VERSION, method, age_confirmed: true }),
    });
    return res.ok;
  } catch (e) {
    return false;
  }
};

// Called right before redirecting to Google.
export const markPendingGoogleConsent = () => {
  try {
    sessionStorage.setItem(PENDING_KEY, JSON.stringify({ version: POLICY_VERSION, at: Date.now() }));
  } catch (e) { /* ignore */ }
};

// Called from /auth-callback once the Google token is stored.
export const flushPendingConsent = async (token) => {
  let pending = null;
  try { pending = JSON.parse(sessionStorage.getItem(PENDING_KEY) || 'null'); } catch (e) { pending = null; }
  if (!pending) return;
  const ok = await recordConsent(token, 'google');
  if (ok) {
    try { sessionStorage.removeItem(PENDING_KEY); } catch (e) { /* ignore */ }
  }
};
