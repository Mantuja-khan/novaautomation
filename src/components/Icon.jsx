const paths = {
  arrow: <path d="M4 12h15M13 6l6 6-6 6" />,
  play: <path d="M7 4l12 8-12 8z" />,
  search: <><circle cx="10" cy="10" r="7" /><path d="M15 15l6 6" /></>,
  chat: <path d="M12 3a9 8 0 1 1-4 15l-5 2 2-4a8 8 0 0 1 7-13zM8 11h.1M12 11h.1M16 11h.1" />,
  linkedin: <path fill="currentColor" stroke="none" d="M2 8h4v12H2zM4 2a2.3 2.3 0 1 1 0 4.6A2.3 2.3 0 0 1 4 2M9 8h4v2c1-3 8-3 8 3v7h-4v-7c0-2-4-2-4 0v7H9z" />,
  youtube: <><rect fill="currentColor" stroke="none" x="1" y="4" width="22" height="16" rx="4" /><path fill="#fff" stroke="none" d="M10 9l6 3-6 3z" /></>,
  x: <><path fill="currentColor" stroke="none" d="M3 3h5l13 18h-5z" /><path d="M20 3L4 21" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r=".6" /></>,
  facebook: <path fill="currentColor" stroke="none" d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />,
  whatsapp: <path fill="currentColor" stroke="none" d="M12.03 2C6.5 2 2 6.4 2 11.83c0 1.91.57 3.77 1.65 5.36L2.54 22l4.9-1.26A10.1 10.1 0 0 0 12.03 21.66C17.56 21.66 22 17.26 22 11.83S17.56 2 12.03 2zm0 17.7c-1.6 0-3.16-.44-4.51-1.28l-.32-.2-2.92.75.78-2.83-.21-.34A8.03 8.03 0 0 1 3.9 11.83c0-4.4 3.66-7.98 8.13-7.98 4.48 0 8.13 3.58 8.13 7.98s-3.65 7.98-8.13 7.98zm4.46-5.98c-.24-.12-1.44-.7-1.67-.78-.22-.08-.39-.12-.55.12-.17.24-.64.78-.79.95-.14.16-.29.18-.53.06-.24-.12-1.03-.37-1.97-1.19-.73-.64-1.22-1.42-1.36-1.67-.15-.24-.02-.37.1-.49.11-.11.24-.29.36-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.32-.76-1.81-.2-.47-.4-.41-.55-.42h-.48c-.17 0-.43.06-.66.31-.22.24-.86.82-.86 2.01 0 1.19.88 2.34 1 2.5.13.16 1.73 2.61 4.2 3.66.59.25 1.05.4 1.4.51.59.19 1.13.16 1.55.1.48-.07 1.45-.58 1.65-1.14.21-.56.21-1.04.14-1.14-.06-.1-.22-.16-.47-.28z" />,
}

const bigPaths = {
  gauge: <><path d="M9 38a18 18 0 1 1 30 0M24 30l8-9M24 8v4M8 25h4M36 25h4" /><circle cx="23" cy="32" r="3" /></>,
  weight: <><path d="M13 17h22l6 25H7z" /><circle cx="24" cy="12" r="5" /></>,
  reach: <path d="M10 43h19M15 43V9h7v34M15 9h17M22 15h10M36 7c4 0 7 2 7 5s-3 5-7 5-4-2-4-5 0-5 4-5z" />,
  cube: <path d="M24 4l18 10v20L24 44 6 34V14zM24 14l9 5v10l-9 5-9-5V19zM15 19l9 5 9-5M24 24v10" />,
  target: <><circle cx="24" cy="24" r="14" /><circle cx="24" cy="24" r="2" /><path d="M24 4v12M24 32v12M4 24h12M32 24h12" /></>,
  leaf: <path d="M5 43l10-10M15 33V14q0-7 8-8h19v19q-1 14-15 14H21zM15 33l8-8V6M23 25h19" />,
}

export default function Icon({ name, className = '' }) {
  const big = name in bigPaths
  return (
    <svg className={`icon ${className}`} viewBox={big ? '0 0 48 48' : '0 0 24 24'} aria-hidden="true">
      {big ? bigPaths[name] : paths[name]}
    </svg>
  )
}
