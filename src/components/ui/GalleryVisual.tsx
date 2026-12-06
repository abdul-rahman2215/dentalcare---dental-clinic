import { useState } from 'react';
import type { ArchitecturalPlateVariant, GalleryItem } from '../../data/gallery';

function ArchitecturalPlateSvg({
  variant,
  title,
}: {
  variant: ArchitecturalPlateVariant;
  title: string;
}) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#F0E7DB]"
      role="img"
      aria-label={title}
    >
      <svg viewBox="0 0 400 320" className="h-full w-full" fill="none">
        <rect width="400" height="320" fill="#F0E7DB" />
        <rect x="20" y="20" width="360" height="280" stroke="#183D35" strokeOpacity="0.16" />

        {variant === 'lounge-study' && (
          <g>
            <rect x="48" y="48" width="304" height="224" fill="#FAF8F3" />
            <path d="M120 272V140C120 96 156 60 200 60C244 60 280 96 280 140V272" stroke="#C2A478" strokeWidth="1.5" />
            <rect x="142" y="184" width="116" height="54" rx="18" fill="#183D35" />
            <rect x="132" y="210" width="136" height="34" rx="8" fill="#183D35" />
            <circle cx="298" cy="222" r="22" fill="#E6DDD0" stroke="#C2A478" />
            <rect x="292" y="182" width="12" height="20" rx="2" fill="#A8B9A4" />
            <line x1="200" y1="60" x2="200" y2="115" stroke="#C2A478" strokeWidth="1.2" />
            <circle cx="200" cy="122" r="12" fill="#F0E7DB" stroke="#C2A478" strokeWidth="1.4" />
          </g>
        )}

        {variant === 'consultation-elevation' && (
          <g>
            <rect x="44" y="48" width="312" height="224" fill="#E8ECE6" />
            <rect x="78" y="74" width="110" height="140" fill="#FAF8F3" stroke="#C2A478" />
            <path d="M133 96C116 122 116 164 133 190C150 164 150 122 133 96Z" fill="#A8B9A4" fillOpacity="0.55" />
            <rect x="218" y="110" width="108" height="72" fill="#183D35" />
            <circle cx="272" cy="146" r="18" stroke="#C2A478" strokeWidth="1.4" />
            <line x1="68" y1="234" x2="332" y2="234" stroke="#183D35" strokeWidth="2.5" />
            <line x1="94" y1="234" x2="94" y2="272" stroke="#183D35" strokeWidth="2" />
            <line x1="306" y1="234" x2="306" y2="272" stroke="#183D35" strokeWidth="2" />
          </g>
        )}

        {variant === 'suite-lighting' && (
          <g>
            <rect x="48" y="44" width="304" height="232" fill="#FAF8F3" />
            <rect x="64" y="60" width="90" height="200" fill="#E4ECE6" stroke="#183D35" strokeOpacity="0.18" />
            <line x1="172" y1="64" x2="334" y2="64" stroke="#C2A478" strokeWidth="3" />
            <path d="M180 202C180 186 198 176 226 176H298C314 176 322 184 322 198V216H180V202Z" fill="#E7DDD0" stroke="#183D35" strokeOpacity="0.35" />
            <rect x="228" y="216" width="44" height="38" fill="#C2A478" fillOpacity="0.45" />
            <line x1="250" y1="74" x2="250" y2="122" stroke="#183D35" strokeWidth="1.6" />
            <path d="M230 122H270L262 134H238L230 122Z" fill="#183D35" />
          </g>
        )}

        {variant === 'cbct-optics' && (
          <g>
            <rect x="48" y="48" width="304" height="224" fill="#183D35" />
            <circle cx="200" cy="160" r="78" stroke="#C2A478" strokeOpacity="0.45" strokeDasharray="4 4" />
            <circle cx="200" cy="160" r="50" stroke="#FAF8F3" strokeOpacity="0.35" />
            <path d="M174 134C174 118 186 110 200 114C214 110 226 118 226 134C226 154 215 170 212 198C210 206 204 202 200 176C196 202 190 206 188 198C185 170 174 154 174 134Z" fill="#FAF8F3" fillOpacity="0.9" />
            <line x1="90" y1="160" x2="310" y2="160" stroke="#C2A478" strokeOpacity="0.55" />
            <line x1="200" y1="72" x2="200" y2="248" stroke="#C2A478" strokeOpacity="0.55" />
          </g>
        )}

        {variant === 'sterilization-flow' && (
          <g>
            <rect x="48" y="48" width="304" height="224" fill="#FAF8F3" />
            <rect x="74" y="102" width="70" height="116" fill="#E8ECE6" stroke="#183D35" strokeOpacity="0.3" />
            <rect x="165" y="102" width="70" height="116" fill="#F0E7DB" stroke="#183D35" strokeOpacity="0.3" />
            <rect x="256" y="102" width="70" height="116" fill="#183D35" />
            <path d="M148 160H161" stroke="#C2A478" strokeWidth="2" />
            <path d="M239 160H252" stroke="#C2A478" strokeWidth="2" />
            <circle cx="109" cy="150" r="14" stroke="#183D35" strokeOpacity="0.5" />
            <circle cx="200" cy="150" r="14" stroke="#183D35" strokeOpacity="0.5" />
            <circle cx="291" cy="150" r="14" stroke="#C2A478" />
          </g>
        )}

        {variant === 'courtyard-corridor' && (
          <g>
            <rect x="48" y="48" width="304" height="224" fill="#EAE2D6" />
            <path d="M90 272V128C90 88 122 56 162 56H238C278 56 310 88 310 128V272" fill="#FAF8F3" stroke="#183D35" strokeOpacity="0.2" />
            <path d="M140 272V148C140 120 162 98 190 98H210C238 98 260 120 260 148V272" fill="#A8B9A4" fillOpacity="0.35" />
            <line x1="48" y1="242" x2="352" y2="242" stroke="#C2A478" strokeOpacity="0.55" />
          </g>
        )}
      </svg>
    </div>
  );
}

export function GalleryVisual({
  item,
  className = '',
}: {
  item: GalleryItem;
  className?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (item.imageUrl && !imgFailed) {
    return (
      <img
        src={item.imageUrl}
        alt={`${item.title} — ${item.caption}`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <ArchitecturalPlateSvg
      variant={item.plateVariant ?? 'lounge-study'}
      title={item.title}
    />
  );
}
