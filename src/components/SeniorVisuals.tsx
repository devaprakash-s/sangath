import React from 'react';

/** Subtle Goa coastal sunrise & palm horizon framing the Voice Companion Sanctuary */
export const GoaSunriseBackdrop: React.FC = () => (
  <svg
    className="sunrise-art"
    viewBox="0 0 460 112"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="goaSunGlow" cx="50%" cy="85%" r="60%">
        <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.32" />
        <stop offset="60%" stopColor="#FDBA74" stopOpacity="0.12" />
        <stop offset="100%" stopColor="#FFF7ED" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="460" height="112" fill="url(#goaSunGlow)" />
    {/* Soft rising sun */}
    <circle cx="230" cy="96" r="46" fill="#FDE68A" fillOpacity="0.45" />
    <circle cx="230" cy="96" r="28" fill="#F59E0B" fillOpacity="0.22" />
    {/* Gentle coastal waves */}
    <path
      d="M0 98 C75 88, 155 106, 230 96 C305 86, 385 104, 460 94 L460 112 L0 112 Z"
      fill="#0E6B78"
      fillOpacity="0.09"
    />
    {/* Left graceful Goa palm silhouette */}
    <path
      d="M34 106 C38 80, 44 62, 54 44"
      stroke="#111F38"
      strokeOpacity="0.14"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    <path
      d="M54 44 C38 36, 24 40, 14 50 M54 44 C44 30, 30 28, 18 32 M54 44 C64 30, 80 32, 92 42 M54 44 C68 42, 78 52, 84 62"
      stroke="#146C3A"
      strokeOpacity="0.22"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    {/* Right graceful Goa palm silhouette */}
    <path
      d="M426 106 C422 82, 416 64, 406 46"
      stroke="#111F38"
      strokeOpacity="0.14"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    <path
      d="M406 46 C422 38, 436 42, 446 52 M406 46 C416 32, 430 30, 442 34 M406 46 C394 32, 380 34, 368 44 M406 46 C392 44, 382 54, 376 64"
      stroke="#146C3A"
      strokeOpacity="0.22"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
  </svg>
);

/** Smiling sun + safety checkmark illustration for Daily Check-In */
export const CheckInSunArt: React.FC<{ done: boolean }> = ({ done }) => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
    <circle cx="28" cy="28" r="24" fill={done ? '#146C3A' : 'rgba(255,255,255,0.2)'} />
    <circle cx="28" cy="28" r="16" fill={done ? '#EBF8F0' : '#FDE68A'} />
    {done ? (
      <path
        d="M21 28.5L26 33.5L36 22.5"
        stroke="#146C3A"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ) : (
      <>
        <circle cx="23" cy="25" r="2" fill="#92400E" />
        <circle cx="33" cy="25" r="2" fill="#92400E" />
        <path
          d="M22 31.5C24 34.5 32 34.5 34 31.5"
          stroke="#92400E"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </>
    )}
    <g stroke={done ? '#86EFAC' : '#FEF08A'} strokeWidth="2.4" strokeLinecap="round">
      <line x1="28" y1="4" x2="28" y2="8" />
      <line x1="28" y1="48" x2="28" y2="52" />
      <line x1="4" y1="28" x2="8" y2="28" />
      <line x1="48" y1="28" x2="52" y2="28" />
    </g>
  </svg>
);

