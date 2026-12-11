import React from 'react';

const WAVE_PATHS = {
  // Organic multi-crest wave matching the reference silhouette
  1: 'M0,44 C110,96 220,92 315,62 C385,40 435,108 530,104 C625,100 690,46 795,54 C895,62 960,102 1065,86 C1175,68 1255,22 1355,46 C1400,56 1425,74 1440,84 L1440,120 L0,120 Z',
  // Asymmetric sweeping wave with deep left valley
  2: 'M0,78 C120,24 235,18 355,66 C455,106 555,108 665,64 C765,24 860,36 965,78 C1065,116 1170,92 1280,50 C1345,26 1400,32 1440,48 L1440,120 L0,120 Z',
  // Flowing double-dip organic wave
  3: 'M0,52 C145,106 270,30 410,58 C535,84 615,114 745,76 C860,42 945,18 1085,68 C1190,106 1315,86 1440,38 L1440,120 L0,120 Z',
  // Gentle rolling crest with right-side dip
  4: 'M0,66 C135,18 275,92 425,78 C560,64 660,20 810,56 C940,88 1035,112 1165,74 C1270,44 1365,36 1440,62 L1440,120 L0,120 Z',
  // Soft organic wave into footer
  5: 'M0,38 C160,94 295,104 445,62 C575,26 685,42 820,86 C945,124 1075,70 1210,46 C1305,30 1385,54 1440,76 L1440,120 L0,120 Z',
};

const WaveDivider = ({ position = 'bottom', variant = 1, fill = '#000000' }) => {
  const pathD = WAVE_PATHS[variant] || WAVE_PATHS[1];

  return (
    <div
      className={`wave-divider wave-divider--${position}`}
      aria-hidden='true'
    >
      <svg
        viewBox='0 0 1440 120'
        preserveAspectRatio='none'
        xmlns='http://www.w3.org/2000/svg'
      >
        <path d={pathD} fill={fill} />
      </svg>
    </div>
  );
};

export default WaveDivider;
