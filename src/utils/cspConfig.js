// Politique de sécurité appliquée par balise meta. L'en-tête de vercel.json doit rester cohérent.
export const applyCSPMeta = () => {
  const dev = import.meta.env.DEV;
  const api = import.meta.env.VITE_API_URL || "";
  const policy = {
    "default-src": "'self'",
    "script-src": dev ? "'self' 'unsafe-inline' 'unsafe-eval'" : "'self'",
    "style-src": "'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src": "'self' https://fonts.gstatic.com",
    "img-src": "'self' data: blob: https:",
    "media-src": "'self' blob: https:",
    "connect-src": `'self' data: https://*.supabase.co ${api} ${dev ? "http://localhost:* ws://localhost:*" : ""}`,
    "base-uri": "'self'",
    "form-action": "'self'",
  };
  const meta = document.createElement("meta");
  meta.httpEquiv = "Content-Security-Policy";
  meta.content = Object.entries(policy).map(([key, value]) => `${key} ${value}`).join("; ");
  document.head.appendChild(meta);
};
