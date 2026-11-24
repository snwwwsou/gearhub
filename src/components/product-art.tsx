'use client';
import type { CSSProperties } from 'react';

type Visual = 'KEYBOARD' | 'MOUSE' | 'HEADSET' | 'MONITOR' | 'MIC' | 'PAD' | string;
export function ProductArt({ visual, accent = 'lime', large = false }: { visual: Visual; accent?: string; large?: boolean }) {
  const cols = Array.from({ length: 13 }, (_, i) => i);
  const rows = Array.from({ length: 5 }, (_, i) => i);
  return <div className={`product-art art-${accent} ${large ? 'art-large' : ''}`} style={{'--art-scale': large ? 1 : .9} as CSSProperties}>
    <div className="art-glow" />
    <svg viewBox="0 0 620 430" role="img" aria-label={`Иллюстрация товара ${visual}`}>
      <defs>
        <linearGradient id={`body-${visual}-${accent}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#545b68"/><stop offset=".36" stopColor="#222831"/><stop offset="1" stopColor="#080b0e"/></linearGradient>
        <linearGradient id={`screen-${accent}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--art-main)"/><stop offset=".5" stopColor="#313a55"/><stop offset="1" stopColor="#10131b"/></linearGradient>
        <filter id={`shadow-${visual}-${accent}`} x="-50%" y="-70%" width="220%" height="250%"><feDropShadow dx="0" dy="20" stdDeviation="18" floodColor="#000" floodOpacity=".65"/></filter>
      </defs>
      {visual === 'KEYBOARD' && <g filter={`url(#shadow-${visual}-${accent})`} transform="translate(20 42) rotate(-10 300 210)">
        <rect x="80" y="118" width="468" height="204" rx="18" fill="#070809" stroke="#505762" strokeWidth="6"/>
        <rect x="86" y="124" width="456" height="190" rx="13" fill={`url(#body-${visual}-${accent})`}/>
        {rows.map(r => cols.map(c => { const kx=102+c*32.7, ky=141+r*33; const active=(r===1&&c===3)||(r===2&&c===9)||(r===4&&c>=5&&c<=8); return <rect key={`${r}-${c}`} x={kx} y={ky} width={c===12?27:28} height="27" rx="5" fill={active?'var(--art-main)':'#151b23'} stroke={active?'#e6ffb1':'#505965'} strokeWidth="1.5"/>; }))}
        <rect x="246" y="273" width="145" height="27" rx="5" fill="#13191e" stroke="#606771" strokeWidth="1.5"/>
        <path d="M80 290H545" stroke="var(--art-main)" strokeOpacity=".55" strokeWidth="2"/>
      </g>}
      {visual === 'MOUSE' && <g filter={`url(#shadow-${visual}-${accent})`} transform="translate(3 5) rotate(15 307 205)">
        <path d="M311 55C228 54 178 142 190 252C202 348 253 389 312 388C374 386 424 335 428 244C434 124 390 55 311 55Z" fill={`url(#body-${visual}-${accent})`} stroke="#767e8c" strokeWidth="4"/>
        <path d="M311 56V204M202 187C266 211 357 211 416 185" fill="none" stroke="#637080" strokeWidth="4"/>
        <rect x="301" y="120" width="19" height="48" rx="9" fill="var(--art-main)"/>
        <path d="M222 282C260 302 358 319 402 274" fill="none" stroke="var(--art-main)" strokeOpacity=".6" strokeWidth="6"/>
        <path d="M264 360C284 374 344 376 367 359" fill="none" stroke="#0a0c10" strokeWidth="9"/>
      </g>}
      {visual === 'HEADSET' && <g filter={`url(#shadow-${visual}-${accent})`} transform="translate(8 0) rotate(-8 310 210)">
        <path d="M186 240V190C186 35 429 28 429 188V235" fill="none" stroke="#0d1118" strokeWidth="49" strokeLinecap="round"/>
        <path d="M186 235V190C186 35 429 28 429 188V235" fill="none" stroke="#777f90" strokeWidth="8" strokeLinecap="round"/>
        <rect x="147" y="196" width="92" height="149" rx="37" fill={`url(#body-${visual}-${accent})`} stroke="#707785" strokeWidth="5"/>
        <rect x="387" y="196" width="92" height="149" rx="37" fill={`url(#body-${visual}-${accent})`} stroke="#707785" strokeWidth="5"/>
        <rect x="178" y="220" width="27" height="105" rx="13" fill="var(--art-main)" opacity=".78"/>
        <rect x="420" y="220" width="27" height="105" rx="13" fill="var(--art-main)" opacity=".78"/>
        <path d="M421 324Q438 394 357 378" fill="none" stroke="#404a56" strokeWidth="12" strokeLinecap="round"/>
        <circle cx="354" cy="377" r="12" fill="var(--art-main)"/>
      </g>}
      {visual === 'MONITOR' && <g filter={`url(#shadow-${visual}-${accent})`} transform="translate(0 12)">
        <rect x="70" y="46" width="480" height="280" rx="15" fill="#0a0d13" stroke="#6c7585" strokeWidth="5"/>
        <rect x="83" y="58" width="453" height="254" rx="7" fill={`url(#screen-${accent})`}/>
        <path d="M83 255L250 58H330L128 312H83Z" fill="var(--art-main)" opacity=".27"/>
        <path d="M240 312L453 58H536V118L369 312Z" fill="var(--art-main)" opacity=".2"/>
        <path d="M83 306L298 80L536 304" fill="none" stroke="#f2f7ff" strokeOpacity=".16" strokeWidth="4"/>
        <rect x="288" y="327" width="45" height="49" rx="3" fill="#292e36"/>
        <path d="M248 387H374" stroke="#474d58" strokeWidth="14" strokeLinecap="round"/>
      </g>}
      {visual === 'MIC' && <g filter={`url(#shadow-${visual}-${accent})`} transform="translate(4 0) rotate(-10 312 215)">
        <rect x="241" y="73" width="138" height="225" rx="67" fill={`url(#body-${visual}-${accent})`} stroke="#8b93a0" strokeWidth="5"/>
        {Array.from({length:7},(_,i)=><path key={i} d={`M257 ${111+i*20}H364`} stroke="#697380" strokeWidth="3" strokeLinecap="round"/>)}
        <path d="M217 222V263A95 95 0 00407 263V222" fill="none" stroke="var(--art-main)" strokeWidth="12" strokeLinecap="round"/>
        <rect x="298" y="342" width="24" height="38" rx="4" fill="#67707b"/>
        <rect x="226" y="380" width="168" height="13" rx="6" fill="#444c56"/>
      </g>}
      {visual === 'PAD' && <g filter={`url(#shadow-${visual}-${accent})`} transform="translate(20 0) rotate(-8 310 210)">
        <path d="M64 132L490 104Q518 102 532 126L558 284Q561 304 537 309L102 347Q80 346 77 325L54 156Q51 139 64 132Z" fill="#171b23" stroke="#6b7380" strokeWidth="5"/>
        <path d="M89 145L492 120L535 285L101 327Z" fill="var(--art-main)" opacity=".15"/>
        <path d="M100 310Q304 211 527 280" fill="none" stroke="var(--art-main)" strokeWidth="10" opacity=".66"/>
        <path d="M99 286Q320 172 520 252" fill="none" stroke="var(--art-main)" strokeWidth="3" opacity=".7"/>
        <circle cx="448" cy="174" r="37" fill="none" stroke="var(--art-main)" strokeOpacity=".5" strokeWidth="2"/>
      </g>}
    </svg>
    <span className="art-grid" />
  </div>;
}
