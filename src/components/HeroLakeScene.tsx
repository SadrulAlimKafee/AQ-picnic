function BoatWithFriends({
  hullColor = '#B96449',
  stripeColor = '#FFE28A',
  canopyColor = '#F4A261',
  variant = 'family',
}: {
  hullColor?: string;
  stripeColor?: string;
  canopyColor?: string;
  variant?: 'family' | 'friends' | 'duo';
}) {
  return (
    <svg viewBox="0 0 210 92" className="block h-auto w-full overflow-visible" fill="none">
      {/* Water wake ripples behind/under hull */}
      <ellipse cx="105" cy="76" rx="84" ry="7" fill="#E6FBF8" fillOpacity="0.65" />
      <path
        d="M12 75C22 72 30 78 40 75"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M170 76C180 73 188 78 198 75"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Bamboo arched canopy (chhoi) */}
      {variant !== 'duo' && (
        <g>
          <path d="M52 54C55 24 103 24 106 54Z" fill={canopyColor} />
          <path d="M62 29L60 54M74 26L74 54M86 26L86 54M96 29L98 54" stroke="#9D5832" strokeWidth="1.6" strokeOpacity="0.45" />
          <path d="M52 52C56 49 102 49 106 52" stroke="#FFF6E5" strokeWidth="2" />
        </g>
      )}

      {/* People smiling inside the boat */}
      {variant === 'family' && (
        <g>
          {/* Boatman at the back left */}
          <g transform="translate(36, 33)">
            <circle cx="0" cy="0" r="6" fill="#D9A077" />
            <path d="M-6 -2C-6 -6 6 -6 6 -2Z" fill="#2A3F4A" />
            <path d="M-7 21C-7 11 -3 7 0 7C3 7 7 11 7 21Z" fill="#FFFFFF" />
            <path d="M-7 19H7V23H-7Z" fill="#2C7A7B" />
          </g>

          {/* Woman in coral pastel sari under canopy */}
          <g transform="translate(72, 36)">
            <circle cx="0" cy="0" r="5.6" fill="#E3AA82" />
            <path d="M-6 -1C-6 -6 6 -6 6 -1C5 2 -5 2 -6 -1Z" fill="#253640" />
            <path d="M-6 20C-6 10 -2 7 0 7C2 7 6 10 6 20Z" fill="#FF7B7B" />
            <path d="M-5 8L4 17" stroke="#FFE28A" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Happy waving child */}
          <g transform="translate(102, 41)">
            <circle cx="0" cy="0" r="4.8" fill="#E5AE86" />
            <path d="M-5 -2C-5 -6 5 -6 5 -2Z" fill="#24343D" />
            <path d="M-5 15C-5 7 -2 6 0 6C2 6 5 7 5 15Z" fill="#FFD166" />
            {/* Animated waving arm */}
            <g className="animate-hand-wave" style={{transformOrigin: '4px 8px'}}>
              <path d="M4 8L10 -1" stroke="#E5AE86" strokeWidth="2.8" strokeLinecap="round" />
            </g>
          </g>

          {/* Friend in mint punjabi */}
          <g transform="translate(128, 35)">
            <circle cx="0" cy="0" r="5.8" fill="#DFA57C" />
            <path d="M-6 -2C-6 -6 6 -6 6 -2Z" fill="#263842" />
            <path d="M-6.5 21C-6.5 10 -2 7 0 7C2 7 6.5 10 6.5 21Z" fill="#36B5A8" />
          </g>

          {/* Friend near the front waving */}
          <g transform="translate(154, 38)">
            <circle cx="0" cy="0" r="5.5" fill="#E3AA82" />
            <path d="M-5.5 -2C-5.5 -6 5.5 -6 5.5 -2Z" fill="#24343D" />
            <path d="M-6 19C-6 10 -2 7 0 7C2 7 6 10 6 19Z" fill="#6AA8FF" />
            <g
              className="animate-hand-wave"
              style={{transformOrigin: '4px 9px', animationDelay: '-0.6s'}}
            >
              <path d="M4 9L11 -1" stroke="#E3AA82" strokeWidth="2.8" strokeLinecap="round" />
            </g>
          </g>
        </g>
      )}

      {variant === 'friends' && (
        <g>
          {/* Boatman */}
          <g transform="translate(38, 35)">
            <circle cx="0" cy="0" r="5.6" fill="#D9A077" />
            <path d="M-6 -2C-6 -6 6 -6 6 -2Z" fill="#2A3F4A" />
            <path d="M-6 20C-6 10 -2 7 0 7C2 7 6 10 6 20Z" fill="#FFE8A3" />
          </g>
          {/* Friend 1 */}
          <g transform="translate(86, 37)">
            <circle cx="0" cy="0" r="5.6" fill="#E3AA82" />
            <path d="M-6 -2C-6 -6 6 -6 6 -2Z" fill="#253640" />
            <path d="M-6 19C-6 10 -2 7 0 7C2 7 6 10 6 19Z" fill="#F48FB1" />
          </g>
          {/* Friend 2 waving */}
          <g transform="translate(126, 36)">
            <circle cx="0" cy="0" r="5.8" fill="#DFA57C" />
            <path d="M-6 -2C-6 -6 6 -6 6 -2Z" fill="#263842" />
            <path d="M-6 20C-6 10 -2 7 0 7C2 7 6 10 6 20Z" fill="#81C784" />
            <g className="animate-hand-wave" style={{transformOrigin: '4px 9px'}}>
              <path d="M4 9L11 0" stroke="#DFA57C" strokeWidth="2.6" strokeLinecap="round" />
            </g>
          </g>
        </g>
      )}

      {variant === 'duo' && (
        <g>
          {/* Cute pastel parasol umbrella */}
          <g transform="translate(106, 16)">
            <path d="M0 10V40" stroke="#7A4C2B" strokeWidth="2" />
            <path d="M-24 12C-20 -4 20 -4 24 12Z" fill="#FF8C82" />
            <path d="M-10 12C-8 -2 8 -2 10 12Z" fill="#FFF3D6" />
          </g>
          {/* Two smiling friends */}
          <g transform="translate(76, 37)">
            <circle cx="0" cy="0" r="5.6" fill="#E3AA82" />
            <path d="M-6 -2C-6 -6 6 -6 6 -2Z" fill="#253640" />
            <path d="M-6 19C-6 10 -2 7 0 7C2 7 6 10 6 19Z" fill="#5CA9E6" />
          </g>
          <g transform="translate(132, 37)">
            <circle cx="0" cy="0" r="5.6" fill="#DFA57C" />
            <path d="M-6 -2C-6 -6 6 -6 6 -2Z" fill="#253640" />
            <path d="M-6 19C-6 10 -2 7 0 7C2 7 6 10 6 19Z" fill="#FFB74D" />
            <g className="animate-hand-wave" style={{transformOrigin: '4px 9px'}}>
              <path d="M4 9L11 0" stroke="#DFA57C" strokeWidth="2.6" strokeLinecap="round" />
            </g>
          </g>
        </g>
      )}

      {/* Animated rowing oar */}
      <g
        className="animate-oar-row"
        style={{transformOrigin: '42px 54px'}}
      >
        <path d="M42 54L18 82" stroke="#8C5229" strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="16" cy="83" rx="6.5" ry="3.2" fill="#C98A4B" transform="rotate(-48 16 83)" />
      </g>

      {/* Painted Wooden Country Boat Hull */}
      <path
        d="M14 52C38 56 172 56 196 50C188 68 172 75 154 75H56C38 75 24 68 14 52Z"
        fill={hullColor}
      />
      {/* Top Rim Highlight */}
      <path
        d="M14 52C38 56 172 56 196 50"
        stroke="#FFF4E3"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Decorative Painted Stripe */}
      <path
        d="M27 61C60 65 150 65 182 59"
        stroke={stripeColor}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="12 8"
      />
      {/* Tiny Teal Accent Dots along hull */}
      <circle cx="62" cy="68" r="2.2" fill="#7DE2D1" />
      <circle cx="90" cy="69" r="2.2" fill="#FF9F9F" />
      <circle cx="118" cy="69" r="2.2" fill="#7DE2D1" />
      <circle cx="146" cy="68" r="2.2" fill="#FF9F9F" />
    </svg>
  );
}

