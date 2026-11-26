// SCHICKSALSSCHLAG – Abstimmung. Öffentliche Konfiguration (Publishable Key, für den Browser gedacht).
window.SS_CONFIG = {
  url: "https://pzsygihgsxnllrtweadt.supabase.co",
  voteUrl: "https://authen7icbusiness.github.io/media-assets/abstimmung/",
  key: "sb_publishable_lW5XCw6pfAMJ2exAoE9WeA_jgJBjxzI",
  rounds: ["Probeabstimmung", "Zwischenurteil 1", "Zwischenurteil 2", "Zwischenurteil 3", "Schlussabstimmung"]
};
window.ssRpc = async function (fn, args) {
  const r = await fetch(window.SS_CONFIG.url + "/rest/v1/rpc/" + fn, {
    method: "POST",
    headers: { "apikey": window.SS_CONFIG.key, "Content-Type": "application/json" },
    body: JSON.stringify(args || {}),
    cache: "no-store"
  });
  if (!r.ok) throw new Error("HTTP " + r.status);
  return r.json();
};
