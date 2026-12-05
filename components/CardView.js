'use client';
import { useEffect, useState } from 'react';

const r = (a, b) => a + Math.random() * (b - a);
const SITE = process.env.NEXT_PUBLIC_SITE_NAME || 'ton-site.com';

function branch(cx, cy, ang, len, w) {
  const n = Math.floor(len / 5), dx = Math.cos(ang), dy = Math.sin(ang);
  let d = `M${cx} ${cy}L${cx + dx * len} ${cy + dy * len}`;
  for (let i = 1; i <= n; i++) {
    const t = i / n, px = cx + dx * len * t, py = cy + dy * len * t, nl = (1 - t * 0.75) * w;
    for (const k of [-1, 1]) {
      const a = ang + k * (0.95 - t * 0.35) + 0.12;
      d += `M${px.toFixed(1)} ${py.toFixed(1)}L${(px + Math.cos(a) * nl).toFixed(1)} ${(py + Math.sin(a) * nl + t * 3).toFixed(1)}`;
    }
  }
  return d;
}
const BR = [
  { d: branch(-15, 18, 0.32, 300, 34), sw: 1.4 },
  { d: branch(415, 6, Math.PI - 0.28, 270, 30), sw: 1.4 },
  { d: branch(-10, 470, -0.5, 260, 40), sw: 1.8, blur: 'url(#bl2)' },
  { d: branch(410, 300, Math.PI + 0.55, 120, 22), sw: 1.2, blur: 'url(#bl1)' },
];

export default function CardView({ data, animated, preview }) {
  const [fx, setFx] = useState(null);
  const [open, setOpen] = useState(!!preview);
  useEffect(() => {
    setFx({
      bokeh: Array.from({ length: 30 }, (_, i) => ({ s: r(14, 64), l: r(-4, 98), t: r(0, 96), o: r(0.35, 0.9), c: i % 3 + 1, dl: r(0, 3) })),
      snow: Array.from({ length: 40 }, () => ({ z: r(2, 7), l: r(0, 100), t: r(0, 95), dl: r(0, 10), du: r(6, 12) })),
    });
  }, []);
  const words = (data.msg || 'Joyeux Noël, je pense fort à toi.').split(/\s+/);
  return (
    <div className={`card${animated ? ' anim paid' : ''}${open ? ' open' : ''}`} data-t={data.theme}>
      <div className="layer">
        {fx && fx.bokeh.map((b, i) => (
          <span key={i} className="bk" style={{ width: b.s, height: b.s, left: b.l + '%', top: b.t + '%', opacity: b.o, animationDelay: b.dl + 's', '--rgb': `var(--b${b.c})`, filter: `blur(${b.s > 40 ? 2.5 : 1.2}px)` }} />
        ))}
      </div>
      <svg className="sc" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="og" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="var(--o1)" /><stop offset=".45" stopColor="var(--o2)" /><stop offset="1" stopColor="var(--o3)" /></radialGradient>
          <filter id="bl1"><feGaussianBlur stdDeviation="1.1" /></filter>
          <filter id="bl2"><feGaussianBlur stdDeviation="5" /></filter>
        </defs>
        <g fill="none" stroke="var(--pine)" strokeLinecap="round">
          {BR.map((b, i) => <path key={i} d={b.d} strokeWidth={b.sw} filter={b.blur} />)}
        </g>
        <g className="sway">
          <line x1="200" y1="-10" x2="200" y2="128" stroke="rgba(255,255,255,.55)" />
          <rect x="191" y="121" width="18" height="13" rx="3" fill="#C9A24B" />
          <circle cx="200" cy="172" r="44" fill="url(#og)" />
          <ellipse cx="184" cy="150" rx="14" ry="8" transform="rotate(-35 184 150)" fill="#fff" opacity=".75" />
          <path d="M168 196 A38 38 0 0 0 232 190" fill="none" stroke="rgba(255,255,255,.28)" strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>
      {animated && fx && (
        <div className="layer">
          {fx.snow.map((f, i) => (
            <span key={i} className="fl" style={{ width: f.z, height: f.z, left: f.l + '%', top: f.t + '%', opacity: f.z > 5 ? 0.55 : 0.9, filter: `blur(${f.z > 5 ? 2 : 0.4}px)`, animationDuration: f.du - f.z * 0.4 + 's', animationDelay: '-' + f.dl + 's' }} />
          ))}
        </div>
      )}
      <div className="txt">
        {data.to && <div className="to">Pour {data.to}</div>}
        <h2>Joyeux Noël</h2>
        <p className="msg">
          {words.map((w, i) => <span key={i} className="w" style={{ animationDelay: 1.2 + i * 0.13 + 's' }}>{w} </span>)}
        </p>
        {data.from && <div className="from">Avec tout mon amour, {data.from}</div>}
      </div>
      <svg className="grain" width="100%" height="100%" aria-hidden="true"><filter id="nz"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1 0" /></filter><rect width="100%" height="100%" filter="url(#nz)" /></svg>
      <div className="vig" />
      {!animated && <div className="mark">Faite avec {SITE}</div>}
      {!preview && (
        <button type="button" className="env" onClick={() => setOpen(true)} aria-hidden={open} tabIndex={open ? -1 : 0}>
          <span className="seal">✉</span>
          <span className="envto">{data.to ? `Pour ${data.to}` : 'Pour toi'}</span>
          <span className="envhint">Touche pour ouvrir</span>
        </button>
      )}
    </div>
  );
}
