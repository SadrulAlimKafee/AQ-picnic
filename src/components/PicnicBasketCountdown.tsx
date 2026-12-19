import {useEffect, useState, useCallback, type CSSProperties} from 'react';
import {EVENT_CONFIG, padBengaliTwo, toBengaliDigits} from '../utils/bengali';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isLive: boolean;
  isPast: boolean;
}

interface Petal {
  id: number;
  color: string;
  tx: string;
  ty: string;
  rot: string;
  size: number;
  left: string;
}

const PETAL_COLORS = ['#FF7B7B', '#FFD166', '#4ECDC4', '#FF9F68', '#8CC6FF', '#F48FB1'];

function calculateTimeLeft(): TimeLeft {
  const target = new Date(EVENT_CONFIG.targetIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    // Same day (within 10 hours after 9:00 AM BST) -> live picnic day!
    const picnicEnd = target + 10 * 60 * 60 * 1000;
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isLive: now <= picnicEnd,
      isPast: now > picnicEnd,
    };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isLive: false,
    isPast: false,
  };
}

export function PicnicBasketCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft());
  const [lidOpen, setLidOpen] = useState(false);
  const [bouncing, setBouncing] = useState(false);
  const [petals, setPetals] = useState<Petal[]>([]);
  const [tapCount, setTapCount] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const triggerBasketJoy = useCallback(() => {
    setLidOpen(true);
    setBouncing(false);
    setTapCount((c) => c + 1);
    window.requestAnimationFrame(() => setBouncing(true));

    const batchId = Date.now();
    const newPetals: Petal[] = Array.from({length: 10}).map((_, i) => {
      const spread = (i - 4.5) * 26 + (Math.random() - 0.5) * 18;
      const height = -70 - Math.random() * 68;
      return {
        id: batchId + i,
        color: PETAL_COLORS[i % PETAL_COLORS.length],
        tx: `${Math.round(spread)}px`,
        ty: `${Math.round(height)}px`,
        rot: `${Math.round((Math.random() - 0.5) * 320)}deg`,
        size: 8 + Math.round(Math.random() * 6),
        left: `${42 + Math.round((Math.random() - 0.5) * 16)}%`,
      };
    });

    setPetals((prev) => [...prev.slice(-14), ...newPetals]);

    window.setTimeout(() => setLidOpen(false), 1200);
    window.setTimeout(() => {
      setPetals((prev) => prev.filter((p) => p.id < batchId));
    }, 1300);
  }, []);

  const units = [
    {
      label: 'দিন',
      value: toBengaliDigits(timeLeft.days),
      key: `d-${timeLeft.days}`,
      surface: 'bg-[#FFF0E8] border-[#FFD3BE] text-[#9E3524]',
      labelColor: 'text-[#9E4E3B]',
    },
    {
      label: 'ঘণ্টা',
      value: padBengaliTwo(timeLeft.hours),
      key: `h-${timeLeft.hours}`,
      surface: 'bg-[#FFF6DA] border-[#F8DF95] text-[#7D5200]',
      labelColor: 'text-[#845E14]',
    },
    {
      label: 'মিনিট',
      value: padBengaliTwo(timeLeft.minutes),
      key: `m-${timeLeft.minutes}`,
      surface: 'bg-[#E5F7F4] border-[#B2E8DF] text-[#0E605B]',
      labelColor: 'text-[#1D6D68]',
    },
    {
      label: 'সেকেন্ড',
      value: padBengaliTwo(timeLeft.seconds),
      key: `s-${timeLeft.seconds}`,
      surface: 'bg-[#E9F3FF] border-[#C2DCFA] text-[#1D4E7F]',
      labelColor: 'text-[#2D5D8B]',
    },
  ];

  return (
    <div className="relative mx-auto w-full max-w-xl">
      {/* Interactive Animated Picnic Basket perched above the countdown */}
      <div className="relative z-10 mx-auto -mb-5 sm:-mb-6 flex w-56 sm:w-64 flex-col items-center">
        {/* Confetti / Flower Petal Burst Layer */}
        <div
          className="pointer-events-none absolute inset-x-0 top-10 h-28 overflow-visible"
          aria-hidden="true"
        >
          {petals.map((petal) => (
            <span
              key={petal.id}
              className="animate-petal-pop absolute top-8 rounded-full"
              style={
                {
                  left: petal.left,
                  width: `${petal.size}px`,
                  height: `${petal.size * 0.78}px`,
                  backgroundColor: petal.color,
                  '--tx': petal.tx,
                  '--ty': petal.ty,
                  '--rot': petal.rot,
                } as CSSProperties
              }
            />
          ))}
        </div>

        <button
          type="button"
          onClick={triggerBasketJoy}
          onMouseEnter={() => setLidOpen(true)}
          onMouseLeave={() => setLidOpen(false)}
          aria-label="পিকনিক ঝুড়িতে ট্যাপ করুন"
          className={`group relative cursor-pointer rounded-3xl p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E55959] focus-visible:ring-offset-2 ${
            bouncing ? 'animate-basket-bounce' : 'animate-basket-bob'
          }`}
        >
          <svg
            viewBox="0 0 260 175"
            className="h-auto w-48 sm:w-56 drop-shadow-[0_14px_24px_rgba(120,78,38,0.2)]"
            fill="none"
          >
            {/* Basket ground shadow */}
            <ellipse cx="130" cy="162" rx="88" ry="10" fill="#B6D8C2" fillOpacity="0.6" />

            {/* Wicker Arch Handle */}
            <path
              d="M72 86C72 34 188 34 188 86"
              stroke="#9C602D"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M72 86C72 34 188 34 188 86"
              stroke="#C98A4B"
              strokeWidth="7"
              strokeLinecap="round"
            />

            {/* Goodies peeking inside the basket */}
            <g
              style={{
                transform: lidOpen ? 'translateY(-10px)' : 'translateY(0px)',
                transition: 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {/* Thermos */}
              <rect x="86" y="64" width="20" height="32" rx="5" fill="#46B8AE" />
              <rect x="86" y="64" width="20" height="8" rx="3" fill="#2A8A82" />
              <rect x="90" y="76" width="12" height="5" rx="2" fill="#E8FAF8" />

              {/* Golden Mango */}
              <ellipse cx="130" cy="80" rx="18" ry="13" fill="#FFC845" transform="rotate(-14 130 80)" />
              <ellipse cx="126" cy="76" rx="6" ry="3" fill="#FFE8A3" transform="rotate(-14 126 76)" />

              {/* Little Daisies */}
              <g transform="translate(158, 72)">
                <circle cx="0" cy="-6" r="4" fill="#FFFFFF" />
                <circle cx="6" cy="-1" r="4" fill="#FFFFFF" />
                <circle cx="3" cy="6" r="4" fill="#FFFFFF" />
                <circle cx="-4" cy="5" r="4" fill="#FFFFFF" />
                <circle cx="-6" cy="-2" r="4" fill="#FFFFFF" />
                <circle cx="0" cy="0" r="3.8" fill="#FFB703" />
              </g>
              <g transform="translate(174, 82) scale(0.75)">
                <circle cx="0" cy="-6" r="4" fill="#FFE4EC" />
                <circle cx="6" cy="-1" r="4" fill="#FFE4EC" />
                <circle cx="3" cy="6" r="4" fill="#FFE4EC" />
                <circle cx="-4" cy="5" r="4" fill="#FFE4EC" />
                <circle cx="-6" cy="-2" r="4" fill="#FFE4EC" />
                <circle cx="0" cy="0" r="3.8" fill="#FFD166" />
              </g>
            </g>

            {/* Basket Lid (lifts smoothly on tap/hover!) */}
            <g
              style={{
                transformOrigin: '48px 88px',
                transform: lidOpen ? 'rotate(-16deg) translateY(-4px)' : 'rotate(0deg)',
                transition: 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <rect x="44" y="76" width="172" height="16" rx="8" fill="#B57439" />
              <rect x="44" y="76" width="172" height="8" rx="4" fill="#D59A5B" />
              {/* Lid Handle Loop */}
              <rect x="116" y="69" width="28" height="8" rx="4" fill="#8D5223" />
            </g>

            {/* Coral-Cream Checkered Cloth Draping Over Rim */}
            <path
              d="M52 90H208V106C198 114 188 106 178 112C168 118 158 105 148 111C138 117 128 105 118 111C108 117 98 106 88 111C78 116 64 108 52 104V90Z"
              fill="#FFF8F1"
            />
            <clipPath id="clothClip">
              <path d="M52 90H208V106C198 114 188 106 178 112C168 118 158 105 148 111C138 117 128 105 118 111C108 117 98 106 88 111C78 116 64 108 52 104V90Z" />
            </clipPath>
            <g clipPath="url(#clothClip)">
              {[52, 76, 100, 124, 148, 172, 196].map((x) => (
                <rect key={x} x={x} y="90" width="12" height="28" fill="#FF8C82" fillOpacity="0.65" />
              ))}
              <rect x="52" y="96" width="156" height="8" fill="#E55959" fillOpacity="0.35" />
            </g>

            {/* Main Woven Basket Body */}
            <path
              d="M56 102H204L190 156C188.5 161 184 164 179 164H81C76 164 71.5 161 70 156L56 102Z"
              fill="#DFA462"
            />
            {/* Horizontal Wicker Weave Stripes */}
            <path d="M59 114H201" stroke="#B7753A" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M62 126H198" stroke="#B7753A" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M65 138H195" stroke="#B7753A" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M68 150H192" stroke="#B7753A" strokeWidth="3.5" strokeLinecap="round" />

            {/* Vertical Wicker Ribs */}
            {[84, 106, 130, 154, 176].map((x) => (
              <path
                key={x}
                d={`M${x} 102L${130 + (x - 130) * 0.86} 163`}
                stroke="#C58343"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.7"
              />
            ))}

            {/* Highlight Rim */}
            <rect x="50" y="88" width="160" height="10" rx="5" fill="#C98A4B" />
            <rect x="50" y="88" width="160" height="4" rx="2" fill="#EBB97E" />

            {/* Cute Leather Strap Buckles */}
            <rect x="94" y="86" width="10" height="22" rx="3" fill="#7F4622" />
            <rect x="95.5" y="96" width="7" height="6" rx="1.5" fill="#FFD166" />
            <rect x="156" y="86" width="10" height="22" rx="3" fill="#7F4622" />
            <rect x="157.5" y="96" width="7" height="6" rx="1.5" fill="#FFD166" />
          </svg>
        </button>
      </div>

      {/* Countdown Board */}
      <div className="relative rounded-3xl border border-white/90 bg-white/88 px-4 pt-8 pb-6 sm:px-7 sm:pt-9 sm:pb-7 shadow-[0_20px_50px_-20px_rgba(32,90,115,0.22)] backdrop-blur-md">
        {timeLeft.isLive ? (
          <div className="py-4 text-center">
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#E55959]">
              আজই সেই পিকনিকের দিন!
            </p>
            <p className="mt-1 text-sm sm:text-base text-[#42606D]">
              চলে আসুন লেকশোর রিসোর্ট, কাপ্তাইয়ে — আড্ডা শুরু হচ্ছে।
            </p>
          </div>
        ) : timeLeft.isPast ? (
          <div className="py-4 text-center">
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#158B84]">
              চমৎকার স্মৃতি হয়ে থাকলো এই পিকনিক!
            </p>
            <p className="mt-1 text-sm sm:text-base text-[#42606D]">
              সবাইকে ধন্যবাদ। পরবর্তী আয়োজনে আবার দেখা হবে ইনশাআল্লাহ।
            </p>
          </div>
        ) : (
          <>
            <p className="mb-4 text-center text-sm font-medium text-[#42606D]">
              পিকনিক শুরু হতে বাকি আর মাত্র
            </p>
            <div className="grid grid-cols-4 gap-2.5 sm:gap-4" role="timer" aria-live="polite">
              {units.map((unit) => (
                <div
                  key={unit.label}
                  className={`flex flex-col items-center justify-center rounded-2xl border px-2 py-3 sm:py-4 transition-transform duration-200 ${unit.surface}`}
                >
                  <span
                    key={unit.key}
                    className="animate-number-tick font-display text-3xl sm:text-5xl font-extrabold leading-none tabular-nums"
                  >
                    {unit.value}
                  </span>
                  <span className={`mt-1.5 text-xs sm:text-sm font-semibold ${unit.labelColor}`}>
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-center text-xs sm:text-sm text-[#42606D]">
              {tapCount > 0
                ? 'দারুণ! পিকনিকের আনন্দ শুরু হয়ে গেছে'
                : 'ছোট্ট চমকের জন্য ঝুড়িটিতে ট্যাপ করে দেখুন'}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
