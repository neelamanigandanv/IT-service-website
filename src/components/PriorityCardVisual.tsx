interface PriorityCardVisualProps {
  pillarId: string;
}

/**
 * Renders a distinct geometric origami-style vector illustration for each
 * SOLUTIONS BY PRIORITY pillar card.
 */
export function PriorityCardVisual({ pillarId }: PriorityCardVisualProps) {
  if (pillarId === 'engineering') {
    // Software & Platform Scale: Deep cobalt waves + 3 ascending folded origami prisms/rockets
    return (
      <svg
        viewBox="0 0 640 380"
        className="h-full w-full block"
        xmlns="http://www.w3.org/2000/svg"
        role="presentation"
      >
        <rect width="640" height="380" fill="#0131C7" />
        {/* Curved background waves */}
        <path
          d="M-30 105 C 160 155, 380 45, 670 95 L 670 190 C 390 140, 175 240, -30 195 Z"
          fill="#0549F0"
        />
        <path
          d="M-30 275 C 180 220, 420 325, 670 250 L 670 390 L -30 390 Z"
          fill="#0645E6"
        />
        <path
          d="M220 -20 C 310 95, 470 145, 670 115 L 670 -20 Z"
          fill="#0549F0"
        />

        {/* Folded origami node 1 (small left prism) */}
        <g transform="translate(88, 175)">
          <polygon points="0,42 52,18 68,60" fill="#FFBD7A" />
          <polygon points="0,42 68,60 40,94" fill="#FF6E6A" />
          <polygon points="52,18 96,42 68,60" fill="#82CCFF" />
          <polygon points="68,60 96,42 82,86" fill="#3B8BFF" />
          <polygon points="40,94 68,60 82,86" fill="#F26DB7" />
          <polygon points="52,18 76,2 96,42" fill="#FFE7B3" />
        </g>

        {/* Folded origami node 2 (center ascending modular wing) */}
        <g transform="translate(230, 108)">
          <polygon points="10,74 90,10 112,78" fill="#6EC2FF" />
          <polygon points="10,74 112,78 62,134" fill="#FF7369" />
          <polygon points="90,10 156,48 112,78" fill="#FFBE7B" />
          <polygon points="112,78 156,48 134,116" fill="#F26AB8" />
          <polygon points="62,134 112,78 134,116" fill="#2A7BFF" />
          <polygon points="90,10 120,-8 156,48" fill="#FFE8B5" />
          <polygon points="10,74 42,148 62,134" fill="#46A6FF" />
        </g>

        {/* Folded origami node 3 (large right soaring geometric crystal) */}
        <g transform="translate(382, 34)">
          <polygon points="0,122 108,16 146,120" fill="#88D0FF" />
          <polygon points="0,122 146,120 82,210" fill="#FF6B6A" />
          <polygon points="108,16 198,84 146,120" fill="#FFC076" />
          <polygon points="146,120 198,84 166,182" fill="#EE63B2" />
          <polygon points="82,210 146,120 166,182" fill="#2779FF" />
          <polygon points="108,16 148,-4 198,84" fill="#FFF0C4" />
          <polygon points="166,182 198,84 218,136" fill="#FF9278" />
          <polygon points="0,122 46,232 82,210" fill="#51ADFF" />
        </g>
      </svg>
    );
  }

  if (pillarId === 'ai') {
    // AI & Workflow Automation: Deep emerald-teal waves + 3 soaring origami birds in formation
    return (
      <svg
        viewBox="0 0 640 380"
        className="h-full w-full block"
        xmlns="http://www.w3.org/2000/svg"
        role="presentation"
      >
        <rect width="640" height="380" fill="#014D47" />
        {/* Sweeping ocean-teal wave bands */}
        <path
          d="M-30 160 C 170 110, 390 215, 670 145 L 670 240 C 395 305, 175 200, -30 245 Z"
          fill="#067168"
        />
        <path
          d="M-30 290 C 190 250, 440 340, 670 285 L 670 390 L -30 390 Z"
          fill="#046159"
        />
        <path
          d="M270 -20 C 390 70, 520 85, 670 50 L 670 -20 Z"
          fill="#077A70"
        />

        {/* Origami Bird 1 (top left) */}
        <g transform="translate(68, 52)">
          <polygon points="0,0 78,34 46,66" fill="#FF736D" />
          <polygon points="0,0 46,66 18,46" fill="#FFC47B" />
          <polygon points="46,66 78,34 114,56" fill="#82D5FF" />
          <polygon points="46,66 114,56 76,108" fill="#599EFF" />
          <polygon points="18,128 76,108 46,66" fill="#F26DB7" />
          <polygon points="18,128 46,66 10,104" fill="#FFE6B0" />
          <polygon points="114,56 142,46 130,72" fill="#FF98B8" />
          <polygon points="114,56 130,72 96,78" fill="#A0E2FF" />
        </g>

        {/* Origami Bird 2 (bottom center) */}
        <g transform="translate(152, 168)">
          <polygon points="0,124 88,52 104,104" fill="#FFBA7A" />
          <polygon points="0,124 104,104 42,148" fill="#FF6E6E" />
          <polygon points="88,52 152,22 140,86" fill="#FF8678" />
          <polygon points="104,104 140,86 184,132" fill="#F166B4" />
          <polygon points="104,104 184,132 128,154" fill="#519FFF" />
          <polygon points="152,22 192,38 140,86" fill="#7FD2FF" />
          <polygon points="140,86 192,38 184,132" fill="#FFE4B5" />
          <polygon points="152,22 184,12 192,38" fill="#6EC2FF" />
        </g>

        {/* Origami Bird 3 (large right lead bird) */}
        <g transform="translate(335, 32)">
          <polygon points="0,0 112,72 78,122" fill="#FFE4B3" />
          <polygon points="12,18 112,72 86,44" fill="#FF706B" />
          <polygon points="0,0 78,122 44,98" fill="#FFAE78" />
          <polygon points="78,122 112,72 178,112" fill="#82D4FF" />
          <polygon points="78,122 178,112 138,186" fill="#F064B3" />
          <polygon points="24,254 78,122 62,224" fill="#FFB977" />
          <polygon points="24,254 138,186 78,122" fill="#529EFF" />
          <polygon points="178,112 232,126 196,158" fill="#FF96B8" />
          <polygon points="178,112 196,158 148,144" fill="#FFE8BC" />
        </g>
      </svg>
    );
  }

  if (pillarId === 'growth') {
    // Demand, Conversion & ROI: Rich deep indigo-plum waves + ascending geometric sails & delta darts
    return (
      <svg
        viewBox="0 0 640 380"
        className="h-full w-full block"
        xmlns="http://www.w3.org/2000/svg"
        role="presentation"
      >
        <rect width="640" height="380" fill="#2E165C" />
        {/* Sweeping magenta-indigo curved wave ribbons */}
        <path
          d="M-30 230 C 160 280, 380 140, 670 175 L 670 280 C 390 245, 165 370, -30 320 Z"
          fill="#4A238F"
        />
        <path
          d="M-30 60 C 190 95, 420 20, 670 70 L 670 -20 L -30 -20 Z"
          fill="#421F80"
        />
        <path
          d="M150 380 C 310 305, 480 315, 670 250 L 670 390 L 150 390 Z"
          fill="#3A1A73"
        />

        {/* Folded origami arrow / sail 1 (left rising bar sail) */}
        <g transform="translate(82, 185)">
          <polygon points="0,120 46,24 88,92" fill="#FF8C64" />
          <polygon points="46,24 102,48 88,92" fill="#FFE0A8" />
          <polygon points="0,120 88,92 66,140" fill="#F260A8" />
          <polygon points="46,24 72,0 102,48" fill="#7CD0FF" />
        </g>

        {/* Folded origami arrow / sail 2 (middle taller sail) */}
        <g transform="translate(222, 118)">
          <polygon points="0,165 62,18 116,118" fill="#FF6E75" />
          <polygon points="62,18 134,54 116,118" fill="#FFB977" />
          <polygon points="0,165 116,118 82,188" fill="#59A4FF" />
          <polygon points="62,18 96,-10 134,54" fill="#FFE7BA" />
          <polygon points="116,118 134,54 152,102" fill="#EA65B6" />
        </g>

        {/* Folded origami lead wing / growth peak (right) */}
        <g transform="translate(376, 40)">
          <polygon points="0,224 98,12 162,162" fill="#7CD2FF" />
          <polygon points="98,12 198,74 162,162" fill="#FFBD73" />
          <polygon points="0,224 162,162 106,256" fill="#FF6A70" />
          <polygon points="98,12 146,-14 198,74" fill="#FFF0C4" />
          <polygon points="162,162 198,74 222,138" fill="#EE5FB0" />
          <polygon points="106,256 162,162 204,216" fill="#4696FF" />
        </g>
      </svg>
    );
  }

  // Strategy, Audits & Roadmaps: Deep ocean slate-teal waves + folded origami compass star & horizons
  return (
    <svg
      viewBox="0 0 640 380"
      className="h-full w-full block"
      xmlns="http://www.w3.org/2000/svg"
      role="presentation"
    >
      <rect width="640" height="380" fill="#0A3447" />
      {/* Layered wave bands */}
      <path
        d="M-30 135 C 180 75, 420 185, 670 115 L 670 215 C 425 275, 185 165, -30 220 Z"
        fill="#134E68"
      />
      <path
        d="M-30 285 C 190 235, 430 330, 670 270 L 670 390 L -30 390 Z"
        fill="#0F4259"
      />
      <path
        d="M210 -20 C 350 45, 510 55, 670 25 L 670 -20 Z"
        fill="#134E68"
      />

      {/* Left folded origami horizon ribbon */}
      <g transform="translate(64, 152)">
        <polygon points="0,118 96,38 128,96" fill="#81D2FF" />
        <polygon points="0,118 128,96 78,154" fill="#FF7369" />
        <polygon points="96,38 164,14 128,96" fill="#FFE6B3" />
        <polygon points="128,96 164,14 198,86" fill="#FFB872" />
      </g>

      {/* Center-right large origami compass star & strategic vector */}
      <g transform="translate(274, 42)">
        {/* Top point */}
        <polygon points="140,0 140,136 96,102" fill="#FFE8B5" />
        <polygon points="140,0 184,102 140,136" fill="#FFBA72" />
        {/* Right point */}
        <polygon points="296,136 140,136 184,102" fill="#7FD2FF" />
        <polygon points="296,136 184,174 140,136" fill="#4696FF" />
        {/* Bottom point */}
        <polygon points="140,278 140,136 184,174" fill="#F064B3" />
        <polygon points="140,278 96,174 140,136" fill="#FF6E6A" />
        {/* Left point */}
        <polygon points="0,136 140,136 96,174" fill="#FF9874" />
        <polygon points="0,136 96,102 140,136" fill="#8DE0FF" />
        {/* Inner diagonal secondary fins */}
        <polygon points="62,56 140,136 96,102" fill="#FF7470" />
        <polygon points="218,56 184,102 140,136" fill="#FFDC9E" />
        <polygon points="218,216 140,136 184,174" fill="#73C8FF" />
        <polygon points="62,216 96,174 140,136" fill="#EB64B2" />
      </g>
    </svg>
  );
}
