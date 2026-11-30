interface HydrangeaClusterProps {
  className?: string;
  flip?: boolean;
}

/**
 * Art-directed Blue Hydrangea, White Jasmine & Eucalyptus botanical cluster
 * matching the signature floral corners of the royal-navy luxury invitation.
 */
export function HydrangeaCluster({
  className = '',
  flip = false,
}: HydrangeaClusterProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 150 150"
      fill="none"
      className={`pointer-events-none select-none drop-shadow-[0_6px_14px_rgba(6,40,83,0.22)] ${flip ? '-scale-x-100' : ''} ${className}`}
    >
      {/* Fine dark navy berry twigs */}
      <g stroke="#1E4152" strokeWidth="1.35" strokeLinecap="round">
        <path d="M88 58 Q108 36 132 14" />
        <path d="M98 76 Q120 66 142 56" />
        <path d="M72 98 Q94 118 118 138" />
        <path d="M52 54 Q34 34 18 14" />
        <path d="M44 96 Q24 114 14 134" />
      </g>
      <g fill="#14325B">
        <circle cx="132" cy="14" r="2.9" />
        <circle cx="122" cy="24" r="2.3" />
        <circle cx="139" cy="28" r="2.1" />
        <circle cx="142" cy="56" r="2.6" />
        <circle cx="130" cy="64" r="2.0" />
        <circle cx="118" cy="138" r="2.6" />
        <circle cx="126" cy="126" r="2.1" />
        <circle cx="18" cy="14" r="2.5" />
        <circle cx="28" cy="23" r="2.1" />
        <circle cx="14" cy="134" r="2.4" />
      </g>

      {/* Deep teal & eucalyptus leaves with botanical veins */}
      <g>
        <g transform="translate(80, 64) rotate(32)">
          <path d="M0 0 C-11 -10 -14 -30 0 -46 C14 -30 11 -10 0 0 Z" fill="#234448" stroke="#183236" strokeOpacity="0.35" strokeWidth="0.7" />
          <path d="M0 -3 V-41" stroke="#7CA09E" strokeOpacity="0.45" strokeWidth="0.8" />
          <path d="M0 -14 L-6 -20 M0 -24 L-7 -30 M0 -16 L6 -22 M0 -26 L7 -32" stroke="#7CA09E" strokeOpacity="0.35" strokeWidth="0.55" />
        </g>
        <g transform="translate(86, 82) rotate(94)">
          <path d="M0 0 C-11 -10 -14 -32 0 -48 C14 -32 11 -10 0 0 Z" fill="#365F60" stroke="#183236" strokeOpacity="0.35" strokeWidth="0.7" />
          <path d="M0 -3 V-42" stroke="#7CA09E" strokeOpacity="0.45" strokeWidth="0.8" />
        </g>
        <g transform="translate(70, 96) rotate(168)">
          <path d="M0 0 C-11 -10 -14 -30 0 -45 C14 -30 11 -10 0 0 Z" fill="#254C4F" stroke="#183236" strokeOpacity="0.35" strokeWidth="0.7" />
          <path d="M0 -3 V-40" stroke="#7CA09E" strokeOpacity="0.45" strokeWidth="0.8" />
        </g>
        <g transform="translate(52, 90) rotate(-132)">
          <path d="M0 0 C-11 -10 -14 -30 0 -46 C14 -30 11 -10 0 0 Z" fill="#406667" stroke="#183236" strokeOpacity="0.35" strokeWidth="0.7" />
          <path d="M0 -3 V-41" stroke="#7CA09E" strokeOpacity="0.45" strokeWidth="0.8" />
        </g>
        <g transform="translate(54, 66) rotate(-72)">
          <path d="M0 0 C-10 -9 -13 -28 0 -43 C13 -28 10 -9 0 0 Z" fill="#2B5658" stroke="#183236" strokeOpacity="0.35" strokeWidth="0.7" />
          <path d="M0 -3 V-38" stroke="#7CA09E" strokeOpacity="0.45" strokeWidth="0.8" />
        </g>
        <g transform="translate(68, 52) rotate(-12)">
          <path d="M0 0 C-11 -10 -14 -28 0 -44 C14 -28 11 -10 0 0 Z" fill="#3D6D6C" stroke="#183236" strokeOpacity="0.35" strokeWidth="0.7" />
          <path d="M0 -3 V-39" stroke="#7CA09E" strokeOpacity="0.45" strokeWidth="0.8" />
        </g>
      </g>

      {/* Blue Hydrangea florets cluster */}
      <g>
        {/* Outer medium-blue blossoms */}
        {[
          { cx: 56, cy: 66, r: 9.5, fill: '#4E7EC0' },
          { cx: 74, cy: 54, r: 10, fill: '#6B9BD2' },
          { cx: 92, cy: 64, r: 9.5, fill: '#5789C9' },
          { cx: 94, cy: 84, r: 9.5, fill: '#4674B3' },
          { cx: 78, cy: 98, r: 10, fill: '#6495CF' },
          { cx: 56, cy: 96, r: 9.5, fill: '#4A79BA' },
          { cx: 44, cy: 82, r: 9, fill: '#79A8DC' },
        ].map((floret, i) => (
          <g key={i} transform={`translate(${floret.cx}, ${floret.cy})`}>
            <circle cx="-5" cy="-4" r={floret.r * 0.58} fill={floret.fill} />
            <circle cx="5" cy="-4" r={floret.r * 0.58} fill={floret.fill} />
            <circle cx="-5" cy="4" r={floret.r * 0.58} fill={floret.fill} />
            <circle cx="5" cy="4" r={floret.r * 0.58} fill={floret.fill} />
            <circle cx="0" cy="0" r="2.2" fill="#E9F2FB" />
          </g>
        ))}

        {/* Inner light periwinkle & sky-blue florets */}
        {[
          { cx: 70, cy: 70, r: 10, fill: '#8EB8E6' },
          { cx: 84, cy: 76, r: 9, fill: '#7BA9DE' },
          { cx: 64, cy: 84, r: 9.5, fill: '#9BC3ED' },
          { cx: 76, cy: 84, r: 8.5, fill: '#5D8ECB' },
        ].map((floret, i) => (
          <g key={`inner-${i}`} transform={`translate(${floret.cx}, ${floret.cy})`}>
            <circle cx="-4.5" cy="-4" r={floret.r * 0.56} fill={floret.fill} />
            <circle cx="4.5" cy="-4" r={floret.r * 0.56} fill={floret.fill} />
            <circle cx="-4.5" cy="4" r={floret.r * 0.56} fill={floret.fill} />
            <circle cx="4.5" cy="4" r={floret.r * 0.56} fill={floret.fill} />
            <circle cx="0" cy="0" r="2" fill="#FAF8F4" />
          </g>
        ))}
      </g>

      {/* Crisp white jasmine blossoms with warm champagne-gold centers */}
      {[
        { cx: 48, cy: 74, s: 1 },
        { cx: 98, cy: 72, s: 0.95 },
        { cx: 68, cy: 106, s: 0.9 },
        { cx: 82, cy: 48, s: 0.85 },
      ].map((blossom, i) => (
        <g
          key={`jasmine-${i}`}
          transform={`translate(${blossom.cx}, ${blossom.cy}) scale(${blossom.s})`}
        >
          <ellipse cx="0" cy="-6" rx="3.4" ry="5.5" fill="#FFFFFF" />
          <ellipse cx="0" cy="6" rx="3.4" ry="5.5" fill="#FFFFFF" />
          <ellipse cx="-6" cy="0" rx="5.5" ry="3.4" fill="#FFFFFF" />
          <ellipse cx="6" cy="0" rx="5.5" ry="3.4" fill="#FFFFFF" />
          <circle cx="0" cy="0" r="2.8" fill="#D5A94E" />
        </g>
      ))}
    </svg>
  );
}

