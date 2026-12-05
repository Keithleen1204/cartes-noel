import { Bricolage_Grotesque, Cormorant_Garamond, Caveat } from 'next/font/google';
import './globals.css';

const ui = Bricolage_Grotesque({ subsets: ['latin'], variable: '--f-ui' });
const title = Cormorant_Garamond({ subsets: ['latin'], style: ['italic'], weight: ['700'], variable: '--f-title' });
const hand = Caveat({ subsets: ['latin'], variable: '--f-hand' });

export const metadata = {
  title: 'Cartes de Noël du cœur',
  description: 'Écris ce que tu ressens et envoie une carte de Noël par WhatsApp.',
};
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={`${ui.variable} ${title.variable} ${hand.variable}`}>{children}</body>
    </html>
  );
}
