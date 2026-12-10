// src/songs/NominateSong.jsx
// "Suggest a song" form for the Song of the Month bracket. Suggestions are reviewed by an
// admin before they can appear in a bracket.
//
//   <NominateSong />

import React, { useState } from 'react';
import { voterHeaders } from './voterId';

// CRA only exposes REACT_APP_* variables; mirror how your other pages build the API URL.
const API_BASE = (process.env.REACT_APP_API_BASE_URL || '').replace(/\/$/, '');

const field =
  'w-full rounded-md border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-white';

export default function NominateSong() {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [state, setState] = useState({ phase: 'idle', message: '' }); // idle | sending | done | error

  async function submit(e) {
    e.preventDefault();
    if (state.phase === 'sending') return;
    setState({ phase: 'sending', message: '' });
    try {
      const res = await fetch(`${API_BASE}/api/bracket/songs/nominate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...voterHeaders() },
        body: JSON.stringify({ title, artist }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
      setTitle('');
      setArtist('');
      setState({ phase: 'done', message: data.message });
    } catch (err) {
      setState({ phase: 'error', message: err.message === 'Failed to fetch' ? 'Couldn’t reach the server. Check your connection and try again.' : err.message });
    }
  }

  return (
    <form onSubmit={submit} className="max-w-md space-y-3 text-neutral-100" aria-labelledby="nominate-h">
      <div>
        <h3 id="nominate-h" className="text-base font-semibold">Suggest a song</h3>
        <p className="text-sm text-neutral-400">The most-suggested songs go into the next Song of the Month bracket.</p>
      </div>
      <div>
        <label htmlFor="nom-title" className="mb-1 block text-sm text-neutral-300">Song title</label>
        <input id="nom-title" className={field} value={title} maxLength={100} required autoComplete="off" onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div>
        <label htmlFor="nom-artist" className="mb-1 block text-sm text-neutral-300">Artist</label>
        <input id="nom-artist" className={field} value={artist} maxLength={100} required autoComplete="off" onChange={(e) => setArtist(e.target.value)} />
      </div>
      <button
        type="submit"
        disabled={state.phase === 'sending'}
        className="rounded-md bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        {state.phase === 'sending' ? 'Sending…' : 'Suggest song'}
      </button>
      <p role="status" aria-live="polite" className={`min-h-5 text-sm ${state.phase === 'error' ? 'text-red-400' : 'text-neutral-300'}`}>
        {state.message}
      </p>
    </form>
  );
}
