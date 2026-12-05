'use client';
import { useState } from 'react';
import CardView from '../components/CardView';
import { THEMES, enc } from '../lib/card';

const WHO = {
  Maman: ['Merci d’avoir toujours été là quand…', 'Ce que j’admire le plus chez toi, c’est…', 'Mon souhait pour toi cette année…'],
  Papa: ['Merci pour tout ce que tu fais en silence…', 'Je voulais te dire que je suis fier de toi parce que…', 'Mon souhait pour toi cette année…'],
  'Mon amour': ['Avec toi, cette année, j’ai appris que…', 'Ce que j’aime le plus chez toi, c’est…', 'Mon plus beau souhait pour nous…'],
  'Un(e) ami(e)': ['Merci d’être là, même quand…', 'Notre plus beau souvenir, c’est…', 'Je te souhaite…'],
  'Quelqu’un qui me manque': ['Tu me manques, et je voulais te dire…', 'Je pense à toi chaque fois que…', 'Où que tu sois, je te souhaite…'],
  Autre: ['Je voulais te dire merci pour…', 'Cette année, ce qui m’a touché chez toi, c’est…', 'Je te souhaite…'],
};
const PRICE = 200;

function loadFeda() {
  return new Promise((res, rej) => {
    if (window.FedaPay) return res(window.FedaPay);
    const el = document.createElement('script');
    el.src = 'https://cdn.fedapay.com/checkout.js?v=1.1.7';
    el.onload = () => res(window.FedaPay);
    el.onerror = rej;
    document.head.appendChild(el);
  });
}

export default function Home() {
  const [who, setWho] = useState('Maman');
  const [to, setTo] = useState('');
  const [from, setFrom] = useState('');
  const [msg, setMsg] = useState('');
  const [theme, setTheme] = useState('rouge');
  const [link, setLink] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const data = { to, from, msg, theme };
  const d = () => enc(data);
  const base = () => `${location.origin}/carte?d=${encodeURIComponent(d())}`;
  const ready = to.trim() && msg.trim();

  function shareFree() {
    setErr('');
    setLink(base());
  }

  async function payAnimated() {
    setErr('');
    setBusy(true);
    const payload = d();
    try {
      const F = await loadFeda();
      const widget = F.init({
        public_key: process.env.NEXT_PUBLIC_FEDAPAY_PUBLIC_KEY,
        transaction: { amount: PRICE, description: 'Carte de Noël animée' },
        currency: { iso: 'XOF' },
        onComplete: async (resp) => {
          if (resp.reason !== F.CHECKOUT_COMPLETED) { setBusy(false); return; }
          try {
            const r = await fetch('/api/verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ transactionId: resp.transaction.id, d: payload }) });
            const j = await r.json();
            if (j.token) setLink(`${location.origin}/carte?d=${encodeURIComponent(payload)}&t=${j.token}`);
            else setErr(j.error || 'Le paiement n’a pas pu être confirmé.');
          } catch {
            setErr('Impossible de confirmer le paiement. Vérifie ta connexion.');
          }
          setBusy(false);
        },
      });
      widget.open();
    } catch {
      setBusy(false);
      setErr('Impossible d’ouvrir le paiement. Vérifie ta connexion.');
    }
  }

  const wa = link ? `https://wa.me/?text=${encodeURIComponent(`${to}, j’ai quelque chose pour toi… 🎄 ${link}`)}` : '#';

  return (
    <main className="wrap">
      <h1>Une carte de Noël qui vient du cœur</h1>
      <p className="lead">Dis ce que tu ressens. Elle s’ouvre comme une enveloppe, et ton message s’écrit doucement.</p>

      <CardView data={{ ...data, msg: msg || 'Ton message apparaîtra ici, mot après mot.' }} animated={false} preview />

      <section className="panel">
        <label>Pour qui est cette carte ?</label>
        <div className="chips">
          {Object.keys(WHO).map((w) => (
            <button key={w} type="button" aria-pressed={who === w} onClick={() => { setWho(w); if (!['Autre', 'Un(e) ami(e)', 'Quelqu’un qui me manque'].includes(w) && !to) setTo(w === 'Mon amour' ? '' : w); }}>{w}</button>
          ))}
        </div>
        <label htmlFor="to">Son prénom</label>
        <input id="to" value={to} onChange={(e) => setTo(e.target.value)} maxLength={24} placeholder="Ex. Maman" />
        <label htmlFor="msg">Écris ce que tu ressens</label>
        <div className="chips small">
          {WHO[who].map((s) => <button key={s} type="button" onClick={() => setMsg((m) => (m ? m + ' ' : '') + s + ' ')}>{s}</button>)}
        </div>
        <textarea id="msg" rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} maxLength={280} placeholder="Touche une phrase au-dessus pour commencer, puis continue avec tes mots." />
        <div className="count">{msg.length}/280</div>
        <label htmlFor="from">De la part de</label>
        <input id="from" value={from} onChange={(e) => setFrom(e.target.value)} maxLength={24} placeholder="Ton prénom" />
        <label>Ambiance</label>
        <div className="chips">
          {THEMES.map((t) => <button key={t.id} type="button" aria-pressed={theme === t.id} onClick={() => setTheme(t.id)}>{t.name}</button>)}
        </div>
      </section>

      <section className="offers">
        <div className="offer">
          <h3>Carte simple</h3><div className="price">0 FCFA</div>
          <ul><li>Enveloppe et message écrit mot à mot</li><li>Petite mention du site</li></ul>
          <button className="btn green" type="button" disabled={!ready} onClick={shareFree}>Créer le lien</button>
        </div>
        <div className="offer pro">
          <h3>Carte animée</h3><div className="price">{PRICE} FCFA</div>
          <ul><li>Neige, lumières qui scintillent, boule qui se balance</li><li>Sans mention du site</li><li>Paiement par Mobile Money ou carte (selon les moyens activés)</li></ul>
          <button className="btn gold" type="button" disabled={!ready || busy} onClick={payAnimated}>{busy ? 'Paiement en cours…' : `Payer ${PRICE} FCFA`}</button>
        </div>
      </section>
      {!ready && <p className="note">Écris un prénom et un message pour continuer.</p>}
      {err && <p className="err" role="alert">{err}</p>}
      {link && (
        <section className="panel done" role="status">
          <strong>Ta carte est prête.</strong>
          <input readOnly value={link} onFocus={(e) => e.target.select()} aria-label="Lien de la carte" />
          <a className="btn green" href={wa} target="_blank" rel="noopener">Envoyer sur WhatsApp</a>
          <button className="btn plain" type="button" onClick={() => navigator.clipboard.writeText(link)}>Copier le lien</button>
        </section>
      )}
    </main>
  );
}
