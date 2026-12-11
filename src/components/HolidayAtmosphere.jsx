import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Snowflake, Sparkles, X } from 'lucide-react';

// Warm luxury cabin fairy-light palette (champagne gold, cranberry, frosted pearl, pine emerald)
const BULB_PALETTE = [
  { core: '#FFFBEB', mid: '#FBBF24', outer: '#D97706', glow: 'rgba(251, 191, 36, 0.78)' },
  { core: '#FFF1F2', mid: '#F43F5E', outer: '#9F1239', glow: 'rgba(244, 63, 94, 0.7)' },
  { core: '#FEFCE8', mid: '#FDE68A', outer: '#A67C52', glow: 'rgba(212, 197, 176, 0.78)' },
  { core: '#ECFDF5', mid: '#34D399', outer: '#047857', glow: 'rgba(52, 211, 153, 0.68)' },
];

export default function HolidayAtmosphere({ ready = true }) {
  const canvasRef = useRef(null);
  const [festiveEnabled, setFestiveEnabled] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [sleighRunId, setSleighRunId] = useState(0);
  const [lightsChase, setLightsChase] = useState(false);
  const [cardOpen, setCardOpen] = useState(false);
  const swirlRef = useRef(0);
  const introStartedRef = useRef(false);

  const triggerSnowglobeAndSanta = useCallback(() => {
    setFestiveEnabled(true);
    swirlRef.current = performance.now() + 2400;
    setSleighRunId((n) => n + 1);
    setLightsChase(true);
    setTimeout(() => setLightsChase(false), 5000);
  }, []);

  // Respect reduced motion & trigger a gentle Santa flyby right after preloader finishes
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    if (!ready || introStartedRef.current) return;
    introStartedRef.current = true;

    const introTimer = setTimeout(() => {
      setSleighRunId((n) => n + 1);
    }, 900);

    return () => clearTimeout(introTimer);
  }, [ready]);

  // Listen to custom triggers & keyboard Easter eggs
  useEffect(() => {
    const onEgg = () => triggerSnowglobeAndSanta();
    const onOpenGift = () => {
      triggerSnowglobeAndSanta();
      setCardOpen(true);
    };

    window.addEventListener('eastpointe:holiday-egg', onEgg);
    window.addEventListener('eastpointe:open-gift', onOpenGift);

    let buffer = '';
    const onKeyDown = (e) => {
      const target = e.target;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'Escape') {
        setCardOpen(false);
        return;
      }

      if (e.key.length === 1) {
        buffer = (buffer + e.key.toLowerCase()).slice(-12);
        if (buffer.endsWith('santa') || buffer.endsWith('snow')) {
          buffer = '';
          triggerSnowglobeAndSanta();
        } else if (
          buffer.endsWith('gift') ||
          buffer.endsWith('xmas') ||
          buffer.endsWith('holiday')
        ) {
          buffer = '';
          onOpenGift();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('eastpointe:holiday-egg', onEgg);
      window.removeEventListener('eastpointe:open-gift', onOpenGift);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [triggerSnowglobeAndSanta]);

  // Multi-layer high-contrast snowfall (soft snowballs + crisp 6-point crystal flakes)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !festiveEnabled) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = width < 768 ? 45 : 85;

    const makeFlake = (fromTop = false) => {
      const isCrystal = Math.random() > 0.7;
      return {
        x: Math.random() * width,
        y: fromTop ? -18 : Math.random() * height,
        r: isCrystal ? 3.2 + Math.random() * 3.8 : 1.5 + Math.random() * 2.8,
        speedY: (isCrystal ? 0.55 : 0.65) + Math.random() * 0.95,
        speedX: (Math.random() - 0.5) * 0.38,
        vx: 0,
        vy: 0,
        alpha: isCrystal ? 0.48 + Math.random() * 0.34 : 0.6 + Math.random() * 0.32,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.022,
        isCrystal,
        phase: Math.random() * Math.PI * 2,
      };
    };

    const flakes = Array.from({ length: count }, () => makeFlake(false));

    let pointerWind = 0;
    const onMouseMove = (e) => {
      pointerWind = (e.clientX / Math.max(1, width) - 0.5) * 0.75;
    };

    window.addEventListener('resize', resize, { passive: true });
    if (window.matchMedia('(pointer: fine)').matches) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
    }

    const drawCrystal = (x, y, radius, rot, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.05;
      ctx.lineCap = 'round';

      for (let k = 0; k < 3; k++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(-radius, 0);
        ctx.lineTo(radius, 0);
        ctx.stroke();

        const tick = radius * 0.42;
        ctx.beginPath();
        ctx.moveTo(radius * 0.55, 0);
        ctx.lineTo(radius * 0.55 + tick * 0.5, -tick * 0.5);
        ctx.moveTo(radius * 0.55, 0);
        ctx.lineTo(radius * 0.55 + tick * 0.5, tick * 0.5);
        ctx.moveTo(-radius * 0.55, 0);
        ctx.lineTo(-radius * 0.55 - tick * 0.5, -tick * 0.5);
        ctx.moveTo(-radius * 0.55, 0);
        ctx.lineTo(-radius * 0.55 - tick * 0.5, tick * 0.5);
        ctx.stroke();
      }
      ctx.restore();
    };

    let rafId = 0;
    let time = 0;
    let prevSwirling = false;

    const tick = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      time += 0.016;
      const now = performance.now();
      const isSwirling = now < swirlRef.current;

      if (isSwirling && !prevSwirling) {
        for (let i = 0; i < flakes.length; i++) {
          flakes[i].vx = (Math.random() - 0.5) * 9;
          flakes[i].vy = -(4 + Math.random() * 7);
        }
      }
      prevSwirling = isSwirling;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        if (isSwirling) {
          f.vx *= 0.97;
          f.vy += 0.14;
          f.x += f.vx + Math.sin(time * 3 + f.phase) * 1.4;
          f.y += f.vy;
        } else {
          f.x += f.speedX + Math.sin(time + f.phase) * 0.38 + pointerWind;
          f.y += f.speedY;
        }

        f.rotation += f.rotSpeed;

        if (f.y > height + 20) {
          flakes[i] = makeFlake(true);
        } else if (f.y < -40) {
          f.y = height + 10;
        }
        if (f.x > width + 20) f.x = -16;
        if (f.x < -20) f.x = width + 16;

        if (f.isCrystal) {
          drawCrystal(f.x, f.y, f.r, f.rotation, f.alpha);
        } else {
          ctx.globalAlpha = f.alpha;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r + 0.75, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(148, 163, 184, 0.24)';
          ctx.fill();

          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [festiveEnabled]);

  const bulbCount = 22;

  return (
    <>
      {/* Realistic Glass Fairy String Lights with Brass Sockets & Warm Glowing Filaments */}
      {festiveEnabled && (
        <div
          aria-hidden="true"
          className="fixed top-0 inset-x-0 z-[55] pointer-events-none h-10 overflow-visible"
        >
          {/* Draped dark cord */}
          <svg
            viewBox="0 0 1440 34"
            preserveAspectRatio="none"
            className="w-full h-7 text-stone-900/60"
          >
            <path
              d="M0,4 C110,24 220,24 320,6 C430,24 540,24 640,6 C750,24 860,24 960,6 C1070,24 1180,24 1280,6 C1350,20 1400,20 1440,6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </svg>

          <div className="absolute top-0 inset-x-0 flex justify-between px-2 md:px-6">
            {Array.from({ length: bulbCount }).map((_, idx) => {
              const bulb = BULB_PALETTE[idx % BULB_PALETTE.length];
              const sag = idx % 2 === 0 ? 'translate-y-[6px]' : 'translate-y-[14px]';
              return (
                <div
                  key={idx}
                  className={`relative flex flex-col items-center ${sag} ${
                    idx % 2 === 1 ? 'hidden sm:flex' : 'flex'
                  }`}
                >
                  {/* Socket & brass collar */}
                  <span className="w-[7px] h-[5px] rounded-t-[2px] bg-gradient-to-b from-stone-700 to-stone-900 border-b border-amber-500/40" />
                  {/* Realistic teardrop glass bulb with glowing filament core */}
                  <svg
                    width="14"
                    height="20"
                    viewBox="0 0 14 20"
                    className="overflow-visible animate-bulb-twinkle -mt-[0.5px]"
                    style={{
                      animationDelay: `${(idx * 0.23) % 2.5}s`,
                      animationDuration: lightsChase ? '0.45s' : '2.8s',
                      filter: `drop-shadow(0 2px ${lightsChase ? '10px' : '6px'} ${bulb.glow})`,
                    }}
                  >
                    <defs>
                      <radialGradient id={`ep-bulb-${idx}`} cx="45%" cy="45%" r="55%">
                        <stop offset="0%" stopColor={bulb.core} />
                        <stop offset="45%" stopColor={bulb.mid} />
                        <stop offset="100%" stopColor={bulb.outer} />
                      </radialGradient>
                    </defs>
                    <path
                      d="M4.5 0H9.5C10.5 3.5 13 6.2 13 10.2C13 14.2 10.3 17.5 7 17.5C3.7 17.5 1 14.2 1 10.2C1 6.2 3.5 3.5 4.5 0Z"
                      fill={`url(#ep-bulb-${idx})`}
                    />
                    <path
                      d="M5.5 7.5C6.2 10 7.8 10 8.5 7.5"
                      stroke="#FFFFFF"
                      strokeWidth="0.9"
                      strokeLinecap="round"
                      fill="none"
                      opacity="0.9"
                    />
                    <ellipse
                      cx="4.3"
                      cy="8.2"
                      rx="1.1"
                      ry="2.6"
                      transform="rotate(14 4.3 8.2)"
                      fill="#FFFFFF"
                      opacity="0.6"
                    />
                  </svg>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Rich Multi-Layer Snowfall */}
      {festiveEnabled && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-[52]"
        />
      )}

      {/* Detailed Santa Claus & 3-Reindeer Sleigh Flyby */}
      {sleighRunId > 0 && (
        <div
          key={sleighRunId}
          aria-hidden="true"
          className="fixed top-24 left-0 z-[56] pointer-events-none animate-sleigh-fly"
        >
          <svg
            width="280"
            height="92"
            viewBox="0 0 280 92"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-52 sm:w-64 md:w-72 h-auto drop-shadow-[0_10px_18px_rgba(44,30,26,0.28)]"
          >
            <defs>
              <linearGradient id="ep-sleigh-gold" x1="15" y1="62" x2="96" y2="82" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="50%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#B45309" />
              </linearGradient>
              <linearGradient id="ep-sleigh-red" x1="20" y1="36" x2="88" y2="70" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#EF4444" />
                <stop offset="55%" stopColor="#B91C1C" />
                <stop offset="100%" stopColor="#7F1D1D" />
              </linearGradient>
              <linearGradient id="ep-reindeer-fur" x1="115" y1="20" x2="255" y2="62" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#78350F" />
                <stop offset="60%" stopColor="#5C2D16" />
                <stop offset="100%" stopColor="#3B1D0E" />
              </linearGradient>
              <radialGradient id="ep-rudolph-nose" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFE4E6" />
                <stop offset="45%" stopColor="#EF4444" />
                <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Magic Stardust Trail */}
            {[
              { x: 6, y: 66, r: 2.2, o: 0.7 },
              { x: 14, y: 58, r: 1.5, o: 0.55 },
              { x: 2, y: 54, r: 1.8, o: 0.45 },
              { x: 19, y: 74, r: 1.6, o: 0.65 },
            ].map((s, i) => (
              <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#FDE047" opacity={s.o} />
            ))}

            {/* Golden Reins */}
            <path
              d="M68 42C105 46 142 38 176 34C202 31 224 28 242 26"
              stroke="url(#ep-sleigh-gold)"
              strokeWidth="1.2"
              strokeDasharray="2 1"
              opacity="0.85"
            />
            <path
              d="M68 45C108 50 150 44 198 37"
              stroke="url(#ep-sleigh-gold)"
              strokeWidth="1"
              opacity="0.7"
            />

            {/* Gift Sack & Wrapped Presents */}
            <path d="M27 32C24 23 33 17 42 20C48 22 49 32 45 39H28L27 32Z" fill="#78350F" />
            <rect x="33" y="24" width="11" height="11" rx="1.5" fill="#15803D" />
            <path d="M38.5 24V35M33 29.5H44" stroke="#FDE047" strokeWidth="1.4" />
            <rect x="42" y="28" width="9" height="9" rx="1.5" fill="#A67C52" />
            <path d="M46.5 28V37M42 32.5H51" stroke="#FFFBEB" strokeWidth="1.2" />

            {/* Santa Claus */}
            <path d="M47 36C49 27 57 25 63 29L65 44H46L47 36Z" fill="#B91C1C" />
            <rect x="46" y="36" width="18" height="3" rx="1.5" fill="#2C1E1A" />
            <rect x="54" y="36" width="4" height="3" rx="0.6" fill="#FBBF24" />
            <path d="M60 31L71 25" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
            <circle cx="72" cy="24.5" r="2.2" fill="#FFFFFF" />
            <circle cx="57" cy="22.5" r="4.8" fill="#FDBA74" />
            <path d="M52 24C53 31 59 32 62 27C60 24 55 23 52 24Z" fill="#FFFFFF" />
            <path d="M51 20C52 12 60 10 66 13L62 19H51Z" fill="#DC2626" />
            <rect x="50" y="18.5" width="13" height="3" rx="1.5" fill="#FFFFFF" />
            <circle cx="67" cy="13.5" r="2.2" fill="#FFFFFF" />

            {/* Ornate Crimson & Gold Sleigh */}
            <path
              d="M21 36C25 36 28 40 31 44H68C75 44 82 37 86 35C90 38 89 47 82 55C76 62 66 65 53 65H31C23 65 18 57 18 46C18 40 19 36 21 36Z"
              fill="url(#ep-sleigh-red)"
            />
            <path
              d="M22 38C27 38 30 43 33 45H68C75 45 81 40 85 37"
              stroke="url(#ep-sleigh-gold)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M15 73C26 78 72 78 88 73C96 70 101 63 97 58C94 55 89 58 91 62M36 65L33 74M66 65L69 74"
              stroke="url(#ep-sleigh-gold)"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* 3 Galloping Reindeer */}
            {[
              { x: 112, y: 20, scale: 0.88, isLead: false },
              { x: 162, y: 15, scale: 0.94, isLead: false },
              { x: 214, y: 10, scale: 1.0, isLead: true },
            ].map((deer, i) => (
              <g
                key={i}
                transform={`translate(${deer.x}, ${deer.y}) scale(${deer.scale})`}
              >
                <path
                  d="M6 30C12 24 27 23 36 27L42 15L49 16L46 21L38 29C37 35 30 39 20 38C12 38 7 35 6 30Z"
                  fill="url(#ep-reindeer-fur)"
                />
                <path d="M6 30L1 27L5 33Z" fill="#FDE68A" />
                <path
                  d="M32 34L44 43L49 41M28 35L35 47M14 35L4 46M10 34L0 40"
                  stroke="#451A03"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M42 15L39 4M40 10L34 7M41 8L44 3M44 15L47 5M46 10L51 8"
                  stroke="#92400E"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path d="M35 26L41 21" stroke="#FBBF24" strokeWidth="2.2" strokeLinecap="round" />
                <circle cx="38" cy="27" r="1.8" fill="#FDE047" />
                {deer.isLead && (
                  <>
                    <circle cx="50" cy="18" r="6" fill="url(#ep-rudolph-nose)" />
                    <circle cx="50" cy="18" r="2.1" fill="#EF4444" />
                  </>
                )}
              </g>
            ))}
          </svg>
        </div>
      )}

      {/* Minimal Bottom-Left Festive Toggle */}
      <button
        type="button"
        onClick={() => setFestiveEnabled((prev) => !prev)}
        title={festiveEnabled ? 'Pause Christmas Effects' : 'Enable Christmas Effects'}
        aria-label={festiveEnabled ? 'Pause Christmas Effects' : 'Enable Christmas Effects'}
        className={`fixed bottom-6 left-6 z-[70] w-10 h-10 rounded-full border backdrop-blur-md flex items-center justify-center transition-all duration-300 cursor-pointer ${
          festiveEnabled
            ? 'bg-primary/90 border-accent/40 text-accent shadow-lg hover:scale-105 hover:bg-primary'
            : 'bg-cream/80 border-primary/15 text-primary/40 hover:text-primary'
        }`}
      >
        <Snowflake
          size={16}
          className={festiveEnabled ? 'animate-[spin_14s_linear_infinite]' : ''}
        />
      </button>

      {/* Interactive Holiday Keepsake Card */}
      {cardOpen && (
        <div
          role="dialog"
          aria-label="East Pointe Holiday Keepsake"
          className="fixed bottom-20 left-6 z-[85] max-w-xs w-[calc(100%-3rem)] bg-cream/95 backdrop-blur-2xl border border-secondary/35 rounded-2xl p-6 shadow-2xl"
        >
          <button
            type="button"
            onClick={() => setCardOpen(false)}
            aria-label="Close holiday card"
            className="absolute top-4 right-4 w-7 h-7 rounded-full bg-primary/5 hover:bg-primary/10 flex items-center justify-center text-primary/60 cursor-pointer transition-colors"
          >
            <X size={14} />
          </button>

          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={15} className="text-secondary" />
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#9F1239] font-bold">
              Season&apos;s Greetings
            </span>
          </div>

          <h4 className="font-serif font-bold text-2xl tracking-tight text-primary leading-none mb-2">
            Merry Christmas!
          </h4>
          <p className="font-sans text-xs text-stone-600 leading-relaxed mb-5">
            Warm winter wishes from East Pointe at Lake Lafayette. Slow down, gather by the fire, and enjoy a peaceful holiday season.
          </p>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={triggerSnowglobeAndSanta}
              className="py-2.5 px-3 rounded-xl bg-primary hover:bg-secondary text-white text-[10px] uppercase tracking-wider font-bold transition-colors cursor-pointer"
            >
              Fly Santa Again
            </button>
            <button
              type="button"
              onClick={() => {
                setFestiveEnabled(true);
                swirlRef.current = performance.now() + 2500;
              }}
              className="py-2.5 px-3 rounded-xl bg-white hover:bg-accent/30 text-primary border border-primary/15 text-[10px] uppercase tracking-wider font-bold transition-colors cursor-pointer"
            >
              Shake Snow
            </button>
          </div>
        </div>
      )}
    </>
  );
}
