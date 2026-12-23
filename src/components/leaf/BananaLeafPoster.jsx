export default function BananaLeafPoster({ activeStep }) {
  return (
    <div className="leaf-poster" role="img" aria-label="Traditional Tamil Nadu Banana Leaf Meal">
      <svg viewBox="0 0 460 270" fill="none" xmlns="http://www.w3.org/2000/svg" className="leaf-poster__svg">
        {/* Teak Table */}
        <rect x="16" y="18" width="428" height="234" rx="22" fill="#3A1F14" />

        {/* 01: Banana Leaf */}
        <path
          d="M42 135 C58 64, 210 42, 405 64 C418 106, 418 164, 405 206 C210 228, 58 206, 42 135 Z"
          fill="#0F5B36"
          stroke="#258F56"
          strokeWidth="4"
          opacity={activeStep >= 0 ? 1 : 0.25}
        />
        <path d="M46 135 H408" stroke="#53B878" strokeWidth="4" strokeLinecap="round" opacity={activeStep >= 0 ? 0.85 : 0.2} />

        {/* 04: Poriyal */}
        {activeStep >= 3 && (
          <g>
            <ellipse cx="118" cy="100" rx="34" ry="20" fill="#238847" />
            <circle cx="112" cy="96" r="3" fill="#FFF9EC" />
            <circle cx="126" cy="102" r="3" fill="#FFF9EC" />
            <circle cx="118" cy="106" r="2.5" fill="#FFF9EC" />
          </g>
        )}

        {/* 03: Sambar Katori & Pour */}
        {activeStep >= 2 && (
          <g>
            <circle cx="195" cy="94" r="25" fill="#F6B21A" />
            <circle cx="195" cy="94" r="19" fill="#D96B16" />
          </g>
        )}

        {/* 05: Rasam Katori */}
        {activeStep >= 4 && (
          <g>
            <circle cx="282" cy="94" r="25" fill="#F6B21A" />
            <circle cx="282" cy="94" r="19" fill="#B3202A" />
          </g>
        )}

        {/* 02: Ponni Rice + Sambar Center */}
        {activeStep >= 1 && (
          <g>
            <ellipse cx="222" cy="164" rx="68" ry="38" fill="#FFF9EC" />
            <ellipse cx="222" cy="156" rx="46" ry="24" fill="#FFFDF7" />
            {activeStep >= 2 && <ellipse cx="222" cy="158" rx="28" ry="14" fill="#D96B16" opacity="0.9" />}
          </g>
        )}

        {/* 06: Appalam */}
        {activeStep >= 5 && (
          <g transform="rotate(-12 122 172)">
            <ellipse cx="122" cy="172" rx="34" ry="22" fill="#F7C75C" stroke="#E09E20" strokeWidth="2" />
            <circle cx="114" cy="168" r="3" fill="#FFF3C4" />
            <circle cx="130" cy="176" r="2.5" fill="#FFF3C4" />
          </g>
        )}

        {/* 07: Payasam */}
        {activeStep >= 6 && (
          <g>
            <circle cx="342" cy="162" r="26" fill="#F6B21A" />
            <circle cx="342" cy="162" r="20" fill="#FFE49C" />
            <ellipse cx="344" cy="160" rx="5" ry="3" fill="#C87522" />
          </g>
        )}
      </svg>
    </div>
  );
}
