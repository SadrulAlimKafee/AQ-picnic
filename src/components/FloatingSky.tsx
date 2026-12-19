import type {CSSProperties} from 'react';

function CloudShape({
  className = '',
  fill = '#FFFFFF',
  style,
}: {
  className?: string;
  fill?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 220 96"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        d="M42 82C21.565 82 5 66.85 5 48.167C5 30.88 19.227 16.622 37.658 14.588C45.323 5.654 57.105 0 70.312 0C90.02 0 106.597 12.695 111.787 29.882C116.597 27.674 122.025 26.44 127.766 26.44C144.828 26.44 159.17 37.33 163.57 52.14C166.93 51.01 170.54 50.4 174.3 50.4C191.255 50.4 205 62.14 205 76.62C205 78.47 204.78 80.27 204.35 82H42Z"
        fill={fill}
      />
    </svg>
  );
}

export function FloatingSky() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Warm Pastel Sun in upper-right sky */}
      <div className="absolute -top-12 -right-12 sm:-top-16 sm:-right-16 h-48 w-48 sm:h-72 sm:w-72 opacity-90">
        <svg viewBox="0 0 240 240" className="h-full w-full" fill="none">
          <g className="animate-sun-spin" style={{transformOrigin: '120px 120px'}}>
            {Array.from({length: 12}).map((_, i) => (
              <rect
                key={i}
                x="114"
                y="10"
                width="12"
                height="28"
                rx="6"
                fill="#FFE08A"
                fillOpacity="0.65"
                transform={`rotate(${i * 30} 120 120)`}
              />
            ))}
          </g>
          <circle cx="120" cy="120" r="64" fill="#FFF0B8" fillOpacity="0.65" />
          <circle cx="120" cy="120" r="46" fill="#FFD966" fillOpacity="0.92" />
        </svg>
      </div>

      {/* Playful Floating Clouds */}
      <div className="absolute top-[6%] left-0 w-full">
        <CloudShape
          className="animate-cloud-slow w-36 sm:w-56 drop-shadow-[0_10px_24px_rgba(122,184,224,0.18)]"
          fill="rgba(255,255,255,0.92)"
          style={{animationDelay: '-8s'}}
        />
      </div>

      <div className="absolute top-[15%] left-0 w-full">
        <CloudShape
          className="animate-cloud-reverse w-28 sm:w-44 drop-shadow-[0_8px_20px_rgba(122,184,224,0.14)]"
          fill="rgba(255,252,245,0.88)"
          style={{animationDelay: '-22s'}}
        />
      </div>

      <div className="absolute top-[28%] left-0 w-full hidden sm:block">
        <CloudShape
          className="animate-cloud-med w-40 md:w-52 drop-shadow-[0_8px_18px_rgba(122,184,224,0.12)]"
          fill="rgba(255,255,255,0.72)"
          style={{animationDelay: '-30s'}}
        />
      </div>

      <div className="absolute top-[62%] left-0 w-full opacity-60">
        <CloudShape
          className="animate-cloud-slow w-32 sm:w-48"
          fill="rgba(255,255,255,0.75)"
          style={{animationDelay: '-42s'}}
        />
      </div>

      <div className="absolute top-[82%] left-0 w-full opacity-45 hidden md:block">
        <CloudShape
          className="animate-cloud-reverse w-44"
          fill="rgba(255,253,248,0.8)"
          style={{animationDelay: '-12s'}}
        />
      </div>

      {/* Tiny gliding pastel birds */}
      <svg
        viewBox="0 0 80 30"
        className="animate-bird-glide absolute top-[13%] left-[12%] sm:left-[18%] w-12 sm:w-16 opacity-60"
        fill="none"
      >
        <path
          d="M4 14C9 8 14 8 18 14C22 8 27 8 32 14"
          stroke="#4E7A94"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M44 21C48 16 52 16 55 21C58 16 62 16 66 21"
          stroke="#4E7A94"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