export function HeroLakeScene() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Sunlit pastel sky transitioning down to Kaptai lake horizon */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(205,236,255,0.92) 0%, rgba(232,247,255,0.88) 32%, rgba(255,244,218,0.82) 48%, rgba(169,227,220,0.45) 56%, rgba(255,248,234,0.05) 100%)',
        }}
      />

      {/* Rolling Misty Hills + Animated Kaptai Lake Band */}
      <div className="absolute inset-x-0 top-[29%] sm:top-[26%] bottom-0">
        {/* Hills Silhouette */}
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          className="block h-28 w-full sm:h-40 md:h-44"
          fill="none"
        >
          {/* Distant hazy mountain ridge */}
          <path
            d="M0 150C150 58 310 132 510 74C710 16 900 112 1140 52C1270 20 1370 68 1440 82V240H0V150Z"
            fill="#C7E6DC"
            fillOpacity="0.82"
          />
          {/* Closer soft green Kaptai hills */}
          <path
            d="M0 176C200 100 390 164 640 114C890 64 1140 150 1440 104V240H0V176Z"
            fill="#9BD6BE"
            fillOpacity="0.9"
          />
          {/* Palm tree silhouettes on far left hill */}
          <g fill="#5C9F84" opacity="0.72">
            <rect x="86" y="106" width="5" height="44" rx="2" transform="rotate(-6 86 106)" />
            <ellipse cx="80" cy="108" rx="18" ry="5" transform="rotate(-24 80 108)" />
            <ellipse cx="96" cy="108" rx="17" ry="4.5" transform="rotate(20 96 108)" />
            <ellipse cx="88" cy="102" rx="16" ry="4.5" transform="rotate(2 88 102)" />
          </g>
          {/* Palm tree silhouettes on far right hill */}
          <g fill="#5C9F84" opacity="0.68">
            <rect x="1320" y="92" width="5" height="40" rx="2" transform="rotate(5 1320 92)" />
            <ellipse cx="1312" cy="94" rx="17" ry="4.5" transform="rotate(-22 1312 94)" />
            <ellipse cx="1332" cy="94" rx="16" ry="4.5" transform="rotate(24 1332 94)" />
          </g>
          {/* Foreground bank edge */}
          <path
            d="M0 198C260 184 520 206 780 192C1050 178 1280 200 1440 188V240H0V198Z"
            fill="#84CEBC"
          />
        </svg>

        {/* Sparkling Animated Lake Water Body */}
        <div
          className="relative h-full w-full overflow-hidden"
          style={{
            background:
              'linear-gradient(180deg, #86D6CE 0%, #68C6C0 28%, #7ED4CB 56%, #C6ECE4 82%, #FFF8EA 100%)',
          }}
        >
          {/* Gentle drifting sunlit wave bands */}
          <svg
            viewBox="0 0 1440 280"
            preserveAspectRatio="none"
            className="animate-water-drift absolute inset-x-0 top-2 h-24 w-[112%] -left-[6%] opacity-55"
            fill="none"
          >
            <path
              d="M0 24C140 8 280 38 420 22C560 6 700 38 840 22C980 6 1120 38 1260 22C1360 10 1410 18 1440 22"
              stroke="#E9FFFC"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M0 62C180 48 340 74 520 58C700 42 880 74 1060 58C1240 42 1360 64 1440 58"
              stroke="#DDFBF7"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>

          <svg
            viewBox="0 0 1440 280"
            preserveAspectRatio="none"
            className="animate-water-drift-reverse absolute inset-x-0 top-[40%] h-24 w-[112%] -left-[6%] opacity-45"
            fill="none"
          >
            <path
              d="M0 28C160 14 320 42 480 26C640 10 800 42 960 26C1120 10 1280 40 1440 26"
              stroke="#FFFFFF"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>

          {/* Soft golden sunlight sparkles on the lake */}
          <div className="absolute inset-x-0 top-4 h-36 opacity-75">
            <span className="animate-shimmer-pulse absolute top-3 left-[18%] h-1.5 w-12 rounded-full bg-white/80" />
            <span
              className="animate-shimmer-pulse absolute top-9 left-[72%] h-1.5 w-16 rounded-full bg-[#FFF7CF]/85"
              style={{animationDelay: '-1.2s'}}
            />
            <span
              className="animate-shimmer-pulse absolute top-16 left-[10%] h-1.5 w-10 rounded-full bg-white/75"
              style={{animationDelay: '-2.1s'}}
            />
            <span
              className="animate-shimmer-pulse absolute top-24 left-[82%] h-1.5 w-14 rounded-full bg-[#FFF7CF]/80"
              style={{animationDelay: '-0.8s'}}
            />
          </div>

          {/* Boat 1: Far lake boat with friends gliding right */}
          <div
            className="animate-boat-glide-slow absolute top-1 sm:top-2 left-0 w-28 sm:w-36 md:w-44 opacity-92"
            style={{animationDelay: '-10s'}}
          >
            <div className="animate-boat-bob-gentle">
              <BoatWithFriends
                hullColor="#A95C44"
                stripeColor="#FFE8A3"
                canopyColor="#F4B266"
                variant="friends"
              />
            </div>
          </div>

          {/* Boat 2: Big cheerful family boat gliding left (clearly visible on both sides of hero!) */}
          <div
            className="animate-boat-glide-left absolute top-[18%] sm:top-[16%] left-0 w-36 sm:w-48 md:w-56"
            style={{animationDelay: '-14s'}}
          >
            <div
              className="animate-boat-bob-gentle"
              style={{animationDelay: '-1.4s'}}
            >
              <div className="-scale-x-100">
                <BoatWithFriends
                  hullColor="#C7684D"
                  stripeColor="#FFE28A"
                  canopyColor="#EE9B6D"
                  variant="family"
                />
              </div>
            </div>
          </div>

          {/* Boat 3: Cozy duo boat with pastel parasol gliding right lower on the lake */}
          <div
            className="animate-boat-glide-med absolute top-[44%] sm:top-[42%] left-0 w-28 sm:w-40 md:w-48 opacity-95"
            style={{animationDelay: '-22s'}}
          >
            <div
              className="animate-boat-bob-gentle"
              style={{animationDelay: '-0.6s'}}
            >
              <BoatWithFriends
                hullColor="#8E5B45"
                stripeColor="#A8EDE4"
                variant="duo"
              />
            </div>
          </div>

          {/* Subtle swaying shore grass reeds in bottom corners */}
          <svg
            viewBox="0 0 110 90"
            className="absolute bottom-6 left-2 sm:left-6 w-16 sm:w-24 opacity-80"
            fill="none"
          >
            <path
              d="M18 88C16 62 12 40 6 18"
              stroke="#3B9377"
              strokeWidth="4"
              strokeLinecap="round"
              className="animate-reed-sway"
              style={{transformOrigin: '18px 88px'}}
            />
            <path
              d="M36 88C34 54 40 30 48 12"
              stroke="#4CA88B"
              strokeWidth="4.5"
              strokeLinecap="round"
              className="animate-reed-sway"
              style={{transformOrigin: '36px 88px', animationDelay: '-1s'}}
            />
            <path
              d="M54 88C54 66 60 44 68 28"
              stroke="#62BC9E"
              strokeWidth="3.5"
              strokeLinecap="round"
              className="animate-reed-sway"
              style={{transformOrigin: '54px 88px', animationDelay: '-2s'}}
            />
          </svg>

          <svg
            viewBox="0 0 110 90"
            className="absolute bottom-6 right-2 sm:right-6 w-16 sm:w-24 opacity-80 -scale-x-100"
            fill="none"
          >
            <path
              d="M18 88C16 62 12 40 6 18"
              stroke="#3B9377"
              strokeWidth="4"
              strokeLinecap="round"
              className="animate-reed-sway"
              style={{transformOrigin: '18px 88px', animationDelay: '-0.8s'}}
            />
            <path
              d="M36 88C34 54 40 30 48 12"
              stroke="#4CA88B"
              strokeWidth="4.5"
              strokeLinecap="round"
              className="animate-reed-sway"
              style={{transformOrigin: '36px 88px', animationDelay: '-1.8s'}}
            />
          </svg>
        </div>
      </div>

      {/* Gentle soft sunlit readability wash behind top headline */}
      <div
        className="absolute inset-x-0 top-0 h-[44%] sm:h-[40%]"
        style={{
          background:
            'radial-gradient(ellipse 72% 70% at 50% 34%, rgba(255,255,255,0.68) 0%, rgba(255,255,255,0.2) 60%, transparent 100%)',
        }}
      />

      {/* Smooth fade at bottom edge into page meadow-cream background */}
      <div
        className="absolute inset-x-0 bottom-0 h-20 sm:h-24"
        style={{
          background: 'linear-gradient(180deg, rgba(255,248,234,0) 0%, rgba(255,248,234,0.95) 88%, #FFF8EA 100%)',
        }}
      />
    </div>
  );
}
