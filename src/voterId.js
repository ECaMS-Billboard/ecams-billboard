// src/songs/voterId.js
// A random id kept in this browser, sent as the `x-voter-id` header so one vote per matchup is
// counted per browser instead of per IP address (many students share one campus IP).
// It is anonymous: the server stores only a salted hash of it.

const KEY = 'ecams-voter-id';
const VALID = /^[A-Za-z0-9_-]{16,64}$/;
let fallback = null; // used if localStorage is blocked (private mode)

function makeId() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export function getVoterId() {
  try {
    let id = localStorage.getItem(KEY);
    if (!id || !VALID.test(id)) {
      id = makeId();
      localStorage.setItem(KEY, id);
    }
    return id;
  } catch {
    fallback = fallback || makeId();
    return fallback;
  }
}

export const voterHeaders = () => ({ 'x-voter-id': getVoterId() });
