export default function HeroPosterFallback({ alt }) {
  return (
    <div className="hero-poster" role="img" aria-label={alt}>
      <svg
        viewBox="0 0 420 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hero-poster__svg"
      >
        <defs>
          <radialGradient id="potGlow" cx="50%" cy="55%" r="48%">
            <stop offset="0%" stopColor="#F6B21A" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0F5B36" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="copperBody" x1="90" y1="200" x2="330" y2="330" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E68A4C" />
            <stop offset="48%" stopColor="#C45E2B" />
            <stop offset="100%" stopColor="#7C3414" />
          </linearGradient>
          <linearGradient id="brassRim" x1="115" y1="185" x2="305" y2="185" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFE082" />
            <stop offset="50%" stopColor="#F6B21A" />
            <stop offset="100%" stopColor="#B8770A" />
          </linearGradient>
          <linearGradient id="lidGrad" x1="130" y1="80" x2="290" y2="145" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F09E5B" />
            <stop offset="55%" stopColor="#C86330" />
            <stop offset="100%" stopColor="#853917" />
          </linearGradient>
        </defs>

        {/* Warm Ambient Aura */}
        <circle cx="210" cy="220" r="170" fill="url(#potGlow)" />

        {/* Rising Steam Wisps */}
        <path
          d="M175 190 C160 155, 195 140, 180 108"
          stroke="#FFF9EC"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          d="M210 185 C228 150, 192 130, 215 95"
          stroke="#FFF9EC"
          strokeWidth="7"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M245 192 C262 162, 232 142, 250 112"
          stroke="#FFF9EC"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.4"
        />

        {/* Floating Chicken Drumstick (Left) */}
        <g transform="translate(88 122) rotate(-22)">
          <ellipse cx="22" cy="18" rx="22" ry="14" fill="#9E2B19" />
          <ellipse cx="18" cy="14" rx="14" ry="8" fill="#C44324" opacity="0.7" />
          <rect x="40" y="13" width="22" height="9" rx="4.5" fill="#FFF5DC" />
          <circle cx="62" cy="14" r="5" fill="#FFF5DC" />
          <circle cx="62" cy="21" r="5" fill="#FFF5DC" />
        </g>

        {/* Floating Boiled Egg Half (Right) */}
        <g transform="translate(292 138) rotate(18)">
          <ellipse cx="24" cy="18" rx="22" ry="16" fill="#FFF9EC" />
          <circle cx="24" cy="18" r="10" fill="#F6B21A" />
          <circle cx="21" cy="15" r="3" fill="#FFE699" />
        </g>

        {/* Floating Red Chillies */}
        <path
          d="M84 218 C68 205, 62 185, 76 172 C80 185, 86 198, 96 208 Z"
          fill="#C91E29"
        />
        <path d="M76 172 C73 165, 70 162, 66 160" stroke="#2D8A4E" strokeWidth="3.5" strokeLinecap="round" />

        <path
          d="M330 212 C348 198, 355 180, 342 166 C336 178, 330 192, 318 202 Z"
          fill="#C91E29"
        />
        <path d="M342 166 C346 159, 349 156, 354 154" stroke="#2D8A4E" strokeWidth="3.5" strokeLinecap="round" />

        {/* Floating Curry Leaves */}
        <g transform="translate(120 88) rotate(-14)">
          <ellipse cx="12" cy="12" rx="10" ry="5" fill="#1F8A4C" />
          <ellipse cx="28" cy="10" rx="10" ry="5" fill="#29A35C" />
          <ellipse cx="20" cy="20" rx="9" ry="4.5" fill="#176E3B" />
        </g>
        <g transform="translate(270 84) rotate(20)">
          <ellipse cx="12" cy="12" rx="10" ry="5" fill="#1F8A4C" />
          <ellipse cx="26" cy="16" rx="10" ry="5" fill="#29A35C" />
        </g>

        {/* Lifted Domed Lid */}
        <g transform="translate(0 -16) rotate(-6 210 115)">
          <path d="M126 128 C132 82, 288 82, 294 128 Z" fill="url(#lidGrad)" />
          <ellipse cx="210" cy="128" rx="86" ry="13" fill="url(#brassRim)" />
          <circle cx="210" cy="83" r="11" fill="#F6B21A" />
          <circle cx="207" cy="80" r="3.5" fill="#FFF3C4" />
        </g>

        {/* Saffron Biryani Rice Mound */}
        <ellipse cx="210" cy="204" rx="82" ry="26" fill="#E89A1E" />
        <ellipse cx="210" cy="198" rx="72" ry="20" fill="#F6B21A" />
        <ellipse cx="186" cy="194" rx="8" ry="3" fill="#FFF9EC" />
        <ellipse cx="222" cy="190" rx="9" ry="3" fill="#FFF9EC" />
        <ellipse cx="242" cy="198" rx="7" ry="2.8" fill="#FFF9EC" />
        <ellipse cx="168" cy="200" rx="7" ry="2.8" fill="#FFF9EC" />
        <circle cx="206" cy="186" r="7" fill="#9E2B19" />

        {/* Pot Handles */}
        <path d="M114 232 C88 228, 86 266, 114 268" stroke="url(#brassRim)" strokeWidth="9" strokeLinecap="round" fill="none" />
        <path d="M306 232 C332 228, 334 266, 306 268" stroke="url(#brassRim)" strokeWidth="9" strokeLinecap="round" fill="none" />

        {/* Handi Pot Belly */}
        <path
          d="M126 206 C100 245, 110 332, 210 338 C310 332, 320 245, 294 206 Z"
          fill="url(#copperBody)"
        />

        {/* Pot Brass Rim & Collar */}
        <ellipse cx="210" cy="206" rx="88" ry="15" fill="none" stroke="url(#brassRim)" strokeWidth="9" />
        <path
          d="M121 236 C165 250, 255 250, 299 236"
          stroke="#F6B21A"
          strokeWidth="4"
          strokeOpacity="0.65"
          fill="none"
        />

        {/* Pot Ground Shadow */}
        <ellipse cx="210" cy="352" rx="96" ry="14" fill="#062817" opacity="0.55" />
      </svg>
    </div>
  );
}
