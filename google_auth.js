(function () {
  const PRIVACY_URL = "https://google.com";

  function openPolicy(url) {
    if (window.AndroidBridge && window.AndroidBridge.openExternalUrl) {
      window.AndroidBridge.openExternalUrl(url);
    } else {
      window.open(url, "_blank");
    }
  }

  function injectStyles() {
    if (document.getElementById("pg-pages-style")) return;
    const style = document.createElement("style");
    style.id = "pg-pages-style";
    style.textContent = `
      .pg-nav-bar {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        margin-bottom: 16px;
        background: #0d1425f2;
        border: 1px solid #263653;
        border-radius: 16px;
        padding: 8px;
      }
      .pg-nav-btn {
        flex: 1;
        min-width: 90px;
        padding: 11px 10px;
        border: 1px solid #354766;
        border-radius: 11px;
        background: #131d32;
        color: #d9e6ff;
        font-weight: 850;
        font-size: 12px;
        letter-spacing: 0.05em;
        transition: all 0.15s ease;
      }
      .pg-nav-btn.active {
        background: linear-gradient(120deg, #57fff2, #08cfc9);
        color: #062022;
        border-color: #57fff2;
        box-shadow: 0 4px 16px #00dec544;
      }
      #store-screen, #ai-screen {
        position: absolute;
        inset: 0;
        overflow-y: auto;
        overflow-x: hidden;
        -webkit-overflow-scrolling: touch;
        touch-action: pan-y;
        padding: clamp(14px, 4vw, 40px);
        padding-bottom: 56px;
        background: radial-gradient(ellipse at 50% 0%, #182443 0, #080b16 65%);
        z-index: 15;
      }
      .pg-page-inner {
        width: min(1050px, 100%);
        margin: 0 auto;
      }
      .pg-page-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
        margin-bottom: 18px;
        padding: 16px 20px;
        background: linear-gradient(145deg, #131d32f2, #0d1425f5);
        border: 1px solid #263653;
        border-radius: 20px;
      }
      .pg-page-header h1 {
        margin: 0;
        font-size: clamp(22px, 4vw, 34px);
        letter-spacing: -0.03em;
        text-transform: uppercase;
      }
      .pg-page-header h1 span {
        color: #22f0e3;
      }
      .pg-credits-pill {
        padding: 9px 15px;
        border-radius: 99px;
        background: #0c282c;
        border: 1px solid #22f0e377;
        color: #aafff4;
        font-weight: 900;
        font-size: 13px;
      }
      #store-grid-slot #skin-list {
        display: grid !important;
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: 12px;
        overflow: visible;
        padding: 4px 0 24px;
      }
      #store-grid-slot .skin {
        min-width: 0;
        max-width: none;
        width: 100%;
        padding: 16px 12px;
        border-radius: 18px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        min-height: 175px;
      }
      #store-grid-slot .skin-swatch {
        width: 50px;
        height: 50px;
        border-radius: 14px;
        margin-bottom: 10px;
      }
      #store-grid-slot .skin b {
        font-size: 14px;
      }
      #store-grid-slot .skin small {
        font-size: 11px;
        margin-top: 5px;
        padding: 4px 10px;
        border-radius: 99px;
        background: #162238;
        color: #22f0e3;
        font-weight: 800;
      }
      #store-grid-slot .skin-slogan {
        font-size: 11px;
        margin-top: 8px;
        min-height: 30px;
      }
      .pg-ai-card {
        background: linear-gradient(145deg, #131d32f2, #0d1425f5);
        border: 1px solid #263653;
        border-radius: 22px;
        padding: 18px;
      }
      .pg-ai-card .pet-chat {
        margin-top: 0;
        padding-top: 0;
        border-top: 0;
      }
      .pg-ai-card .pet-chat-log {
        max-height: 300px;
        min-height: 170px;
      }
      .pg-quick-prompts {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        margin: 12px 0 4px;
      }
      .pg-chip {
        padding: 7px 12px;
        border-radius: 99px;
        border: 1px solid #354766;
        background: #0a1120;
        color: #cfe3ff;
        font-size: 11px;
        font-weight: 700;
      }

      /* Mobile Arena HUD: max 2 notifications at 40% opacity */
      @media (max-width: 900px), (pointer: coarse) {
        .hud .kill-feed {
          pointer-events: none !important;
          gap: 3px !important;
          max-width: min(165px, 38vw) !important;
        }
        .hud .kill-feed .kill-msg {
          opacity: 0.4 !important;
          padding: 4px 7px !important;
          font-size: 10px !important;
          line-height: 1.25 !important;
        }
        .hud .kill-feed .kill-msg:nth-child(n+3) {
          display: none !important;
        }
      }

      /* Portrait Mobile Home Page Fit Fix */
      @media (max-width: 640px) {
        #home-screen.home {
          padding: max(12px, env(safe-area-inset-top)) 12px max(96px, env(safe-area-inset-bottom)) !important;
          overflow-x: hidden !important;
        }
        #home-screen .home-inner,
        #home-screen .layout,
        #home-screen .layout > div,
        #home-screen .panel {
          width: 100% !important;
          max-width: 100% !important;
          min-width: 0 !important;
          box-sizing: border-box !important;
        }
        #home-screen .topline {
          flex-direction: column !important;
          align-items: flex-start !important;
          gap: 10px !important;
          margin-bottom: 14px !important;
        }
        #home-screen .topline > div:last-child {
          width: 100% !important;
          justify-content: space-between !important;
          flex-wrap: wrap !important;
        }
        #home-screen .brand {
          font-size: 28px !important;
        }
        .pg-nav-bar {
          padding: 6px !important;
          gap: 6px !important;
          margin-bottom: 12px !important;
        }
        .pg-nav-btn {
          min-width: 0 !important;
          padding: 10px 6px !important;
          font-size: 11px !important;
        }
        #home-screen .hero {
          min-height: auto !important;
          padding: 18px 16px !important;
          border-radius: 20px !important;
          margin-bottom: 14px !important;
        }
        #home-screen .hero:before,
        #home-screen .hero:after {
          width: 150px !important;
          height: 150px !important;
          right: -30px !important;
          top: -55px !important;
        }
        #home-screen .hero h1 {
          font-size: 32px !important;
          line-height: 0.96 !important;
        }
        #home-screen .hero p {
          font-size: 13px !important;
          margin-top: 10px !important;
        }
        #home-screen .hero .hero-mark {
          font-size: 54px !important;
          right: 12px !important;
          bottom: 8px !important;
        }
        #home-screen .play-row {
          grid-template-columns: 1fr !important;
          gap: 8px !important;
          margin-top: 12px !important;
        }
        #home-screen .main-btn,
        #home-screen .secondary-btn {
          width: 100% !important;
          padding: 14px 14px !important;
          font-size: 15px !important;
        }
        #home-screen .panel {
          padding: 14px !important;
          border-radius: 16px !important;
        }
        #home-screen .stats {
          grid-template-columns: repeat(2, 1fr) !important;
          gap: 8px !important;
        }
        #home-screen .choices {
          flex-direction: column !important;
          gap: 8px !important;
        }
        #home-screen .choice {
          width: 100% !important;
          min-width: 0 !important;
        }
        #home-screen .online-actions {
          grid-template-columns: 1fr !important;
        }
        #lobby-pet {
          width: 84px !important;
          height: 92px !important;
          right: 10px !important;
          bottom: max(10px, env(safe-area-inset-bottom)) !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function setupMobileFeedLimiter() {
    const feed = document.getElementById("kill-feed");
    if (!feed) return;
    const isMobile = () =>
      window.matchMedia("(max-width: 900px), (pointer: coarse)").matches;

    const trimFeed = () => {
      if (!isMobile()) return;
      while (feed.children.length > 2) {
        feed.removeChild(feed.lastElementChild);
      }
    };

    const observer = new MutationObserver(trimFeed);
    observer.observe(feed, { childList: true });
    trimFeed();
  }

  function setupPages() {
    injectStyles();
    setupMobileFeedLimiter();

    const app = document.getElementById("app");
    const homeScreen = document.getElementById("home-screen");
    const homeInner = homeScreen ? homeScreen.querySelector(".home-inner") : null;
    const topline = homeInner ? homeInner.querySelector(".topline") : null;
    const skinList = document.getElementById("skin-list");
    const skinSloganToast = document.getElementById("skin-slogan-toast");
    const skinShopToggle = document.getElementById("skin-shop-toggle");
    const petChat = document.querySelector(".pet-chat");
    const petUpdate = document.getElementById("pet-update");

    if (!app || !homeScreen || !homeInner) return;

    const profileTools = document.querySelector(".profile-tools");
    if (profileTools && profileTools.parentNode && !document.getElementById("policy-links-container")) {
      const linksRow = document.createElement("div");
      linksRow.id = "policy-links-container";
      linksRow.style.cssText =
"margin-top:12px;padding-top:10px;border-top:1px solid #263653;font-size:12px;color:#94a3b8;display:flex;justify-content:center;gap:16px;align-items:center;flex-wrap:wrap;";
const privacyLink = document.createElement("a");
privacyLink.href = PRIVACY_URL;
privacyLink.textContent = "Privacy Policy";
privacyLink.style.cssText = "color:#22f0e3;text-decoration:underline;font-weight:700;cursor:pointer;";
privacyLink.onclick = function (e) {
e.preventDefault();
openPolicy(PRIVACY_URL);
};
const termsLink = document.createElement("a");
termsLink.href = PRIVACY_URL;
termsLink.textContent = "Terms & Data Info";
termsLink.style.cssText = "color:#22f0e3;text-decoration:underline;font-weight:700;cursor:pointer;";
termsLink.onclick = function (e) {
e.preventDefault();
openPolicy(PRIVACY_URL);
};
linksRow.appendChild(privacyLink);
linksRow.appendChild(termsLink);
profileTools.parentNode.appendChild(linksRow);
}
const storeScreen = document.createElement("section");
storeScreen.id = "store-screen";
storeScreen.className = "screen hidden";
storeScreen.innerHTML =
'' +
'' +
'' +
'Skin Store' +
'Scroll to browse, unlock, and equip arena runners' +
'' +
'' +
'CREDITS: 0' +
'← HOME' +
'' +
'' +
'' +
'' +
'';
app.appendChild(storeScreen);
if (skinSloganToast) {
storeScreen.querySelector("#store-toast-slot").appendChild(skinSloganToast);
}
if (skinList) {
skinList.classList.remove("hidden", "skin-row");
storeScreen.querySelector("#store-grid-slot").appendChild(skinList);
}
const aiScreen = document.createElement("section");
aiScreen.id = "ai-screen";
aiScreen.className = "screen hidden";
aiScreen.innerHTML =
'' +
'' +
'' +
'Nova AI Companion' +
'Voice & text assistant · Say "start match" or "change skin"' +
'' +
'← HOME' +
'' +
'' +
'' +
'' +
'📊 My Rank' +
'💡 Pro Tip' +
'🎨 Switch Skin' +
'🚀 Start Match' +
'' +
'' +
'';
app.appendChild(aiScreen);
if (petChat) {
aiScreen.querySelector("#ai-chat-slot").appendChild(petChat);
}
aiScreen.querySelectorAll(".pg-chip").forEach(function (chip) {
chip.onclick = function () {
const input = document.getElementById("pet-chat-input");
const form = document.getElementById("pet-chat-form");
if (input && form) {
input.value = chip.dataset.prompt || "";
form.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
}
};
});
const navBar = document.createElement("div");
navBar.className = "pg-nav-bar";
navBar.innerHTML =
'🏠 HOME' +
'🛒 STORE' +
'🤖 NOVA AI';
if (topline && topline.nextSibling) {
homeInner.insertBefore(navBar, topline.nextSibling);
} else {
homeInner.prepend(navBar);
}
function syncCreditsBadge() {
const homeCredits = document.getElementById("credits-stat");
const storeCredits = document.getElementById("store-credits-count");
if (homeCredits && storeCredits) {
storeCredits.textContent = homeCredits.textContent;
}
}
function showPage(pageName) {
syncCreditsBadge();
if (petUpdate) petUpdate.classList.add("hidden");
homeScreen.classList.toggle("hidden", pageName !== "home");
storeScreen.classList.toggle("hidden", pageName !== "store");
aiScreen.classList.toggle("hidden", pageName !== "ai");
navBar.querySelectorAll(".pg-nav-btn").forEach(function (btn) {
btn.classList.toggle("active", btn.dataset.page === pageName);
});
if (pageName === "store" && skinList) {
skinList.classList.remove("hidden");
storeScreen.scrollTop = 0;
}
if (pageName === "ai") {
aiScreen.scrollTop = 0;
}
}
navBar.querySelectorAll(".pg-nav-btn").forEach(function (btn) {
btn.onclick = function () {
showPage(btn.dataset.page);
};
});
if (skinShopToggle) {
skinShopToggle.textContent = "OPEN STORE PAGE →";
skinShopToggle.onclick = function (e) {
e.preventDefault();
e.stopImmediatePropagation();
showPage("store");
};
}
const petCharacter = document.getElementById("pet-character");
if (petCharacter) {
petCharacter.addEventListener(
"click",
function (e) {
e.preventDefault();
e.stopImmediatePropagation();
showPage("ai");
},
true
);
}
document.getElementById("store-back-btn").onclick = function () {
showPage("home");
};
document.getElementById("ai-back-btn").onclick = function () {
showPage("home");
};
if (skinList) {
skinList.addEventListener("click", function () {
setTimeout(syncCreditsBadge, 50);
});
}
syncCreditsBadge();
}
if (document.readyState === "loading") {
document.addEventListener("DOMContentLoaded", setupPages);
} else {
setupPages();
}
})();
