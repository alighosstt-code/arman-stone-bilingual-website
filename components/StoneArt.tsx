"use client";

import { useId } from "react";

interface StoneArtProps {
  palette: [string, string, string];
  variant?: number;
  label: string;
  className?: string;
}

/**
 * Locally rendered SVG stone artwork. It keeps the sample self-contained and
 * avoids unstable hotlinked photography while still giving each stone a
 * distinct mineral character.
 */
export function StoneArt({ palette, variant = 0, label, className }: StoneArtProps) {
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const gradientId = `stone-${rawId}`;
  const shift = (variant % 6) * 34;

  return (
    <svg className={className} viewBox="0 0 800 600" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette[2]} />
          <stop offset="48%" stopColor={palette[0]} />
          <stop offset="100%" stopColor={palette[1]} />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill={`url(#${gradientId})`} />
      <path d={`M ${120 + shift} 600 L ${120 + shift} 250 Q ${400 + shift / 2} ${-40 + shift} ${680 - shift} 250 L ${680 - shift} 600 Z`} fill="#ffffff" opacity="0.16" />
      <path d={`M ${205 + shift} 600 L ${205 + shift} 300 Q 400 ${70 + shift} ${595 - shift} 300 L ${595 - shift} 600 Z`} fill="#000000" opacity="0.10" />
      <g fill="none" stroke="#ffffff" strokeLinecap="round" opacity="0.5">
        <path d={`M -40 ${130 + shift} C 180 ${70 + shift}, 300 ${240 - shift}, 520 ${150 + shift} S 760 ${90 + shift}, 850 ${180 - shift}`} strokeWidth="3" />
        <path d={`M -30 ${300 - shift} C 170 ${380 - shift}, 330 ${230 + shift}, 540 ${330 - shift} S 760 ${420 - shift}, 850 ${330 + shift}`} strokeWidth="2" />
        <path d={`M 80 640 C 220 ${430 + shift}, 390 ${520 - shift}, 560 ${410 + shift} S 740 ${330 - shift}, 850 ${430 + shift}`} strokeWidth="2" />
      </g>
      <g fill="none" stroke="#2b2118" strokeLinecap="round" opacity="0.18">
        <path d={`M -20 ${205 + shift} C 190 ${150 + shift}, 330 ${310 - shift}, 560 ${220 + shift} S 760 ${170 - shift}, 840 ${250 + shift}`} strokeWidth="7" />
        <path d={`M 40 620 C 210 ${470 - shift}, 390 ${560 - shift}, 580 ${455 + shift} S 750 ${390 - shift}, 840 ${480 + shift}`} strokeWidth="5" />
      </g>
      <g fill="#ffffff" opacity="0.28">
        {Array.from({ length: 34 }).map((_, index) => {
          const x = (index * 173 + variant * 47) % 800;
          const y = (index * 109 + variant * 31) % 600;
          const r = 1 + ((index + variant) % 3);
          return <circle key={index} cx={x} cy={y} r={r} />;
        })}
      </g>
      <rect x="28" y="28" width="744" height="544" fill="none" stroke="#ffffff" strokeOpacity="0.35" />
    </svg>
  );
}
