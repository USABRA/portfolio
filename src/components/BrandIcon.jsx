export default function BrandIcon({ name }) {
  const icons = {
    slack: (
      <>
        <g fill="#36C5F0">
          <circle cx="11" cy="5" r="3" />
          <rect x="2" y="10" width="12" height="6" rx="3" />
        </g>

        <g fill="#2EB67D">
          <circle cx="27" cy="11" r="3" />
          <rect x="16" y="2" width="6" height="12" rx="3" />
        </g>

        <g fill="#ECB22E">
          <circle cx="21" cy="27" r="3" />
          <rect x="18" y="16" width="12" height="6" rx="3" />
        </g>

        <g fill="#E01E5A">
          <circle cx="5" cy="21" r="3" />
          <rect x="10" y="18" width="6" height="12" rx="3" />
        </g>
      </>
    ),

    spotify: (
      <>
        <circle cx="16" cy="16" r="15" fill="#1ED760" />

        <g fill="none" stroke="#FFFFFF" strokeLinecap="round">
          <path
            d="M7 12c6-2 12-1.5 18 1.5"
            strokeWidth="2.7"
          />
          <path
            d="M8 17c5-1.6 10-1 15 1.3"
            strokeWidth="2.3"
          />
          <path
            d="M9 22c4-1.2 8-.8 12 1"
            strokeWidth="2"
          />
        </g>
      </>
    ),

    audible: (
      <g
        fill="none"
        stroke="#FF9900"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 20 16 29 30 20" />
        <path d="M6 18 16 24.5 26 18" />
        <path d="M10 16 16 20 22 16" />
        <path d="M3 14a17 17 0 0 1 26 0" />
        <path d="M7 11a12 12 0 0 1 18 0" />
        <path d="M11 8a7 7 0 0 1 10 0" />
      </g>
    ),

    microsoft: (
      <>
        <path fill="#F25022" d="M2 2h13v13H2z" />
        <path fill="#7FBA00" d="M17 2h13v13H17z" />
        <path fill="#00A4EF" d="M2 17h13v13H2z" />
        <path fill="#FFB900" d="M17 17h13v13H17z" />
      </>
    ),

    html: (
      <>
        <path
          fill="#E44D26"
          d="M3 2h26l-2.4 26L16 31 5.4 28z"
        />
        <path
          fill="#F16529"
          d="M16 4v24.5l8.6-2.4L26.7 4z"
        />
        <path
          fill="#FFFFFF"
          d="m8 7 .7 8H21l-.5 5.4-4.5 1.3-4.5-1.3-.3-3.4H8.1l.6 5.8 7.3 2.1 7.3-2.1 1-10.9H11.6l-.2-2h13.1l.3-3z"
        />
      </>
    ),

    css: (
      <>
        <path
          fill="#1572B6"
          d="M3 2h26l-2.4 26L16 31 5.4 28z"
        />
        <path
          fill="#33A9DC"
          d="M16 4v24.5l8.6-2.4L26.7 4z"
        />
        <path
          fill="#FFFFFF"
          d="M8 7h16l-.3 3-8 3h7.7l-.9 9.9-6.5 1.9-6.5-1.9-.4-5.1h3.2l.2 2.7 3.5 1 3.5-1 .3-4.4H8.7l-.3-3 8.5-3H8.3z"
        />
      </>
    ),

    javascript: (
      <>
        <path fill="#F7DF1E" d="M1 1h30v30H1z" />
        <text
          x="29"
          y="27"
          textAnchor="end"
          fill="#323330"
          fontFamily="Arial, sans-serif"
          fontSize="18"
          fontWeight="700"
        >
          JS
        </text>
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 32 32"
      width="32"
      height="32"
      aria-hidden="true"
      focusable="false"
    >
      {icons[name]}
    </svg>
  );
}