interface GoldHeartSealProps {
  className?: string;
}

/**
 * Sculpted metallic champagne-gold wax seal embossed with a minimalist heart.
 */
export function GoldHeartSeal({ className = 'h-16 w-16' }: GoldHeartSealProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 88 88"
      fill="none"
      className={`drop-shadow-[0_6px_12px_rgba(7,21,46,0.45)] ${className}`}
    >
      <defs>
        <radialGradient id="waxGoldOuter" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#EBD08A" />
          <stop offset="48%" stopColor="#C99A44" />
          <stop offset="85%" stopColor="#9B7124" />
          <stop offset="100%" stopColor="#7C5718" />
        </radialGradient>
        <radialGradient id="waxGoldInner" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#DFBE72" />
          <stop offset="65%" stopColor="#B88A36" />
          <stop offset="100%" stopColor="#926A22" />
        </radialGradient>
      </defs>

      {/* Organic slightly irregular hand-poured wax rim */}
      <path
        d="M44 4C56 4 68 8 75 16C82 24 85 35 84 46C83 58 78 69 69 76C60 83 49 85 38 84C26 83 15 77 9 67C3 57 3 44 6 33C9 21 17 11 28 7C33 5 38 4 44 4Z"
        fill="url(#waxGoldOuter)"
      />
      {/* Recessed stamp well */}
      <circle
        cx="44"
        cy="44"
        r="29"
        fill="url(#waxGoldInner)"
        stroke="#F2DC9F"
        strokeOpacity="0.45"
        strokeWidth="1.4"
      />
      <circle
        cx="44"
        cy="44"
        r="25"
        stroke="#7A5517"
        strokeOpacity="0.35"
        strokeWidth="1"
      />

      {/* Embossed Heart */}
      <path
        d="M44 58.5C44 58.5 29.5 49.4 29.5 39.2C29.5 34.4 33.2 31 37.6 31C40.5 31 42.8 32.6 44 34.8C45.2 32.6 47.5 31 50.4 31C54.8 31 58.5 34.4 58.5 39.2C58.5 49.4 44 58.5 44 58.5Z"
        fill="#D8B362"
        stroke="#7F5919"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M44 55.6C44 55.6 32.2 47.8 32.2 39.4C32.2 35.8 34.9 33.3 38.1 33.3C40.4 33.3 42.4 34.7 44 37C45.6 34.7 47.6 33.3 49.9 33.3C53.1 33.3 55.8 35.8 55.8 39.4C55.8 47.8 44 55.6 44 55.6Z"
        stroke="#F6E3AD"
        strokeOpacity="0.55"
        strokeWidth="0.9"
      />
    </svg>
  );
}

