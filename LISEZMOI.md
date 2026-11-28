# Aleph

Plateforme de culture scientifique rigoureuse et illustrée. Module 1 : physique quantique (14 chapitres, figures animées, simulations, quiz, glossaire, sources). Rubrique Actualité mise à jour chaque semaine.

Site statique, sans étape de compilation : HTML, CSS et JavaScript purs.

## Mise en ligne sur Cloudflare

Le site est déployé comme un Worker à fichiers statiques (`wrangler.jsonc`), relié au dépôt GitHub : chaque commit sur `main` le redéploie.

- Adresse : `https://aleph.<ton-sous-domaine>.workers.dev`, visible dans Workers & Pages → aleph → Settings → Domains & Routes.
- Commande de déploiement (réglée par Cloudflare) : `npx wrangler deploy` ; pas de commande de build.
- `.assetsignore` exclut du site les fichiers qui ne doivent pas être publiés (SQL, notes).

## Synchronisation entre appareils (facultative)

Sans réglage, la progression est gardée sur l'appareil. Pour la synchroniser :

1. Dans Supabase, ouvrir le projet de Philosophie L3 ou en créer un nouveau.
2. SQL Editor → New query → coller le contenu de `supabase.sql` → Run.
3. Authentication → Sign In / Providers : laisser **Email** activé. Authentication → URL Configuration : mettre l'adresse du site Cloudflare dans *Site URL*.
4. Project Settings → API : copier l'URL du projet et la clé *publishable* (ou *anon*) dans `config.js`, à la place de `TON-PROJET` et `TA-CLE-PUBLISHABLE`. Ne jamais y mettre la clé *secret* ou *service_role*.
5. Sur le site, cliquer sur la pastille de synchronisation et créer son compte.

## Organisation

- `index.html` : page unique ; `css/style.css` : thème clair et sombre, couleur par module.
- `js/mod-*.js` : contenu des modules ; `js/actu.js` : actualité de la semaine.
- `js/schemas*.js` : illustrations SVG ; `js/sims*.js` : simulations ; `js/app.js` : moteur (routage, quiz, glossaire, progression).
- `js/sync.js` + `config.js` : synchronisation Supabase ; `sw.js` : lecture hors ligne.
- Le site n'est pas indexé par les moteurs de recherche (`robots.txt`, `_headers`) : retirer ces lignes pour le rendre public.
