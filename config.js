// Connection settings for live mode.
//
// STUN alone connects most people. Some networks (strict office wifi, some
// mobile data) block direct connections and need a TURN relay as well.
// To add one, get free credentials from a TURN provider (for example the
// Metered "Open Relay" free tier or Cloudflare Calls), then uncomment and
// fill in the entry below. TURN credentials are visible to anyone who opens
// the page, so use a provider/key meant for client-side use and monitor usage.
window.BOOTH_CONFIG = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:global.stun.twilio.com:3478" },
    // {
    //   urls: ["turn:YOUR_TURN_HOST:443?transport=tcp", "turns:YOUR_TURN_HOST:443?transport=tcp"],
    //   username: "YOUR_USERNAME",
    //   credential: "YOUR_CREDENTIAL",
    // },
  ],
};

// Optional tip jar (a joke "buy me a coffee" box in the page footer).
// List one or more payment QR images (saved in this folder). Each one that
// exists becomes a tab. Remove them all, or empty the list, to hide the box.
// Only use QR codes meant for receiving money, and remember that anyone who
// visits the site can scan them.
window.BOOTH_TIP = {
  message: "This is just a joke, no pressure at all. A high five works too. But if you'd like to say thanks, scan below.",
  options: [
    { label: "GCash", image: "tip-gcash.png" },
    { label: "MariBank", image: "tip-maribank.png" },
  ],
};
