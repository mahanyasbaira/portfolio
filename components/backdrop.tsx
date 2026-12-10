// Fixed sky behind every page. The three ridgelines are loosely the Front Range, the notched top of
// Horsetooth Rock and the low foothill west of campus, drawn soft and pale so they read as texture.
export function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, var(--sky-top) 0%, var(--sky-mid) 40%, var(--bg) 85%)' }}
      />
      <div
        className="absolute -left-[10%] top-[8%] h-[55vh] w-[60vw] rounded-full opacity-40 blur-[90px]"
        style={{ background: 'radial-gradient(closest-side, var(--glow-a), transparent)' }}
      />
      <div
        className="absolute right-[-12%] top-[30%] h-[50vh] w-[55vw] rounded-full opacity-30 blur-[100px]"
        style={{ background: 'radial-gradient(closest-side, var(--glow-b), transparent)' }}
      />
      <div
        className="absolute bottom-[10%] left-[30%] h-[35vh] w-[40vw] rounded-full opacity-25 blur-[110px]"
        style={{ background: 'radial-gradient(closest-side, var(--glow-c), transparent)' }}
      />
      <svg
        className="absolute inset-x-0 bottom-0 h-[38vh] w-full"
        viewBox="0 0 1440 320"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <filter id="ridge-soft" x="-5%" y="-20%" width="110%" height="140%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
          <linearGradient id="ridge-fade" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="white" stopOpacity="1" />
            <stop offset="1" stopColor="white" stopOpacity="0.2" />
          </linearGradient>
          <mask id="ridge-mask">
            <rect width="1440" height="320" fill="url(#ridge-fade)" />
          </mask>
        </defs>
        <g mask="url(#ridge-mask)">
          <path
            filter="url(#ridge-soft)"
            fill="var(--ridge-far)"
            d="M0 232 L70 198 L130 214 L210 160 L270 180 L340 128 L395 146 L455 102 L500 98 L545 126 L625 112 L705 160 L785 132 L860 170 L940 140 L1020 178 L1100 150 L1185 186 L1265 160 L1350 194 L1440 176 V320 H0 Z"
          />
          <path
            fill="var(--ridge-mid)"
            d="M0 262 C120 252 230 242 330 238 L690 228 C752 224 796 216 826 206 L842 188 L856 187 L864 201 L873 201 L884 183 L899 183 L914 207 C962 215 1042 223 1142 231 C1262 241 1362 250 1440 253 V320 H0 Z"
          />
          <path
            fill="var(--ridge-near)"
            d="M0 302 C200 292 330 274 420 264 C472 258 522 259 562 267 C702 287 902 297 1102 293 C1252 290 1362 297 1440 301 V320 H0 Z"
          />
        </g>
      </svg>
    </div>
  );
}
