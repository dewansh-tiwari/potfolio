/**
 * Crisp inline brand SVG logos for programming languages, frontend tools,
 * databases, and developer tooling (zero external network requests).
 */
export function getBrandLogo(skillName) {
  switch (skillName) {
    case 'C++':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            fill="#00599C"
            d="M12 2 3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2Z"
          />
          <path
            fill="#004482"
            d="M12 12l8.5 5.1V6.9L12 12Zm0 0L3.5 17.1 12 22l8.5-4.9L12 12Z"
          />
          <path
            fill="#FFFFFF"
            d="M10.4 15.6c-2 0-3.6-1.6-3.6-3.6s1.6-3.6 3.6-3.6c1.3 0 2.5.7 3.1 1.8l-1.5.9c-.3-.6-.9-.9-1.6-.9-1 0-1.8.8-1.8 1.8s.8 1.8 1.8 1.8c.7 0 1.3-.4 1.6-.9l1.5.9c-.6 1.1-1.8 1.8-3.1 1.8Z"
          />
          <path
            fill="#FFFFFF"
            d="M14.8 11.4v.6h.6v.6h-.6v.6h-.6v-.6h-.6V12h.6v-.6h.6Zm2.5 0v.6h.6v.6h-.6v.6h-.6v-.6h-.6V12h.6v-.6h.6Z"
          />
        </svg>
      );

    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 rounded-[3px]" aria-hidden="true">
          <rect width="24" height="24" rx="3" fill="#F7DF1E" />
          <path
            fill="#111827"
            d="M6.8 17.4c.5.8 1.1 1.4 2.1 1.4 1 0 1.6-.4 1.6-2v-6.5h2v6.6c0 2.4-1.4 3.5-3.5 3.5-1.8 0-2.9-.9-3.5-2.1l1.3-.9Zm7.2-.2c.6.9 1.3 1.6 2.6 1.6 1.1 0 1.8-.5 1.8-1.3 0-.9-.7-1.2-1.9-1.7l-.7-.3c-1.9-.8-3.1-1.8-3.1-3.8 0-1.9 1.4-3.3 3.6-3.3 1.6 0 2.7.5 3.5 1.9l-1.6 1c-.4-.7-.8-.9-1.8-.9-.8 0-1.3.5-1.3 1.2 0 .8.5 1.1 1.6 1.6l.7.3c2.2.9 3.4 1.9 3.4 4 0 2.3-1.8 3.5-4.1 3.5-2.3 0-3.7-1.1-4.5-2.5l1.8-1.3Z"
          />
        </svg>
      );

    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 rounded-[3px]" aria-hidden="true">
          <rect width="24" height="24" rx="3" fill="#3178C6" />
          <path
            fill="#FFFFFF"
            d="M5.5 11.4v-1.6h6.8v1.6H9.9v7.8H7.9v-7.8H5.5Zm7.6 5.9c.6.4 1.4.7 2.2.7.9 0 1.4-.4 1.4-1s-.4-.9-1.5-1.3c-1.5-.5-2.5-1.3-2.5-2.8 0-1.6 1.3-2.8 3.4-2.8 1 0 1.8.2 2.4.6l-.6 1.6c-.5-.3-1.1-.5-1.8-.5-.9 0-1.3.4-1.3.9s.5.8 1.6 1.2c1.6.6 2.4 1.4 2.4 2.9 0 1.6-1.2 2.9-3.6 2.9-1.1 0-2.1-.3-2.7-.7l.6-1.7Z"
          />
        </svg>
      );

    case 'Python (Basic)':
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 2.5c-4.7 0-4.4 2-4.4 2v2.1h4.5v.6H5.7s-3-.3-3 4.4c0 4.7 2.6 4.5 2.6 4.5h1.6v-2.2s-.1-2.6 2.6-2.6h4.4s2.5 0 2.5-2.4V4.9s.4-2.4-4.5-2.4Zm-2.5 1.4c.5 0 .8.4.8.8s-.4.8-.8.8-.8-.4-.8-.8.4-.8.8-.8Z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 21.5c4.7 0 4.4-2 4.4-2v-2.1H12v-.6h6.3s3 .3 3-4.4c0-4.7-2.6-4.5-2.6-4.5h-1.6v2.2s.1 2.6-2.6 2.6h-4.4s-2.5 0-2.5 2.4v3.9s-.4 2.5 4.5 2.5Zm2.5-1.4c-.5 0-.8-.4-.8-.8s.4-.8.8-.8.8.4.8.8-.4.8-.8.8Z"
          />
        </svg>
      );

    case 'Java (Basic)':
    case 'Java':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            fill="#E76F00"
            d="M11.2 3c1.6 1.8-.4 3.4-.4 3.4s2.3-1.1 1.3-3.1c-.4-.7-.5-1.3-.9-.3Zm2.8 1.5c1.1 1.5-.6 2.6-.6 2.6s2-.9 1.1-2.4c-.3-.5-.4-.9-.5-.2Z"
          />
          <path
            fill="#5382A1"
            d="M6.8 14.8s-1.2.7.9.9c2.5.3 3.8.2 6.6-.3 0 0 .7.5 1.8.8-6.4 2.7-14.5-.1-9.3-1.4Zm-.7-2.8s-1.4 1 .7 1.2c2.7.3 4.8.3 8.4-.4 0 0 .5.5 1.3.8-7.4 2.2-15.6.2-10.4-1.6Zm11.3 4.6s.9.8-1 1.4c-3.7 1.1-15.3 1.4-18.5 0 1.2-.5 2.7-.8 2.7-.8s.7.3 1.5.5c2.9.6 11.4.4 14.2-.6.5-.2.9-.4 1.1-.5Zm-11.9 2.7c2.9.6 9.5.6 12.1-.1.6-.2 1.2-.5 1.2-.5s-2.4 1.6-7.6 1.9c-4.5.2-8.2-.4-8.2-.4s1-.5 2.5-.9Z"
            transform="translate(2 0)"
          />
          <path
            fill="#5382A1"
            d="M17.2 10.6c1.5 0 2.5.8 2.5 1.9 0 1.4-1.4 2.1-3.1 2.1-.3 0-.6 0-.8-.1l.4-1c.2.1.4.1.6.1.9 0 1.7-.3 1.7-1.1 0-.6-.5-1-1.3-1h-.5l.3-.9h.2Z"
          />
        </svg>
      );

    case 'HTML5':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path fill="#E34F26" d="M4 2.5h16L18.5 19 12 21.5 5.5 19 4 2.5Z" />
          <path fill="#EF652A" d="M12 4v15.9l5.2-1.9L18.5 4H12Z" />
          <path
            fill="#FFFFFF"
            d="M7.3 6.5h9.4l-.3 2.1H9.7l.2 2.2h6.3l-.5 5.5-3.7 1.1-3.7-1.1-.2-2.6h2.1l.1 1.1 1.7.5 1.7-.5.2-2.1H8l-.7-6.2Z"
          />
        </svg>
      );

    case 'CSS3':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path fill="#1572B6" d="M4 2.5h16L18.5 19 12 21.5 5.5 19 4 2.5Z" />
          <path fill="#33A9DC" d="M12 4v15.9l5.2-1.9L18.5 4H12Z" />
          <path
            fill="#FFFFFF"
            d="M7.2 6.5h9.6l-.3 2.1H9.5l.2 2h6.6l-.6 5.7-3.7 1.1-3.7-1.1-.2-2.5h2.1l.1 1.1 1.7.5 1.7-.5.2-2.2H7.9l-.7-6.2Z"
          />
        </svg>
      );

    case 'React.js':
    case 'React':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.25">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );

    case 'Vite':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            fill="#646CFF"
            d="M20.5 5.1 12.6 19.3c-.3.5-1 .5-1.3 0L3.5 5.1c-.3-.6.2-1.2.8-1.1l7.7 1.4 7.7-1.4c.6-.1 1.1.5.8 1.1Z"
          />
          <path
            fill="#FFD62E"
            d="M15.8 3.2 10.6 4.2c-.3.1-.5.3-.5.6l-.3 5.2c0 .4.4.7.8.6l1.5-.3c.4-.1.7.2.6.6l-.4 2.1c-.1.4.3.7.7.5l.9-.3c.4-.1.7.2.6.6l-.7 3.4c-.1.3.3.5.5.3l.1-.1 4.2-8.4c.2-.3-.1-.7-.5-.6l-1.5.3c-.4.1-.7-.3-.6-.6l1-3.3c.1-.4-.2-.7-.6-.6Z"
          />
        </svg>
      );

    case 'SQL':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#38BDF8" />
          <path
            fill="#0284C7"
            d="M4.5 6v4.2c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6c0 1.7-3.4 3-7.5 3S4.5 7.7 4.5 6Z"
          />
          <path
            fill="#0369A1"
            d="M4.5 10.2v4.2c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-4.2c0 1.7-3.4 3-7.5 3s-7.5-1.3-7.5-3Z"
          />
          <path
            fill="#075985"
            d="M4.5 14.4V18c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-3.6c0 1.7-3.4 3-7.5 3s-7.5-1.3-7.5-3Z"
          />
        </svg>
      );

    case 'MySQL':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7" ry="2.7" fill="#00758F" />
          <path
            fill="#00758F"
            d="M5 7.5v4c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7v-4c-1.4 1.1-4 1.8-7 1.8S6.4 8.6 5 7.5Z"
          />
          <path
            fill="#F29111"
            d="M5 13.2v4.1C5 18.8 8.1 20 12 20s7-1.2 7-2.7v-4.1c-1.4 1.1-4 1.8-7 1.8s-5.6-.7-7-1.8Z"
          />
        </svg>
      );

    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            fill="#47A248"
            d="M12.2 2s.3 2.5 2.4 4.6c2.1 2.1 3.1 4.1 3.1 7.1 0 3.4-2.3 5.7-4.8 6.8l-.4 1.5h-.9l-.4-1.5C8.7 19.4 6.4 17.1 6.4 13.7c0-3 1-5 3.1-7.1C11.6 4.5 12.2 2 12.2 2Z"
          />
          <path
            fill="#A6CE39"
            d="M12.2 2v18.5c2.5-1.1 4.8-3.4 4.8-6.8 0-3-1-5-3.1-7.1C11.8 4.5 12.2 2 12.2 2Z"
            opacity="0.35"
          />
        </svg>
      );

    case 'Git':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            fill="#F05032"
            d="M21.4 11.1 12.9 2.6a1.3 1.3 0 0 0-1.8 0L9.2 4.5l2.2 2.2a1.5 1.5 0 0 1 1.9 1.9l2.1 2.1a1.5 1.5 0 1 1-.9.9l-2-2v5.1a1.5 1.5 0 1 1-1.2 0V9.5a1.5 1.5 0 0 1-.8-2L8.3 5.3l-5.7 5.8a1.3 1.3 0 0 0 0 1.8l8.5 8.5a1.3 1.3 0 0 0 1.8 0l8.5-8.5a1.3 1.3 0 0 0 0-1.8Z"
          />
        </svg>
      );

    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-slate-900 dark:fill-white" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.95c.85 0 1.7.12 2.5.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
        </svg>
      );

    case 'Visual Studio Code':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path fill="#0065A9" d="M16.9 2.2 21 4.1v15.8l-4.1 1.9L7.6 14 4 16.8l-1.5-.8V8L4 7.2 7.6 10l9.3-7.8Z" />
          <path fill="#007ACC" d="M16.9 2.2v19.6L7.6 14 16.9 2.2Z" />
          <path fill="#1F9CF0" d="M16.9 2.2 21 4.1v15.8l-4.1 1.9V2.2Z" />
          <path fill="#FFFFFF" d="M16.9 7.8 11.4 12l5.5 4.2V7.8Z" opacity="0.2" />
        </svg>
      );

    case 'IntelliJ IDEA':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 rounded-[3px]" aria-hidden="true">
          <defs>
            <linearGradient id="ijGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FE315D" />
              <stop offset="55%" stopColor="#8F4DFF" />
              <stop offset="100%" stopColor="#087CFA" />
            </linearGradient>
          </defs>
          <rect width="24" height="24" rx="3" fill="url(#ijGrad)" />
          <rect x="4" y="4" width="16" height="16" rx="1.5" fill="#0B0E17" />
          <text
            x="6"
            y="13.5"
            fill="#FFFFFF"
            fontSize="7.5"
            fontWeight="700"
            fontFamily="Inter, system-ui, sans-serif"
          >
            IJ
          </text>
          <rect x="6" y="16" width="6.5" height="1.3" fill="#FFFFFF" />
        </svg>
      );

    default:
      return null;
  }
}
