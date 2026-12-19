// Nur die echte Website (Netlify-Projekt "salottinoweb", Production) darf von
// Google & Co. gefunden werden. Alle Entwürfe/Vorschauen bekommen "noindex".
// Der Wert wird in next.config.mjs beim Build aus SITE_NAME/CONTEXT berechnet.
export const allowIndexing = process.env.ALLOW_INDEXING === '1';
