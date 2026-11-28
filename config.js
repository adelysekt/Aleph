/* Réglages de la synchronisation Supabase d'Aleph.
   Remplace les deux valeurs ci-dessous par celles de ton projet (Supabase → Project Settings → API).
   La clé « publishable » (ou « anon ») est faite pour être publique : la sécurité vient des règles de la table (voir supabase.sql).
   Tant que l'adresse contient « TON-PROJET », la synchronisation reste éteinte et la progression est gardée sur l'appareil. */
window.SUPA = {
  url: "https://TON-PROJET.supabase.co",
  key: "TA-CLE-PUBLISHABLE",
  table: "aleph_progress",
  email: ""
};
if (window.SUPA.url.indexOf("TON-PROJET") > -1) window.SUPA = null;
