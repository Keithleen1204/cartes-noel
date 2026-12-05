export const THEMES = [
  { id: 'rouge', name: 'Rouge et or' },
  { id: 'vert', name: 'Vert sapin' },
  { id: 'nuit', name: 'Nuit bleue' },
];
export const DEFAULT = { to: '', from: '', msg: '', theme: 'rouge' };
export const enc = (o) => btoa(encodeURIComponent(JSON.stringify(o)));
export function dec(s) {
  try {
    const o = JSON.parse(decodeURIComponent(atob(s)));
    return {
      to: String(o.to || '').slice(0, 24),
      from: String(o.from || '').slice(0, 24),
      msg: String(o.msg || '').slice(0, 280),
      theme: THEMES.some((t) => t.id === o.theme) ? o.theme : 'rouge',
    };
  } catch {
    return DEFAULT;
  }
}
