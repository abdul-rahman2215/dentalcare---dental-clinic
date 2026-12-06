import { useState } from 'react';
import type { DentistProfile, PortraitVariant } from '../../data/dentists';

function EditorialPortraitPlate({
  variant,
  name,
}: {
  variant: PortraitVariant;
  name: string;
}) {
  const palettes: Record<
    PortraitVariant,
    { bg: string; coat: string; accent: string; initials: string; hair: string; skin: string }
  > = {
    nair: {
      bg: '#EAE2D6',
      coat: '#183D35',
      accent: '#C2A478',
      initials: 'PN',
      hair: '#222826',
      skin: '#C89D7E',
    },
    mercer: {
      bg: '#E8E3DA',
      coat: '#FAF8F3',
      accent: '#183D35',
      initials: 'JM',
      hair: '#3A322C',
      skin: '#DFC1AA',
    },
    beaumont: {
      bg: '#E6ECE6',
      coat: '#183D35',
      accent: '#C2A478',
      initials: 'CB',
      hair: '#5A4638',
      skin: '#E6CBB7',
    },
    takahashi: {
      bg: '#EDE4D8',
      coat: '#284C43',
      accent: '#C2A478',
      initials: 'KT',
      hair: '#1D2220',
      skin: '#DEC0A8',
    },
  };

  const p = palettes[variant];

  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden"
      style={{ backgroundColor: p.bg }}
      role="img"
      aria-label={`Editorial studio portrait illustration of ${name}`}
    >
      {/* Subtle architectural arch frame */}
      <svg
        viewBox="0 0 300 400"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="300" height="400" fill={p.bg} />
        <path
          d="M36 372V150C36 87 87 36 150 36C213 36 264 87 264 150V372"
          stroke={p.accent}
          strokeOpacity="0.4"
          strokeWidth="1"
        />
        <circle cx="150" cy="148" r="76" fill="#FAF8F3" fillOpacity="0.55" />

        {/* Stylized editorial portrait silhouette */}
        {variant === 'nair' && (
          <g>
            <path d="M98 152C98 110 122 86 150 86C178 86 202 110 202 152V188H98V152Z" fill={p.hair} />
            <ellipse cx="150" cy="148" rx="34" ry="42" fill={p.skin} />
            <path d="M114 134C124 108 148 98 178 110C188 122 188 142 184 148C178 124 148 118 114 134Z" fill={p.hair} />
            <rect x="137" y="182" width="26" height="32" rx="10" fill={p.skin} />
            <path d="M56 400C64 274 96 226 150 226C204 226 236 274 244 400H56Z" fill={p.coat} />
            <path d="M128 226L150 282L172 226" fill="#FAF8F3" />
            <path d="M137 164C144 169 156 169 163 164" stroke="#7A4F3A" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        )}

        {variant === 'mercer' && (
          <g>
            <rect x="137" y="180" width="26" height="34" rx="10" fill={p.skin} />
            <ellipse cx="150" cy="146" rx="33" ry="41" fill={p.skin} />
            <path d="M115 135C115 104 132 90 154 90C176 90 187 107 185 132C176 114 134 114 115 135Z" fill={p.hair} />
            <rect x="125" y="135" width="20" height="14" rx="4" stroke="#183D35" strokeWidth="1.5" />
            <rect x="155" y="135" width="20" height="14" rx="4" stroke="#183D35" strokeWidth="1.5" />
            <line x1="145" y1="141" x2="155" y2="141" stroke="#183D35" strokeWidth="1.5" />
            <path d="M56 400C64 274 96 226 150 226C204 226 236 274 244 400H56Z" fill={p.coat} stroke="#183D35" strokeOpacity="0.18" />
            <path d="M129 226L150 282L171 226" fill="#183D35" />
            <path d="M139 164C146 168 154 168 161 164" stroke="#8C624C" strokeWidth="1.7" strokeLinecap="round" />
          </g>
        )}

        {variant === 'beaumont' && (
          <g>
            <circle cx="150" cy="92" r="20" fill={p.hair} />
            <rect x="138" y="182" width="24" height="32" rx="10" fill={p.skin} />
            <ellipse cx="150" cy="147" rx="32" ry="40" fill={p.skin} />
            <path d="M116 138C118 106 136 94 152 94C172 94 184 110 184 138C170 118 134 118 116 138Z" fill={p.hair} />
            <path d="M56 400C64 274 96 226 150 226C204 226 236 274 244 400H56Z" fill={p.coat} />
            <path d="M128 226L150 278L172 226" fill="#F0E7DB" />
            <path d="M138 164C145 168 155 168 162 164" stroke="#8C5E49" strokeWidth="1.7" strokeLinecap="round" />
          </g>
        )}

        {variant === 'takahashi' && (
          <g>
            <rect x="137" y="180" width="26" height="34" rx="10" fill={p.skin} />
            <ellipse cx="150" cy="146" rx="34" ry="41" fill={p.skin} />
            <path d="M114 138C114 102 132 88 152 88C174 88 188 106 186 136C174 116 136 116 114 138Z" fill={p.hair} />
            <path d="M56 400C64 274 96 226 150 226C204 226 236 274 244 400H56Z" fill={p.coat} />
            <path d="M129 226L150 282L171 226" fill="#FAF8F3" />
            <path d="M138 164C145 169 155 169 162 164" stroke="#845B46" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        )}

        {/* Fine monogram stamp at corner */}
        <text
          x="150"
          y="366"
          textAnchor="middle"
          fill="#FAF8F3"
          fillOpacity="0.85"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontSize="13"
          letterSpacing="3"
        >
          {p.initials}
        </text>
      </svg>
    </div>
  );
}

export function DentistPortrait({
  dentist,
  className = '',
}: {
  dentist: DentistProfile;
  className?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (dentist.portraitUrl && !imgFailed) {
    return (
      <img
        src={dentist.portraitUrl}
        alt={`${dentist.name}, ${dentist.title}`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover object-top ${className}`}
      />
    );
  }

  return (
    <EditorialPortraitPlate
      variant={dentist.portraitVariant ?? 'nair'}
      name={dentist.name}
    />
  );
}
