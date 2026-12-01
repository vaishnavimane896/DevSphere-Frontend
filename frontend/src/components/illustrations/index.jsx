import Frame from "./Frame";

const glass = "rgba(255,255,255,0.2)";
const glassStrong = "rgba(255,255,255,0.35)";

export function RoadmapIllustration() {
  return (
    <Frame>
      <svg viewBox="0 0 320 240" className="h-full w-full">
        <path d="M0 240 L90 120 L150 190 L210 60 L320 240Z" fill="rgba(255,255,255,0.12)" />
        <path d="M30 220 C110 200 80 150 160 150 S230 110 250 60" fill="none" stroke="white" strokeOpacity=".85" strokeWidth="12" strokeLinecap="round" strokeDasharray="2 22" />
        <path d="M30 220 C110 200 80 150 160 150 S230 110 250 60" fill="none" stroke={glassStrong} strokeWidth="16" strokeLinecap="round" />
        <line x1="250" y1="60" x2="250" y2="20" stroke="white" strokeWidth="3" />
        <path d="M250 20 L282 30 L250 42Z" fill="#fb7185" />
        <rect x="40" y="40" width="70" height="52" rx="12" fill={glassStrong} />
        <path d="M62 56 l-10 10 10 10 M88 56 l10 10 -10 10" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="285" cy="150" r="16" fill={glass} />
      </svg>
    </Frame>
  );
}

export function TrophyIllustration() {
  return (
    <Frame>
      <svg viewBox="0 0 320 240" className="h-full w-full">
        <ellipse cx="160" cy="214" rx="110" ry="14" fill="rgba(255,255,255,0.18)" />
        <rect x="110" y="190" width="100" height="24" rx="8" fill={glassStrong} />
        <rect x="145" y="150" width="30" height="42" fill="#fcd34d" />
        <path d="M100 40 h120 v50 a60 60 0 0 1 -120 0Z" fill="#fbbf24" />
        <path d="M100 56 H70 a26 26 0 0 0 30 40 M220 56 h30 a26 26 0 0 1 -30 40" fill="none" stroke="#fbbf24" strokeWidth="10" strokeLinecap="round" />
        <path d="M160 58 l9 19 21 3 -15 15 4 21 -19 -10 -19 10 4 -21 -15 -15 21 -3Z" fill="#fff7d6" />
        <rect x="108" y="46" width="12" height="52" rx="6" fill="#fde68a" opacity=".7" />
        <g fill="white" opacity=".8"><rect x="40" y="50" width="10" height="10" rx="2" transform="rotate(20 45 55)" /><rect x="270" y="130" width="10" height="10" rx="2" transform="rotate(-20 275 135)" /><circle cx="60" cy="150" r="5" /><circle cx="262" cy="40" r="5" /></g>
      </svg>
    </Frame>
  );
}

export function ChatIllustration() {
  return (
    <Frame>
      <svg viewBox="0 0 320 240" className="h-full w-full">
        <rect x="150" y="60" width="140" height="90" rx="22" fill={glass} />
        <rect x="170" y="88" width="70" height="8" rx="4" fill="white" opacity=".6" />
        <rect x="170" y="108" width="50" height="8" rx="4" fill="white" opacity=".6" />
        <circle cx="262" cy="104" r="9" fill="white" opacity=".85" />
        <path d="M180 150 l-14 24 34 -24Z" fill={glass} />
        <rect x="30" y="95" width="150" height="86" rx="22" fill="white" />
        <path d="M70 181 l-6 24 34 -24Z" fill="white" />
        <circle cx="75" cy="138" r="10" fill="#c4b5fd" /><circle cx="105" cy="138" r="10" fill="#a78bfa" /><circle cx="135" cy="138" r="10" fill="#8b5cf6" />
        <g stroke="white" strokeWidth="4" strokeLinecap="round" opacity=".8"><path d="M60 50 l-14 -12" /><path d="M85 40 v-18" /><path d="M110 50 l12 -12" /></g>
      </svg>
    </Frame>
  );
}

export function MentorIllustration() {
  return (
    <Frame>
      <svg viewBox="0 0 320 240" className="h-full w-full">
        <circle cx="160" cy="48" r="26" fill="#fde68a" opacity=".9" />
        <path d="M150 74 h20 v14 h-20Z" fill="white" opacity=".7" />
        <g stroke="#fde68a" strokeWidth="4" strokeLinecap="round" opacity=".8"><path d="M160 6 v-0" /><path d="M118 22 l-12 -8" /><path d="M202 22 l12 -8" /></g>
        <circle cx="85" cy="125" r="28" fill="white" /><path d="M40 225 a45 60 0 0 1 90 0Z" fill="white" opacity=".9" />
        <circle cx="235" cy="135" r="26" fill={glassStrong} /><path d="M195 225 a42 55 0 0 1 84 0Z" fill={glassStrong} />
        <rect x="120" y="170" width="80" height="50" rx="8" fill="rgba(255,255,255,0.28)" />
      </svg>
    </Frame>
  );
}

export function ProjectsIllustration() {
  return (
    <Frame>
      <svg viewBox="0 0 320 240" className="h-full w-full">
        <rect x="70" y="50" width="190" height="125" rx="14" fill={glassStrong} />
        <rect x="82" y="62" width="166" height="101" rx="8" fill="rgba(30,20,120,0.45)" />
        <path d="M150 90 l-18 22 18 22 M180 90 l18 22 -18 22" stroke="white" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M40 185 h250 l-14 18 H54Z" fill={glass} />
        <rect x="20" y="70" width="46" height="60" rx="8" fill={glass} /><rect x="30" y="84" width="26" height="5" rx="2" fill="white" opacity=".7" /><rect x="30" y="98" width="20" height="5" rx="2" fill="white" opacity=".7" />
        <circle cx="285" cy="45" r="22" fill="#fde68a" opacity=".95" />
        <rect x="278" y="64" width="14" height="10" rx="3" fill="white" opacity=".8" />
      </svg>
    </Frame>
  );
}
