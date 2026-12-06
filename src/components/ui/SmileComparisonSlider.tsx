import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

function SmileArchIllustration({ enhanced }: { enhanced: boolean }) {
  const teeth = [
    { x: 26, w: 42, h: 72, rx: 14, shiftY: enhanced ? 0 : 4, rot: enhanced ? 0 : -4 },
    { x: 72, w: 44, h: 78, rx: 15, shiftY: enhanced ? 0 : 2, rot: enhanced ? 0 : 2 },
    { x: 120, w: 54, h: 86, rx: 16, shiftY: 0, rot: enhanced ? 0 : -2 },
    { x: 180, w: 54, h: 86, rx: 16, shiftY: 0, rot: enhanced ? 0 : 2.5 },
    { x: 238, w: 44, h: 78, rx: 15, shiftY: enhanced ? 0 : 3, rot: enhanced ? 0 : -2.5 },
    { x: 286, w: 42, h: 72, rx: 14, shiftY: enhanced ? 0 : 5, rot: enhanced ? 0 : 3.5 },
  ];

  return (
    <svg
      viewBox="0 0 354 220"
      className="h-full w-full select-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={enhanced ? 'gumAfter' : 'gumBefore'} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D7A19A" />
          <stop offset="100%" stopColor="#E6B8B2" />
        </linearGradient>
        <linearGradient id={enhanced ? 'enamelAfter' : 'enamelBefore'} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={enhanced ? '#FCFBF8' : '#ECE3CE'} />
          <stop offset="68%" stopColor={enhanced ? '#F6F2EA' : '#E3D6B9'} />
          <stop offset="100%" stopColor={enhanced ? '#EAE3D4' : '#D4C3A0'} />
        </linearGradient>
        <linearGradient id="oralDepth" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#5D3734" />
          <stop offset="100%" stopColor="#3B2120" />
        </linearGradient>
      </defs>

      {/* Soft mouth cavity backdrop */}
      <rect width="354" height="220" fill={enhanced ? '#F0E7DB' : '#E9DFD1'} />
      <path
        d="M12 68C70 30 284 30 342 68V184C284 208 70 208 12 184V68Z"
        fill="url(#oralDepth)"
      />

      {/* Gingival arch */}
      <path
        d="M12 40H342V92C312 96 292 80 264 82C242 84 228 68 206 70C188 72 180 86 177 92C174 86 166 72 148 70C126 68 112 84 90 82C62 80 42 96 12 92V40Z"
        fill={enhanced ? 'url(#gumAfter)' : 'url(#gumBefore)'}
      />

      {/* Upper anterior teeth */}
      {teeth.map((t, idx) => {
        const cx = t.x + t.w / 2;
        const cy = 110 + t.shiftY;
        const chipPath =
          !enhanced && idx === 2
            ? `M ${t.x + 2} ${cy - 34} H ${t.x + t.w - 2} V ${cy + 40} L ${t.x + t.w - 14} ${cy + 34} L ${t.x + 12} ${cy + 42} L ${t.x + 2} ${cy + 38} Z`
            : null;
        return (
          <g key={idx} transform={`rotate(${t.rot} ${cx} ${cy})`}>
            {chipPath ? (
              <path
                d={chipPath}
                fill={enhanced ? 'url(#enamelAfter)' : 'url(#enamelBefore)'}
                stroke={enhanced ? '#D5CBB8' : '#BFA982'}
                strokeWidth="1.1"
              />
            ) : (
              <rect
                x={t.x}
                y={cy - 36}
                width={t.w}
                height={t.h}
                rx={t.rx}
                fill={enhanced ? 'url(#enamelAfter)' : 'url(#enamelBefore)'}
                stroke={enhanced ? '#D5CBB8' : '#BFA982'}
                strokeWidth="1.1"
              />
            )}
            {/* Subtle specular enamel highlight */}
            <rect
              x={t.x + 8}
              y={cy - 22}
              width={6}
              height={t.h * 0.45}
              rx={3}
              fill="#FFFFFF"
              fillOpacity={enhanced ? 0.6 : 0.25}
            />
          </g>
        );
      })}

      {/* Lower dental arch hint */}
      <path
        d="M52 172C94 186 260 186 302 172V198C254 206 100 206 52 198V172Z"
        fill={enhanced ? '#EDE7DA' : '#DDD0B5'}
        fillOpacity="0.9"
      />
    </svg>
  );
}

export function SmileComparisonSlider() {
  const [position, setPosition] = useState(52);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.round(Math.min(92, Math.max(8, pct))));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(8, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(92, p + 4));
    }
  };

  return (
    <div className="border border-[#183D35]/15 bg-white">
      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label="Illustrative smile shade and alignment comparison slider"
        aria-valuemin={8}
        aria-valuemax={92}
        aria-valuenow={position}
        onKeyDown={handleKeyDown}
        onPointerDown={(e) => {
          isDraggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!isDraggingRef.current) return;
          updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          isDraggingRef.current = false;
        }}
        className="relative aspect-[16/10] w-full cursor-ew-resize overflow-hidden select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D35]"
      >
        {/* Base Layer: Refined / Brightened */}
        <div className="absolute inset-0">
          <SmileArchIllustration enhanced={true} />
        </div>

        {/* Clipped Layer: Baseline */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <SmileArchIllustration enhanced={false} />
        </div>

        {/* Labels */}
        <div className="pointer-events-none absolute top-3 left-3 bg-[#183D35]/85 px-2.5 py-1 text-[11px] font-medium text-[#FAF8F3]">
          Baseline Enamel
        </div>
        <div className="pointer-events-none absolute top-3 right-3 bg-[#FAF8F3]/95 px-2.5 py-1 text-[11px] font-medium text-[#183D35]">
          Refined Shade & Contour
        </div>

        {/* Vertical divider handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-px bg-[#183D35]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-[#183D35] bg-[#FAF8F3] text-[#183D35] shadow-sm">
            <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#183D35]/12 px-5 py-3.5 text-xs text-[#183D35]/75">
        <span>Illustrative educational model · Drag handle or use arrow keys</span>
        <span className="tabular-nums text-[#183D35]/60">Comparison split: {position}%</span>
      </div>
    </div>
  );
}
