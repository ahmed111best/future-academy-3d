/* Warshty infinity warp portal — original SVG recreation inspired by the
   reference: glowing lemniscate portal, workshop-city windows inside the
   loops, flying trainee silhouette, cosmic streaks. Pure SVG/CSS, no assets,
   animations are transform/opacity only for performance. */
export default function WarpPortal({className=''}){
 return <svg className={'warp-portal '+className} viewBox="0 0 900 420"
  aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">
  <defs>
   <linearGradient id="warpStroke" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stopColor="#38c8ff"/><stop offset=".38" stopColor="#7c5cff"/>
    <stop offset=".62" stopColor="#ff4fd8"/><stop offset="1" stopColor="#38c8ff"/>
   </linearGradient>
   <radialGradient id="warpCore" cx=".5" cy=".5" r=".5">
    <stop offset="0" stopColor="#ffffff"/><stop offset=".35" stopColor="#b9f2ff"/>
    <stop offset="1" stopColor="#38c8ff" stopOpacity="0"/>
   </radialGradient>
   <linearGradient id="warpCity" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#7ee7ff"/><stop offset=".55" stopColor="#2e6bff"/>
    <stop offset="1" stopColor="#12002e"/>
   </linearGradient>
   <filter id="warpGlow" x="-40%" y="-40%" width="180%" height="180%">
    <feGaussianBlur stdDeviation="10" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
   </filter>
   <clipPath id="warpLoopL"><ellipse cx="255" cy="210" rx="118" ry="86"/></clipPath>
   <clipPath id="warpLoopR"><ellipse cx="645" cy="210" rx="118" ry="86"/></clipPath>
  </defs>

  {/* cosmic streaks */}
  <g className="warp-streaks" strokeLinecap="round">
   <path d="M-20 70 L300 150" stroke="#38c8ff" strokeWidth="3" opacity=".55"/>
   <path d="M-20 330 L340 250" stroke="#ff4fd8" strokeWidth="3" opacity=".5"/>
   <path d="M920 60 L600 150" stroke="#ff4fd8" strokeWidth="3" opacity=".55"/>
   <path d="M920 350 L560 255" stroke="#38c8ff" strokeWidth="3" opacity=".5"/>
   <path d="M120 -10 L330 170" stroke="#b9f2ff" strokeWidth="2" opacity=".4"/>
   <path d="M780 -10 L570 170" stroke="#b9f2ff" strokeWidth="2" opacity=".4"/>
  </g>

  {/* workshop-city windows inside the loops */}
  <g clipPath="url(#warpLoopL)">
   <rect x="120" y="110" width="270" height="200" fill="url(#warpCity)" opacity=".85"/>
   <path d="M150 300v-70h34v70M196 300V200h42v100M250 300v-54h30v54M292 300V186h38v114"
    fill="#0d0026" opacity=".9"/>
   <path d="M160 246h14M160 262h14M208 220h18M208 240h18M260 262h12M304 208h16M304 230h16"
    stroke="#ffd166" strokeWidth="5" strokeLinecap="round"/>
   <circle cx="330" cy="150" r="16" fill="#fff7cc"/>
  </g>
  <g clipPath="url(#warpLoopR)">
   <rect x="510" y="110" width="270" height="200" fill="url(#warpCity)" opacity=".85"/>
   <path d="M540 300v-58h32v58M584 300V196h40v104M636 300v-76h34v76M682 300V214h36v86"
    fill="#0d0026" opacity=".9"/>
   <path d="M550 258h12M596 218h16M596 240h16M646 244h14M694 236h14"
    stroke="#7ee7ff" strokeWidth="5" strokeLinecap="round"/>
   <path d="M700 140l10 22 24 3-17 16 4 24-21-12-21 12 4-24-17-16 24-3Z" fill="#ffd166"/>
  </g>

  {/* infinity portal rings */}
  <g className="warp-rings" fill="none" filter="url(#warpGlow)">
   <path className="warp-ring-halo" stroke="url(#warpStroke)" strokeWidth="42" opacity=".28"
    d="M450 210C380 105 255 58 162 108 68 159 68 264 162 314 255 363 380 315 450 210 520 105 645 58 738 108 832 159 832 264 738 314 645 363 520 315 450 210Z"/>
   <path className="warp-ring-main" stroke="url(#warpStroke)" strokeWidth="17"
    d="M450 210C380 105 255 58 162 108 68 159 68 264 162 314 255 363 380 315 450 210 520 105 645 58 738 108 832 159 832 264 738 314 645 363 520 315 450 210Z"/>
   <path className="warp-ring-energy" stroke="#ffffff" strokeWidth="4" opacity=".9"
    strokeDasharray="46 190"
    d="M450 210C380 105 255 58 162 108 68 159 68 264 162 314 255 363 380 315 450 210 520 105 645 58 738 108 832 159 832 264 738 314 645 363 520 315 450 210Z"/>
  </g>
  <circle className="warp-core" cx="450" cy="210" r="58" fill="url(#warpCore)"/>

  {/* flying trainee silhouette (original, side profile) */}
  <g className="warp-trainee">
   <path d="M612 168c26-16 58-20 88-12l52 14-6 22-50-8c-28-4-56 2-78 16Z" fill="#1b0b3d"/>
   <path d="M600 196c34 10 74 8 108-6l74-30 12 20-70 38c-40 20-86 24-128 12Z" fill="#24104f"/>
   <path d="M700 214l96 34-8 24-102-26Z" fill="#1b0b3d"/>
   <path d="M690 236l84 52-14 20-88-44Z" fill="#2d1470"/>
   <circle cx="596" cy="176" r="27" fill="#24104f"/>
   <path d="M576 168c10-12 30-14 42-4l-4 14c-12-6-26-6-36 2Z" fill="#38c8ff"/>
   <circle cx="650" cy="196" r="10" fill="#38c8ff"/>
   <circle cx="650" cy="196" r="4.5" fill="#ffffff"/>
   <path d="M612 168c26-16 58-20 88-12M600 196c34 10 74 8 108-6M700 214l96 34"
    fill="none" stroke="#ff4fd8" strokeWidth="4" strokeLinecap="round" opacity=".9"/>
   <path d="M788 262l34 8-30 14M760 296l30 16-34 6" fill="#7ee7ff" opacity=".9"/>
  </g>

  {/* sparks */}
  <g className="warp-sparks" fill="#ffd166">
   <circle cx="180" cy="90" r="3"/><circle cx="720" cy="80" r="3.5"/>
   <circle cx="450" cy="60" r="3"/><circle cx="120" cy="330" r="3"/>
   <circle cx="790" cy="335" r="3"/><circle cx="450" cy="368" r="3.5"/>
  </g>
 </svg>;
}
