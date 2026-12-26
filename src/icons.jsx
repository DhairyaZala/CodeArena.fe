import React from 'react'
const paths = {
  problems: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01', solve: 'M8 5l11 7-11 7z',
  interview: 'M21 12a8 8 0 01-12 7l-5 2 2-5a8 8 0 1115-4z', dashboard: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
  leaderboard: 'M6 20v-6M12 20V4M18 20V10', search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-5-5',
  sun: 'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M19 5l-1 1M6 18l-1 1', moon: 'M20 14A8 8 0 1110 4a7 7 0 0010 10z',
  out: 'M9 4H4v16h5M16 8l4 4-4 4M20 12H9', user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0'
}
export const Icon = ({ d }) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[d]} /></svg>