/** Medicine tablet + morning water visual for Next Medicine Card */
export const MedicineVisualArt: React.FC = () => (
  <svg width="54" height="54" viewBox="0 0 54 54" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
    <rect x="3" y="3" width="48" height="48" rx="16" fill="#0E6B78" fillOpacity="0.12" />
    {/* Tilted two-tone capsule */}
    <g transform="rotate(-32 27 27)">
      <rect x="13" y="19" width="28" height="16" rx="8" fill="#FFFFFF" stroke="#0E6B78" strokeWidth="2.5" />
      <path d="M27 19H33C37.418 19 41 22.582 41 27C41 31.418 37.418 35 33 35H27V19Z" fill="#0E6B78" />
      <line x1="18" y1="24" x2="23" y2="24" stroke="#9BD7DF" strokeWidth="2.2" strokeLinecap="round" />
    </g>
    {/* Small morning clock dot */}
    <circle cx="41" cy="14" r="6" fill="#F59E0B" />
    <path d="M41 11V14L43 15.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/** Door 1: Emergency SOS Shield + Beacon Art */
export const SosBeaconArt: React.FC = () => (
  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" aria-hidden="true">
    <rect width="60" height="60" rx="18" fill="#FEE2E2" />
    <circle cx="30" cy="30" r="22" stroke="#FCA5A5" strokeWidth="2" strokeDasharray="4 4" />
    <path
      d="M30 11L45 17.5V29.5C45 39 38.6 46.8 30 49.5C21.4 46.8 15 39 15 29.5V17.5L30 11Z"
      fill="#BE1E1E"
    />
    <path d="M30 21V31" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" />
    <circle cx="30" cy="38" r="2.5" fill="#FFFFFF" />
  </svg>
);

/** Door 2: Pension Passbook + KTC Bus + Medical Cross Art */
export const ServicesPassbookArt: React.FC = () => (
  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" aria-hidden="true">
    <rect width="60" height="60" rx="18" fill="#FFEDD5" />
    {/* Pension passbook card */}
    <rect x="10" y="16" width="32" height="24" rx="6" fill="#C24D0A" />
    <rect x="14" y="21" width="14" height="3.5" rx="1.75" fill="#FED7AA" />
    <rect x="14" y="27" width="22" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.65" />
    {/* Bright Rupee coin badge */}
    <circle cx="42" cy="38" r="12" fill="#111F38" stroke="#FFFFFF" strokeWidth="2.5" />
    <text x="42" y="43" textAnchor="middle" fill="#FDE68A" fontSize="14" fontWeight="800" fontFamily="sans-serif">
      ₹
    </text>
  </svg>
);

/** Door 3: Spoken Voice Wave into Official Verified Letter Art */
export const VoiceComplaintArt: React.FC = () => (
  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" aria-hidden="true">
    <rect width="60" height="60" rx="18" fill="#CFFAFE" />
    {/* Official document card */}
    <rect x="12" y="13" width="28" height="34" rx="6" fill="#FFFFFF" stroke="#0E6B78" strokeWidth="2.5" />
    <line x1="18" y1="22" x2="34" y2="22" stroke="#0E6B78" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="18" y1="29" x2="30" y2="29" stroke="#67B7C4" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="18" y1="36" x2="27" y2="36" stroke="#67B7C4" strokeWidth="2.5" strokeLinecap="round" />
    {/* Voice bubble badge */}
    <circle cx="43" cy="38" r="11" fill="#0E6B78" stroke="#FFFFFF" strokeWidth="2.5" />
    <path d="M39 38V38M43 34V42M47 36V40" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

/** Door 4: Daily Care Medicine + Privacy Padlock Shield Art */
export const CarePrivacyArt: React.FC = () => (
  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" aria-hidden="true">
    <rect width="60" height="60" rx="18" fill="#DCFCE7" />
    {/* Green privacy shield */}
    <path
      d="M30 12L44 17.5V28.5C44 37.5 38 45 30 48C22 45 16 37.5 16 28.5V17.5L30 12Z"
      fill="#146C3A"
    />
    {/* Crisp lock icon inside */}
    <rect x="24" y="28" width="12" height="10" rx="2.5" fill="#FFFFFF" />
    <path d="M26.5 28V24.5C26.5 22.6 28 21 30 21C32 21 33.5 22.6 33.5 24.5V28" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="30" cy="33" r="1.5" fill="#146C3A" />
  </svg>
);

/** Warm dignified illustrated Indian senior portrait for Digital Senior Citizen ID Card */
export const SeniorPortraitAvatar: React.FC<{ size?: number }> = ({ size = 56 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
    <rect width="64" height="64" rx="16" fill="#FEF3C7" />
    {/* Warm saree shoulder drape */}
    <path d="M10 62C12 48 20 43 32 43C44 43 52 48 54 62H10Z" fill="#C24D0A" />
    <path d="M20 45L42 62H32L16 49L20 45Z" fill="#FDE68A" fillOpacity="0.85" />
    {/* Silver-grey hair bun & framing */}
    <circle cx="32" cy="24" r="14" fill="#CBD5E1" />
    <circle cx="44" cy="18" r="6" fill="#94A3B8" />
    {/* Warm face */}
    <circle cx="32" cy="27" r="11" fill="#E6B89C" />
    {/* Respectful red bindi */}
    <circle cx="32" cy="23.5" r="1.5" fill="#BE1E1E" />
    {/* Gentle eyes & warm smile */}
    <circle cx="28" cy="27" r="1.3" fill="#1E293B" />
    <circle cx="36" cy="27" r="1.3" fill="#1E293B" />
    <path d="M28.5 32C30.2 34 33.8 34 35.5 32" stroke="#7C2D12" strokeWidth="1.8" strokeLinecap="round" />
    {/* Reading glasses */}
    <circle cx="28" cy="27" r="3.4" stroke="#475569" strokeWidth="1.2" />
    <circle cx="36" cy="27" r="3.4" stroke="#475569" strokeWidth="1.2" />
    <line x1="31.4" y1="27" x2="32.6" y2="27" stroke="#475569" strokeWidth="1.2" />
  </svg>
);

/** Crisp vector QR badge for Digital Senior Citizen ID Card */
export const DigitalIdQrArt: React.FC<{ size?: number }> = ({ size = 54 }) => (
  <svg width={size} height={size} viewBox="0 0 54 54" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
    <rect width="54" height="54" rx="10" fill="#FFFFFF" />
    <rect x="6" y="6" width="14" height="14" rx="2" stroke="#111F38" strokeWidth="3" />
    <rect x="10" y="10" width="6" height="6" fill="#111F38" />
    <rect x="34" y="6" width="14" height="14" rx="2" stroke="#111F38" strokeWidth="3" />
    <rect x="38" y="10" width="6" height="6" fill="#111F38" />
    <rect x="6" y="34" width="14" height="14" rx="2" stroke="#111F38" strokeWidth="3" />
    <rect x="10" y="38" width="6" height="6" fill="#111F38" />
    <rect x="25" y="25" width="5" height="5" fill="#C24D0A" />
    <rect x="33" y="25" width="5" height="5" fill="#111F38" />
    <rect x="42" y="25" width="6" height="5" fill="#111F38" />
    <rect x="25" y="34" width="5" height="6" fill="#111F38" />
    <rect x="34" y="34" width="14" height="5" fill="#111F38" />
    <rect x="34" y="43" width="6" height="5" fill="#111F38" />
    <rect x="43" y="43" width="5" height="5" fill="#C24D0A" />
  </svg>
);
