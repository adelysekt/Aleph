/* Réglages de la synchronisation Supabase d'Aleph (même projet que Philosophie L3, table séparée aleph_progress).
   Remplace les deux valeurs ci-dessous par celles de ton projet (Supabase → Project Settings → API).
   La clé « publishable » (ou « anon ») est faite pour être publique : la sécurité vient des règles de la table (voir supabase.sql).
   Tant que l'adresse contient « TON-PROJET », la synchronisation reste éteinte et la progression est gardée sur l'appareil. */
window.SUPA = {
  url: "https://oxirjtvikosvsgjabsbl.supabase.co",
  key: "sb_publishable_XmhvNqjHnDEhzXSOyZgsZQ_VWSY5AF4",
  table: "aleph_progress",
  email: ""
};
if (window.SUPA.url.indexOf("TON-PROJET") > -1) window.SUPA = null;
