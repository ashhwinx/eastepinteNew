import React, { useId, useState } from 'react';

export default function RealisticPineTree({
  className = '',
  showStar = true,
  onClick,
  ariaLabel = 'Decorated Christmas pine tree — click for a holiday surprise',
}) {
  const uid = useId().replace(/:/g, '');
  const [lit, setLit] = useState(false);

  const handleClick = () => {
    setLit(true);
    setTimeout(() => setLit(false), 3200);
    if (onClick) {
      onClick();
    } else {
      window.dispatchEvent(new CustomEvent('eastpointe:holiday-egg'));
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={ariaLabel}
      className={`cursor-pointer group focus:outline-none ${className}`}
    >
      <svg
        viewBox="0 0 180 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible transition-transform duration-500 group-hover:scale-[1.03] origin-bottom"
      >
        <defs>
          {/* Deep realistic pine foliage gradients */}
          <linearGradient id={`${uid}-pine-dark`} x1="90" y1="24" x2="90" y2="215" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#145339" />
            <stop offset="55%" stopColor="#0B3B28" />
            <stop offset="100%" stopColor="#052116" />
          </linearGradient>
          <linearGradient id={`${uid}-pine-mid`} x1="40" y1="30" x2="140" y2="205" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E6B4B" />
            <stop offset="50%" stopColor="#114B33" />
            <stop offset="100%" stopColor="#072D1E" />
          </linearGradient>
          <linearGradient id={`${uid}-snow`} x1="90" y1="28" x2="90" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="75%" stopColor="#F5F0E6" />
            <stop offset="100%" stopColor="#D4C5B0" />
          </linearGradient>
          <linearGradient id={`${uid}-trunk`} x1="82" y1="196" x2="98" y2="226" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#5C3A21" />
            <stop offset="50%" stopColor="#7C4D2B" />
            <stop offset="100%" stopColor="#2C1E1A" />
          </linearGradient>
          <linearGradient id={`${uid}-gold`} x1="78" y1="8" x2="102" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#A67C52" />
          </linearGradient>

          {/* 3D Glass Bauble Gradients */}
          <radialGradient id={`${uid}-red-bauble`} cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#FCA5A5" />
            <stop offset="30%" stopColor="#DC2626" />
            <stop offset="85%" stopColor="#7F1D1D" />
            <stop offset="100%" stopColor="#450A0A" />
          </radialGradient>
          <radialGradient id={`${uid}-gold-bauble`} cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#FEF9C3" />
            <stop offset="35%" stopColor="#FBBF24" />
            <stop offset="85%" stopColor="#B45309" />
            <stop offset="100%" stopColor="#78350F" />
          </radialGradient>
          <radialGradient id={`${uid}-champagne-bauble`} cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#FFFBEB" />
            <stop offset="35%" stopColor="#D4C5B0" />
            <stop offset="88%" stopColor="#A67C52" />
            <stop offset="100%" stopColor="#4A3728" />
          </radialGradient>
          <radialGradient id={`${uid}-star-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDE047" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ground Snow Shadow & Drift */}
        <ellipse cx="90" cy="227" rx="74" ry="10" fill="#D4C5B0" opacity="0.35" />
        <ellipse cx="90" cy="225" rx="68" ry="8" fill="#FFFFFF" opacity="0.9" />

        {/* Wooden Trunk */}
        <path d="M81 196H99L102 224C94 226 86 226 78 224L81 196Z" fill={`url(#${uid}-trunk)`} />

        {/* Back Shadow Boughs */}
        <path
          d="M90 28L72 56L78 55L58 84L67 82L42 118L53 115L26 154L38 151L14 192C36 203 62 207 90 207C118 207 144 203 166 192L142 151L154 154L127 115L138 118L113 82L122 84L102 55L108 56L90 28Z"
          fill={`url(#${uid}-pine-dark)`}
        />

        {/* Layered Asymmetric Feathered Pine Tiers */}
        <path
          d="M90 132L52 162L57 166L32 184L42 188L16 202C34 210 54 205 68 212C82 206 96 214 112 209C128 214 148 208 164 201L140 186L149 182L124 164L130 160L90 132Z"
          fill={`url(#${uid}-pine-mid)`}
        />
        <path
          d="M90 100L58 130L64 133L40 154L50 157L26 173C45 180 62 176 76 181C90 176 105 182 120 177C134 181 146 176 155 172L133 155L142 152L118 131L124 128L90 100Z"
          fill={`url(#${uid}-pine-dark)`}
        />
        <path
          d="M90 72L64 100L70 102L48 124L57 126L38 142C55 148 70 144 82 149C95 144 108 150 120 146C130 148 137 144 143 141L124 124L132 122L111 101L117 99L90 72Z"
          fill={`url(#${uid}-pine-mid)`}
        />
        <path
          d="M90 48L70 72L75 74L58 94L65 96L50 111C64 116 76 113 87 117C98 113 110 118 121 114C126 115 129 112 131 110L116 95L123 93L106 73L111 71L90 48Z"
          fill={`url(#${uid}-pine-dark)`}
        />
        <path
          d="M90 25L77 48L82 50L68 68L75 70L63 82C73 86 82 84 90 87C98 84 107 86 117 82L106 69L112 67L99 49L104 47L90 25Z"
          fill={`url(#${uid}-pine-mid)`}
        />

        {/* Soft Sculpted Snow Resting on Branch Tips */}
        <path
          d="M90 25L80 42C84 44 88 41 91 44C94 46 97 43 100 42L90 25Z"
          fill={`url(#${uid}-snow)`}
          opacity="0.92"
        />
        <path
          d="M72 58C77 61 81 58 85 60C80 63 73 63 68 65L72 58ZM108 58C103 61 99 58 95 60C100 63 107 63 112 65L108 58Z"
          fill={`url(#${uid}-snow)`}
          opacity="0.88"
        />
        <path
          d="M54 96C62 100 68 96 74 99C66 104 58 102 49 105L54 96ZM126 96C118 100 112 96 106 99C114 104 122 102 131 105L126 96Z"
          fill={`url(#${uid}-snow)`}
          opacity="0.85"
        />
        <path
          d="M36 142C46 147 56 142 66 146C55 151 44 148 31 151L36 142ZM144 141C134 146 124 142 114 146C125 151 136 148 148 150L144 141Z"
          fill={`url(#${uid}-snow)`}
          opacity="0.85"
        />
        <path
          d="M20 191C35 196 46 190 58 194C45 200 32 197 16 199L20 191ZM160 191C145 196 134 190 122 194C135 200 148 197 164 199L160 191Z"
          fill={`url(#${uid}-snow)`}
          opacity="0.88"
        />

        {/* Subtle Draped Warm Fairy Light Strands */}
        <path
          d="M72 72C82 81 98 81 109 71M56 116C75 130 105 130 124 114M40 162C68 180 112 180 140 160"
          stroke="#FDE68A"
          strokeWidth="0.9"
          strokeOpacity={lit ? '0.9' : '0.45'}
          fill="none"
        />

        {/* Micro Fairy Lights */}
        {[
          { cx: 78, cy: 76, c: '#FDE047' },
          { cx: 91, cy: 80, c: '#FB7185' },
          { cx: 103, cy: 76, c: '#FDE047' },
          { cx: 64, cy: 121, c: '#FDE047' },
          { cx: 83, cy: 127, c: '#FEF3C7' },
          { cx: 101, cy: 126, c: '#FDE047' },
          { cx: 117, cy: 120, c: '#FB7185' },
          { cx: 48, cy: 167, c: '#FDE047' },
          { cx: 70, cy: 175, c: '#FB7185' },
          { cx: 93, cy: 177, c: '#FDE047' },
          { cx: 115, cy: 174, c: '#FEF3C7' },
          { cx: 133, cy: 165, c: '#FDE047' },
        ].map((dot, idx) => (
          <circle
            key={idx}
            cx={dot.cx}
            cy={dot.cy}
            r={lit ? 2.6 : 1.9}
            fill={dot.c}
            opacity={lit ? 1 : 0.85}
            className="transition-all duration-300"
          />
        ))}

        {/* 3D Glossy Glass Ornaments */}
        {[
          { cx: 82, cy: 62, r: 4.5, fill: `url(#${uid}-red-bauble)` },
          { cx: 100, cy: 68, r: 4, fill: `url(#${uid}-gold-bauble)` },
          { cx: 68, cy: 104, r: 5, fill: `url(#${uid}-gold-bauble)` },
          { cx: 95, cy: 108, r: 5.2, fill: `url(#${uid}-red-bauble)` },
          { cx: 115, cy: 102, r: 4.5, fill: `url(#${uid}-champagne-bauble)` },
          { cx: 54, cy: 146, r: 5.6, fill: `url(#${uid}-red-bauble)` },
          { cx: 82, cy: 151, r: 5.2, fill: `url(#${uid}-champagne-bauble)` },
          { cx: 108, cy: 148, r: 5.6, fill: `url(#${uid}-gold-bauble)` },
          { cx: 129, cy: 144, r: 4.8, fill: `url(#${uid}-red-bauble)` },
          { cx: 42, cy: 187, r: 5.8, fill: `url(#${uid}-gold-bauble)` },
          { cx: 71, cy: 191, r: 5.8, fill: `url(#${uid}-red-bauble)` },
          { cx: 101, cy: 192, r: 5.5, fill: `url(#${uid}-gold-bauble)` },
          { cx: 132, cy: 187, r: 5.8, fill: `url(#${uid}-champagne-bauble)` },
        ].map((b, idx) => (
          <g key={idx}>
            <rect x={b.cx - 1.3} y={b.cy - b.r - 1.6} width="2.6" height="2" rx="0.5" fill="#D97706" />
            <circle cx={b.cx} cy={b.cy} r={b.r} fill={b.fill} />
            <ellipse
              cx={b.cx - b.r * 0.32}
              cy={b.cy - b.r * 0.32}
              rx={b.r * 0.25}
              ry={b.r * 0.16}
              transform={`rotate(-25 ${b.cx - b.r * 0.32} ${b.cy - b.r * 0.32})`}
              fill="#FFFFFF"
              opacity="0.7"
            />
          </g>
        ))}

        {/* Faceted Brass & Gold Top Star */}
        {showStar && (
          <g>
            <circle
              cx="90"
              cy="19"
              r={lit ? 22 : 16}
              fill={`url(#${uid}-star-glow)`}
              className="transition-all duration-500 group-hover:opacity-100 opacity-75"
            />
            <path
              d="M90 5L93.8 14.5L104 15.5L96.2 22.2L98.6 32L90 26.8L81.4 32L83.8 22.2L76 15.5L86.2 14.5L90 5Z"
              fill={`url(#${uid}-gold)`}
              stroke="#FEF08A"
              strokeWidth="0.6"
            />
          </g>
        )}
      </svg>
    </button>
  );
}

