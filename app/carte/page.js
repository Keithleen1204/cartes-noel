import CardView from '../../components/CardView';
import { dec } from '../../lib/card';
import { check } from '../../lib/sign';

export async function generateMetadata({ searchParams }) {
  const sp = await searchParams;
  const c = dec(sp.d || '');
  return { title: c.to ? `Une carte de Noël t’attend, ${c.to}` : 'Une carte de Noël t’attend' };
}

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  const data = dec(sp.d || '');
  const animated = check(sp.d, sp.t);
  return (
    <main className="wrap center">
      <CardView data={data} animated={animated} />
      <p className="quiet">Quelqu’un a pensé à toi aujourd’hui.</p>
      <a className="btn gold" href="/">Répondre avec une carte</a>
    </main>
  );
}
