export function FooterHills() {
  return (
    <div className="pointer-events-none relative w-full overflow-hidden leading-none" aria-hidden="true">
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="block h-24 w-full sm:h-32"
        fill="none"
      >
        {/* Distant pastel Kaptai hills */}
        <path
          d="M0 98C160 44 310 112 490 78C680 42 840 108 1060 66C1220 36 1350 74 1440 58V160H0V98Z"
          fill="#CBEAD8"
        />
        {/* Mid green hill */}
        <path
          d="M0 116C210 82 400 132 620 98C860 60 1110 124 1440 90V160H0V116Z"
          fill="#9ED9C0"
        />
        {/* Shimmering Kaptai lake water foreground */}
        <path
          d="M0 126C260 116 520 138 780 126C1040 114 1280 132 1440 124V160H0V126Z"
          fill="#70C8BE"
        />
        {/* Water ripple lines */}
        <path d="M180 142H260" stroke="#DDF7F3" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        <path d="M620 146H740" stroke="#DDF7F3" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
        <path d="M1110 140H1210" stroke="#DDF7F3" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      </svg>

      {/* Tiny rocking boat silhouette on the lake */}
      <svg
        viewBox="0 0 90 48"
        className="animate-boat-rock absolute bottom-5 left-[18%] sm:left-[26%] w-16 sm:w-20"
        fill="none"
      >
        <path d="M12 30H78L68 42H22L12 30Z" fill="#C96F53" />
        <path d="M18 30H72" stroke="#FFF4E6" strokeWidth="2.5" strokeLinecap="round" />
        {/* Little arched bamboo canopy */}
        <path d="M30 30C32 16 56 16 58 30Z" fill="#FFE28A" />
        <path d="M38 19V30M48 19V30" stroke="#D9A03B" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