/**
 * Subtle classical palace pediment, dome & colonnade etched softly into the ivory
 * paper backdrop, matching the exact airy architectural watermark of the reference.
 */
export function ArchitecturalBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-0 flex justify-center overflow-hidden"
    >
      <svg
        viewBox="0 0 640 760"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
        className="h-[760px] w-full max-w-[680px] opacity-[0.14]"
      >
        <defs>
          <linearGradient id="palaceFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9C9284" stopOpacity="0.15" />
            <stop offset="35%" stopColor="#8E8375" stopOpacity="0.85" />
            <stop offset="85%" stopColor="#8E8375" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#F7F4EF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g
          stroke="url(#palaceFade)"
          strokeWidth="1.2"
          fill="url(#palaceFade)"
          fillOpacity="0.14"
        >
          {/* Side dome cupola */}
          <path d="M510 55 L510 35 M505 42 L515 42" strokeWidth="1.4" />
          <path d="M482 115 C482 80 496 62 510 55 C524 62 538 80 538 115 Z" />
          <rect x="476" y="115" width="68" height="20" />
          <rect x="472" y="135" width="76" height="90" />
          <path
            d="M490 210 V160 C490 148 502 142 510 142 C518 142 530 148 530 160 V210 Z"
            fillOpacity="0.24"
          />
          {/* Central classical pediment & entablature */}
          <polygon points="150,235 320,175 490,235" fillOpacity="0.12" />
          <rect x="60" y="235" width="520" height="18" />
          <rect x="70" y="253" width="500" height="390" fillOpacity="0.06" />
          {/* Classical columns */}
          <rect x="96" y="253" width="22" height="370" fillOpacity="0.08" />
          <rect x="168" y="253" width="22" height="370" fillOpacity="0.08" />
          <rect x="240" y="253" width="22" height="370" fillOpacity="0.08" />
          <rect x="378" y="253" width="22" height="370" fillOpacity="0.08" />
          <rect x="450" y="253" width="22" height="370" fillOpacity="0.08" />
          <rect x="522" y="253" width="22" height="370" fillOpacity="0.08" />
          {/* Tall arched windows */}
          <path d="M290 610 V340 C290 315 304 302 320 302 C336 302 350 315 350 340 V610 Z" />
          <line x1="65" y1="223" x2="575" y2="223" strokeOpacity="0.5" />
          <line x1="50" y1="623" x2="590" y2="623" strokeOpacity="0.5" />
        </g>
      </svg>
    </div>
  );
}

