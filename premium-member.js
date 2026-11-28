import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDDWexZIGRtfkw5unI1jsGzcBS8Ind-dP8",
  authDomain: "agentcopilot-98817.firebaseapp.com",
  projectId: "agentcopilot-98817",
  storageBucket: "agentcopilot-98817.firebasestorage.app",
  messagingSenderId: "1061657518684",
  appId: "1:1061657518684:web:5db7baa214b1d2da08fc99"
};
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const API = "https://agentcopilot-html.miaj66355.workers.dev";

function addPremiumStyles() {
  if (document.getElementById("agentcopilot-premium-styles")) return;
  const style = document.createElement("style");
  style.id = "agentcopilot-premium-styles";
  style.textContent = `
    #agentcopilot-premium-banner{position:relative;z-index:1100;width:100%;box-sizing:border-box;padding:10px 16px;background:linear-gradient(105deg,#090b10 0%,#20232b 52%,#090b10 100%);border-bottom:1px solid rgba(218,177,82,.65);box-shadow:0 5px 18px rgba(0,0,0,.18);color:#f8f3e7;font-family:Inter,system-ui,sans-serif}
    #agentcopilot-premium-banner .acp-inner{max-width:1320px;margin:0 auto;display:flex;align-items:center;gap:13px}
    #agentcopilot-premium-banner .acp-shield{width:104px;height:82px;flex:0 0 104px;filter:drop-shadow(0 2px 5px rgba(218,177,82,.24))}
    #agentcopilot-premium-banner .acp-copy{min-width:0;display:flex;flex-direction:column;gap:2px}
    #agentcopilot-premium-banner .acp-title{font-size:13px;font-weight:900;letter-spacing:1.5px;color:#e9c36e;line-height:1.2}
    #agentcopilot-premium-banner .acp-subtitle{font-size:11px;font-weight:750;letter-spacing:1.1px;color:#fff;line-height:1.2}
    #agentcopilot-premium-banner .acp-status{margin-left:auto;text-align:right;font-size:12px;font-weight:700;color:#f1d99e;white-space:nowrap}
    @media(max-width:480px){#agentcopilot-premium-banner{padding:8px 10px}#agentcopilot-premium-banner .acp-shield{width:92px;height:74px;flex-basis:92px}#agentcopilot-premium-banner .acp-title{font-size:11px}#agentcopilot-premium-banner .acp-subtitle{font-size:9px}#agentcopilot-premium-banner .acp-status{font-size:10px}}
  `;
  document.head.appendChild(style);
}

function showPremiumBadge(daysRemaining) {
  if (!document.body || document.getElementById("agentcopilot-premium-banner")) return;
  addPremiumStyles();
  const banner = document.createElement("div");
  banner.id = "agentcopilot-premium-banner";
  banner.setAttribute("role", "status");
  banner.innerHTML = `
    <div class="acp-inner">
      <svg class="acp-shield" viewBox="0 0 220 210" aria-hidden="true" style="width:104px;height:82px;flex:0 0 104px;overflow:visible">
        <defs>
          <linearGradient id="acpGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".28" stop-color="#e9b83f"/><stop offset=".58" stop-color="#fff0a0"/><stop offset="1" stop-color="#a96c13"/></linearGradient>
          <linearGradient id="acpBlack" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#303239"/><stop offset="1" stop-color="#08090d"/></linearGradient>
        </defs>
        <path d="M110 5 197 30v78c0 49-35 79-87 96-52-17-87-47-87-96V30z" fill="url(#acpBlack)" stroke="url(#acpGold)" stroke-width="7"/>
        <path d="M110 15 187 37v69c0 42-30 68-77 84-47-16-77-42-77-84V37z" fill="none" stroke="#f4d47b" stroke-width="2"/>
        <g fill="url(#acpGold)" stroke="#a87520" stroke-width=".8"><path d="m42 65 5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1z"/><path d="m74 56 5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1z"/><path d="m110 49 6 15 16 1-12 10 4 15-14-9-14 9 4-15-12-10 16-1z"/><path d="m146 56 5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1z"/><path d="m178 65 5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1z"/></g>
        <path d="M4 92h212l-13 19 13 19H4l13-19z" fill="url(#acpBlack)" stroke="url(#acpGold)" stroke-width="3"/>
        <path d="M20 94h180v34H20z" fill="#17191f" stroke="#e5bd60" stroke-width="1.5"/>
        <text x="110" y="118" text-anchor="middle" font-family="Georgia,serif" font-size="25" font-weight="bold" fill="url(#acpGold)" letter-spacing="1">PREMIUM</text>
        <text x="110" y="151" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" font-weight="bold" fill="#f4d47b" letter-spacing=".6">VERIFIED MEMBER</text>
        <path d="M65 163h32m26 0h32" stroke="#d6ad55" stroke-width="2"/><path d="m110 156 3 6-3 6-3-6z" fill="url(#acpGold)"/>
      </svg>
      <div class="acp-copy"><span class="acp-title">AGENTCOPILOT</span><span class="acp-subtitle">✦ PREMIUM MEMBER ✦</span></div>
      <div class="acp-status">${daysRemaining} day${daysRemaining===1?'':'s'} remaining</div>
    </div>`;
  document.body.prepend(banner);
}

onAuthStateChanged(auth, async user => {
  if (!user) return;
  try {
    const token = await user.getIdToken();
    const response = await fetch(`${API}/api/agent-access/status`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store"
    });
    if (!response.ok) return;
    const status = await response.json();
    if (status.active === true) showPremiumBadge(Math.max(1, Number(status.days_remaining) || 1));
    else document.getElementById("agentcopilot-premium-banner")?.remove();
  } catch (error) {
    console.warn("Premium membership status could not be checked.", error);
  }
});
