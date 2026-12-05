# Cartes de Noël du cœur

## Lancer sur ton PC
1. Installe Node.js (version 20 ou plus) depuis nodejs.org
2. Dans ce dossier : `npm install`
3. Copie `.env.example` en `.env.local` et remplis les clés KKiaPay (mode test d'abord)
4. `npm run dev` puis ouvre http://localhost:3000

## Mettre en ligne
1. Crée un dépôt GitHub et envoie-y ces fichiers (sans `node_modules` ni `.env.local`)
2. Sur Vercel (ou Netlify) : importer le dépôt, puis ajouter les variables de `.env.example` dans les réglages
3. Déployer, puis tester un paiement en mode test avant de passer en réel (retirer `NEXT_PUBLIC_KKIAPAY_SANDBOX`)