interface EditorialCoupleIllustrationProps {
  variant?: 'full' | 'bride' | 'groom';
  className?: string;
}

/**
 * Faceless minimalist fashion-editorial wedding couple illustration
 * matching the serene emerald-teal & ivory aesthetic of the reference portrait card.
 */
export function EditorialCoupleIllustration({
  variant = 'full',
  className = '',
}: EditorialCoupleIllustrationProps) {
  if (variant === 'bride') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 180 230"
        fill="none"
        className={className}
      >
        <rect width="180" height="230" fill="#F8F7F4" />
        {/* Veil */}
        <path
          d="M52 72C52 38 72 22 90 22C108 22 128 38 128 72L144 230H36L52 72Z"
          fill="#1B4B4D"
          fillOpacity="0.88"
        />
        {/* Hair frame */}
        <ellipse cx="90" cy="64" rx="22" ry="26" fill="#231D1A" />
        {/* Faceless head & neck */}
        <ellipse cx="90" cy="66" rx="16" ry="20" fill="#E3C3A8" />
        <rect x="84" y="83" width="12" height="14" rx="5" fill="#D9B596" />
        {/* Pearl necklace */}
        <path
          d="M78 96C84 102 96 102 102 96"
          stroke="#F7F1E5"
          strokeWidth="2.4"
          strokeDasharray="1.5 3"
          strokeLinecap="round"
        />
        {/* Emerald gown */}
        <path
          d="M64 106C72 97 108 97 116 106L134 230H46L64 106Z"
          fill="#123C3E"
        />
        {/* Subtle gold embroidery lines */}
        <path
          d="M74 114C86 122 94 122 106 114M68 148C84 156 96 156 112 148M62 184C82 192 98 192 118 184"
          stroke="#D7B776"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeDasharray="3 4"
        />
        {/* Draped sheer veil edge */}
        <path
          d="M54 78C46 122 44 176 42 230M126 78C134 122 136 176 138 230"
          stroke="#C5A059"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  if (variant === 'groom') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 180 230"
        fill="none"
        className={className}
      >
        <rect width="180" height="230" fill="#F8F7F4" />
        {/* Traditional white turban / imama */}
        <ellipse cx="90" cy="54" rx="26" ry="22" fill="#ECEAE4" />
        <path
          d="M66 54C78 44 102 44 114 54"
          stroke="#D8D4CB"
          strokeWidth="1.6"
        />
        <path
          d="M68 62C80 54 100 54 112 62"
          stroke="#D8D4CB"
          strokeWidth="1.4"
        />
        {/* Faceless head & neck */}
        <path
          d="M74 62C74 78 81 88 90 88C99 88 106 78 106 62Z"
          fill="#C29B7B"
        />
        <rect x="83" y="84" width="14" height="14" rx="5" fill="#B58D6D" />
        {/* Crisp white ceremonial thobe / jalabiya */}
        <path
          d="M54 108C64 96 116 96 126 108L142 230H38L54 108Z"
          fill="#F5F4F0"
          stroke="#DFDCD4"
          strokeWidth="1.2"
        />
        {/* Center placket */}
        <line x1="90" y1="98" x2="90" y2="165" stroke="#D5D1C8" strokeWidth="1.5" />
        {/* Ceremonial shawl fold */}
        <path
          d="M60 104L78 230M120 104L104 230"
          stroke="#E5E1D8"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-label="رسم تحريري بسيط للعروسين"
      viewBox="0 0 360 440"
      fill="none"
      className={className}
    >
      <defs>
        <linearGradient id="studioBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FAF9F6" />
          <stop offset="100%" stopColor="#F0EEE8" />
        </linearGradient>
      </defs>
      <rect width="360" height="440" fill="url(#studioBg)" />

      {/* Subtle studio arch backdrop */}
      <path
        d="M54 440V145C54 74 110 24 180 24C250 24 306 74 306 145V440"
        fill="#FFFFFF"
        fillOpacity="0.65"
        stroke="#E7E1D6"
        strokeWidth="1.2"
      />

      {/* Groom (left in visual frame, right-side partner) */}
      <g transform="translate(154, 40)">
        {/* Turban / Imama */}
        <ellipse cx="82" cy="64" rx="33" ry="27" fill="#F2F0EB" stroke="#DFDCD3" strokeWidth="1" />
        <path d="M51 64C68 51 96 51 113 64" stroke="#D7D3C9" strokeWidth="1.6" />
        <path d="M55 74C71 63 93 63 109 74" stroke="#D7D3C9" strokeWidth="1.4" />
        {/* Faceless head & neck */}
        <path d="M63 74C63 95 72 108 82 108C92 108 101 95 101 74Z" fill="#C49C7B" />
        <rect x="74" y="103" width="16" height="17" rx="6" fill="#B58D6E" />
        {/* Ceremonial white thobe & shawl */}
        <path
          d="M34 134C48 118 116 118 130 134L154 400H14L34 134Z"
          fill="#F9F8F5"
          stroke="#E1DDD4"
          strokeWidth="1.4"
        />
        <line x1="82" y1="120" x2="82" y2="210" stroke="#DDD8CE" strokeWidth="1.6" />
        <path d="M46 126C62 195 62 290 56 400" stroke="#E8E4DC" strokeWidth="2" />
        <path d="M118 126C106 195 108 290 116 400" stroke="#E8E4DC" strokeWidth="2" />
        {/* Ceremonial sword / cane accent */}
        <line x1="94" y1="242" x2="144" y2="398" stroke="#1C3449" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="94" y1="242" x2="144" y2="398" stroke="#D7B776" strokeWidth="1.2" strokeDasharray="3 5" />
        <circle cx="93" cy="240" r="6" fill="#C9A255" />
        {/* Groom hand */}
        <ellipse cx="92" cy="242" rx="9" ry="7" fill="#C49C7B" />
      </g>

      {/* Bride (foreground right-side visual balance) */}
      <g transform="translate(24, 62)">
        {/* Flowing sheer emerald veil */}
        <path
          d="M66 84C66 42 88 22 110 22C132 22 154 42 154 84L184 378H26L66 84Z"
          fill="#174548"
          fillOpacity="0.92"
        />
        {/* Hair & faceless silhouette */}
        <ellipse cx="110" cy="70" rx="26" ry="30" fill="#221C19" />
        <ellipse cx="110" cy="73" rx="19" ry="23" fill="#E3C4AA" />
        <rect x="103" y="93" width="14" height="16" rx="5" fill="#D7B497" />
        {/* Necklace */}
        <path
          d="M95 110C104 118 116 118 125 110"
          stroke="#F7F1E5"
          strokeWidth="2.8"
          strokeDasharray="1.8 3.2"
          strokeLinecap="round"
        />
        {/* Sculpted emerald couture gown */}
        <path
          d="M74 126C86 113 134 113 146 126L172 378H46L74 126Z"
          fill="#0F3538"
        />
        {/* Delicate metallic embroidery motif */}
        <path
          d="M84 146C100 156 120 156 136 146M76 196C98 208 122 208 144 196M68 252C96 266 124 266 152 252M60 310C92 326 128 326 160 310"
          stroke="#D7B776"
          strokeOpacity="0.45"
          strokeWidth="1.4"
          strokeDasharray="3 5"
        />
        {/* Veil translucent gold trim */}
        <path
          d="M68 90C54 174 44 266 36 378M152 90C162 174 170 266 178 378"
          stroke="#C5A059"
          strokeOpacity="0.5"
          strokeWidth="1.4"
        />
        {/* Gentle clasped hand */}
        <ellipse cx="112" cy="240" rx="10" ry="7.5" fill="#E3C4AA" />
        <circle cx="116" cy="240" r="2.2" fill="#F8F3E6" />
      </g>
    </svg>
  );
}
