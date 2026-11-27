import type { BrandId } from '../types/phone';

interface BrandLogoProps {
  brand: BrandId;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ brand, size = 'md' }: BrandLogoProps) {
  const heightClass =
    size === 'sm' ? 'h-5' : size === 'lg' ? 'h-8' : 'h-6';

  switch (brand) {
    case 'nokia':
      return (
        <div className={`inline-flex items-center ${heightClass}`} aria-label="Nokia">
          <svg
            viewBox="0 0 132 28"
            className="h-full w-auto"
            fill="none"
            role="img"
            aria-hidden="true"
          >
            <text
              x="0"
              y="22"
              fill="#6BA8FF"
              fontFamily="'Russo One', sans-serif"
              fontSize="23"
              letterSpacing="2.8"
            >
              NOKIA
            </text>
          </svg>
        </div>
      );

    case 'motorola':
      return (
        <div className={`inline-flex items-center gap-2 ${heightClass}`} aria-label="Motorola">
          <svg
            viewBox="0 0 32 32"
            className="h-full w-auto shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="16" cy="16" r="14.5" stroke="#E2E8F0" strokeWidth="2.2" fill="#232931" />
            <path
              d="M8.5 23.5L12.6 8.5L16 17.8L19.4 8.5L23.5 23.5H20.8L18.8 15.6L16 22.2L13.2 15.6L11.2 23.5H8.5Z"
              fill="#F1F5F9"
            />
          </svg>
          <span className="font-display text-sm tracking-[0.14em] text-[#E6ECF2] uppercase whitespace-nowrap">
            Motorola
          </span>
        </div>
      );

    case 'sony-ericsson':
      return (
        <div className={`inline-flex items-center gap-2 ${heightClass}`} aria-label="Sony Ericsson">
          <svg
            viewBox="0 0 32 32"
            className="h-full w-auto shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="se-orb" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#D7F97E" />
                <stop offset="55%" stopColor="#69B82C" />
                <stop offset="100%" stopColor="#1D6617" />
              </radialGradient>
            </defs>
            <circle cx="16" cy="16" r="14" fill="#CBD5E1" />
            <circle cx="16" cy="16" r="11.2" fill="url(#se-orb)" />
            <path
              d="M10.2 14.2C12.5 10.6 18.6 9.8 21.8 13.6C18.5 12.2 14.3 13.4 11.4 16.5C13.6 19.6 18.8 20.6 22.2 17.8C19.6 22.1 12.6 22.2 9.8 17.6C9.4 16.5 9.6 15.2 10.2 14.2Z"
              fill="#F8FAFC"
            />
          </svg>
          <span className="font-sans text-sm font-semibold tracking-tight text-[#E6ECF2] whitespace-nowrap">
            Sony Ericsson
          </span>
        </div>
      );

    case 'siemens':
      return (
        <div className={`inline-flex items-center ${heightClass}`} aria-label="Siemens">
          <svg
            viewBox="0 0 154 28"
            className="h-full w-auto"
            fill="none"
            aria-hidden="true"
          >
            <text
              x="0"
              y="22"
              fill="#32C5C0"
              fontFamily="'Russo One', sans-serif"
              fontSize="21"
              letterSpacing="2.4"
            >
              SIEMENS
            </text>
          </svg>
        </div>
      );

    case 'samsung':
      return (
        <div className={`inline-flex items-center ${heightClass}`} aria-label="Samsung">
          <svg
            viewBox="0 0 144 32"
            className="h-full w-auto"
            fill="none"
            aria-hidden="true"
          >
            <ellipse
              cx="72"
              cy="16"
              rx="66"
              ry="13"
              transform="rotate(-5 72 16)"
              fill="#1E4FB8"
              stroke="#5A8DF7"
              strokeWidth="1.2"
            />
            <text
              x="72"
              y="21"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="'Russo One', sans-serif"
              fontSize="15.5"
              letterSpacing="2.2"
            >
              SAMSUNG
            </text>
          </svg>
        </div>
      );

    case 'blackberry':
      return (
        <div className={`inline-flex items-center gap-2 ${heightClass}`} aria-label="BlackBerry">
          <svg
            viewBox="0 0 34 26"
            className="h-[85%] w-auto shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <rect x="2" y="3" width="7" height="4.5" rx="2.2" fill="#E2E8F0" />
            <rect x="11" y="3" width="7" height="4.5" rx="2.2" fill="#E2E8F0" />
            <rect x="1" y="10.5" width="7" height="4.5" rx="2.2" fill="#E2E8F0" />
            <rect x="10" y="10.5" width="7" height="4.5" rx="2.2" fill="#E2E8F0" />
            <rect x="19" y="7" width="7" height="4.5" rx="2.2" fill="#E2E8F0" />
            <rect x="9" y="18" width="7" height="4.5" rx="2.2" fill="#E2E8F0" />
            <rect x="18" y="14.5" width="7" height="4.5" rx="2.2" fill="#E2E8F0" />
          </svg>
          <span className="font-sans text-sm font-bold tracking-tight text-[#EDF1ED] whitespace-nowrap">
            BlackBerry
          </span>
        </div>
      );

    case 'lg':
      return (
        <div className={`inline-flex items-center gap-2 ${heightClass}`} aria-label="LG">
          <svg
            viewBox="0 0 32 32"
            className="h-full w-auto shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="16" cy="16" r="14" fill="#C4164A" />
            <path
              d="M16 6.5A9.5 9.5 0 1 0 25.5 16H17.5"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="square"
            />
            <path d="M16 11.5V19H20.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="square" />
            <circle cx="12.2" cy="12.6" r="1.5" fill="#FFFFFF" />
          </svg>
          <span className="font-display text-base tracking-wider text-[#EDF1ED] whitespace-nowrap">
            LG
          </span>
        </div>
      );

    case 'ericsson':
      return (
        <div className={`inline-flex items-center gap-2 ${heightClass}`} aria-label="Ericsson">
          <svg
            viewBox="0 0 28 28"
            className="h-full w-auto shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="4"
              y="6"
              width="20"
              height="3.6"
              rx="1.8"
              transform="rotate(-14 14 7.8)"
              fill="#78A9FF"
            />
            <rect
              x="4"
              y="12.2"
              width="20"
              height="3.6"
              rx="1.8"
              transform="rotate(-14 14 14)"
              fill="#78A9FF"
            />
            <rect
              x="4"
              y="18.4"
              width="20"
              height="3.6"
              rx="1.8"
              transform="rotate(-14 14 20.2)"
              fill="#78A9FF"
            />
          </svg>
          <span className="font-display text-sm tracking-[0.14em] text-[#DDE6F5] uppercase whitespace-nowrap">
            Ericsson
          </span>
        </div>
      );

    case 'palm':
      return (
        <div className={`inline-flex items-center gap-2 ${heightClass}`} aria-label="Palm">
          <svg
            viewBox="0 0 32 32"
            className="h-full w-auto shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="16" cy="16" r="14" fill="#F97316" />
            <text
              x="16"
              y="20.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="'IBM Plex Sans', sans-serif"
              fontWeight="700"
              fontSize="11.5"
            >
              palm
            </text>
          </svg>
          <span className="font-sans text-sm font-bold tracking-tight text-[#EDF1ED] whitespace-nowrap">
            Palm
          </span>
        </div>
      );

    case 'htc':
      return (
        <div className={`inline-flex items-center ${heightClass}`} aria-label="HTC">
          <svg
            viewBox="0 0 92 28"
            className="h-full w-auto"
            fill="none"
            aria-hidden="true"
          >
            <text
              x="0"
              y="22"
              fill="#84CC16"
              fontFamily="'Russo One', sans-serif"
              fontSize="22"
              letterSpacing="2"
            >
              hTC
            </text>
          </svg>
        </div>
      );

    case 'alcatel':
      return (
        <div className={`inline-flex items-center ${heightClass}`} aria-label="Alcatel">
          <svg
            viewBox="0 0 148 28"
            className="h-full w-auto"
            fill="none"
            aria-hidden="true"
          >
            <text
              x="0"
              y="21"
              fill="#60A5FA"
              fontFamily="'Russo One', sans-serif"
              fontSize="20"
              letterSpacing="2"
            >
              ALCATEL
            </text>
          </svg>
        </div>
      );

    case 'panasonic':
      return (
        <div className={`inline-flex items-center ${heightClass}`} aria-label="Panasonic">
          <svg
            viewBox="0 0 170 28"
            className="h-full w-auto"
            fill="none"
            aria-hidden="true"
          >
            <text
              x="0"
              y="21"
              fill="#60A5FA"
              fontFamily="'Russo One', sans-serif"
              fontSize="19"
              letterSpacing="1.6"
            >
              Panasonic
            </text>
          </svg>
        </div>
      );

    case 'philips':
      return (
        <div className={`inline-flex items-center ${heightClass}`} aria-label="Philips">
          <svg
            viewBox="0 0 140 28"
            className="h-full w-auto"
            fill="none"
            aria-hidden="true"
          >
            <text
              x="0"
              y="21"
              fill="#93C5FD"
              fontFamily="'Russo One', sans-serif"
              fontSize="20"
              letterSpacing="2.2"
            >
              PHILIPS
            </text>
          </svg>
        </div>
      );

    case 'fly':
      return (
        <div className={`inline-flex items-center gap-1.5 ${heightClass}`} aria-label="Fly">
          <svg
            viewBox="0 0 88 28"
            className="h-full w-auto"
            fill="none"
            aria-hidden="true"
          >
            <rect x="0" y="3" width="26" height="22" rx="5" fill="#F97316" />
            <path d="M7 20V8H19V11H10.5V13.2H17.5V16H10.5V20H7Z" fill="#FFFFFF" />
            <text
              x="32"
              y="21"
              fill="#F8FAFC"
              fontFamily="'Russo One', sans-serif"
              fontSize="21"
              letterSpacing="1.2"
            >
              FLY
            </text>
          </svg>
        </div>
      );

    case 'sagem':
      return (
        <div className={`inline-flex items-center ${heightClass}`} aria-label="Sagem">
          <svg
            viewBox="0 0 128 28"
            className="h-full w-auto"
            fill="none"
            aria-hidden="true"
          >
            <text
              x="0"
              y="21"
              fill="#38BDF8"
              fontFamily="'Russo One', sans-serif"
              fontSize="20"
              letterSpacing="2.4"
            >
              SAGEM
            </text>
          </svg>
        </div>
      );
  }
}
