(function(){
  // ---- Edit NAV here to add/remove/reorder sidebar links. Icons are simple stroke-only SVG paths. ----
  // Hrefs are written as clean paths — the ROOT prefix below resolves them
  // correctly no matter which page injects this file (every content page is 1 folder deep).
  var NAV = [
    { group: "Getting Started", items: [
      { href: "/", label: "Welcome", icon: '<path d="M3 11l9-8 9 8"/><path d="M9 22V12h6v10"/>' },
      { href: "getting-started/joining", label: "Joining the Server", icon: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/>' },
      { href: "getting-started/rules", label: "Server Rules", icon: '<path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"/>' }
    ]},
    { group: "Gameplay", items: [
      { href: "gameplay/survival", label: "Survival Basics", icon: '<path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/>' },
      { href: "gameplay/economy", label: "Economy & Shops", icon: '<circle cx="12" cy="12" r="9"/><path d="M9 12h6M12 9v6"/>' },
      { href: "gameplay/claims", label: "Land Claims", icon: '<path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>' },
      { href: "gameplay/enchantments", label: "Enchantments", icon: '<path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/><path d="M19 13l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"/>' },
      { href: "gameplay/limits", label: "Server Limits", icon: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>' },
      { href: "gameplay/tv", label: "Time & Weather Voting", icon: '<path d="M17.5 19H7a5 5 0 1 1 1.5-9.77A6 6 0 0 1 20 11a4 4 0 0 1-2.5 8z"/>' },
      { href: "rankup", label: "Rankup Guide", icon: '<path d="M4 20V10M10 20V4M16 20v-7"/><path d="M2 20h20"/>' }
    ]},
    { group: "Fishing", items: [
      { href: "fishing", label: "Fishing", icon: '<path d="M3 12c3-3.5 7-5 11-5 3 0 5.5 2 7 5-1.5 3-4 5-7 5-4 0-8-1.5-11-5z"/><circle cx="8.5" cy="11" r=".6" fill="currentColor" stroke="none"/><path d="M21 12l2-3M21 12l2 3"/>' },
      { href: "fishing/selling", label: "How to Sell Fish", icon: '<path d="M20.59 13.41 12 22l-9-9V4h9l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="8" cy="8" r="1.2" fill="currentColor" stroke="none"/>' },
      { href: "fishing/augments", label: "Augments", icon: '<path d="M13 2 3 14h7l-1 8 11-14h-7l1-6z"/>' },
      { href: "fishing/baits", label: "Baits", icon: '<path d="M4 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/><path d="M20 12v3a2 2 0 0 1-2 2"/>' }
    ]},
    { group: "Restaurant Tycoon", items: [
      { href: "tycoon/restaurant-tycoon", label: "Restaurant Tycoon", icon: '<path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v7M10 3v7M7 13v8"/><path d="M15 3v18M15 3c3 0 5 2 5 5s-2 5-5 5"/>' }
    ]},
    { group: "Community", items: [
      { href: "community/ranks", label: "Ranks & Perks", icon: '<path d="M12 2l3 6.5 7 .8-5 5 1.3 7-6.3-3.4L6.7 21.3 8 14.3l-5-5 7-.8L12 2z"/>' },
      { href: "community/staff", label: "Staff Team", icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>' },
      { href: "community/events", label: "Events", live: true, icon: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>' }
    ]}
  ];

  // ---- Edit the links below (Store / Vote / Vote) for the top-right dropdown ----
  var DROPDOWN_LINKS = [
    { label: "Store", href: "http://store.mokoko.org/", icon: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>' },
    { label: "Vote \u2014 minecraft-mp.com", href: "https://minecraft-mp.com/server/362210/vote/", icon: '<path d="M9 12l2 2 4-4"/><rect x="3" y="4" width="18" height="16" rx="2"/>' },
    { label: "Vote \u2014 minecraftservers.org", href: "https://minecraftservers.org/vote/692405", icon: '<path d="M9 12l2 2 4-4"/><rect x="3" y="4" width="18" height="16" rx="2"/>' }
  ];

  var DISCORD_URL = "https://discord.gg/2gbfRfr4DE";
  var STORE_URL = "http://store.mokoko.org/";
  var DISCORD_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.618-1.25.077.077 0 0 0-.078-.037 19.736 19.736 0 0 0-4.885 1.515.07.07 0 0 0-.032.028C.533 9.046-.319 13.58.099 18.058a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.873-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .078-.011c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .079.01c.12.099.246.198.373.292a.077.077 0 0 1-.007.128 12.3 12.3 0 0 1-1.873.891.077.077 0 0 0-.04.107c.36.698.772 1.363 1.225 1.993a.076.076 0 0 0 .084.029 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.056c.501-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.029ZM8.02 15.331c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.211 0 2.176 1.096 2.157 2.419 0 1.333-.956 2.419-2.157 2.419Zm7.975 0c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.211 0 2.176 1.096 2.157 2.419 0 1.333-.946 2.419-2.157 2.419Z"/></svg>';

  var stylesheet = document.querySelector('link[rel="stylesheet"][href*="style.css"]');
  var ROOT = stylesheet ? new URL('../', stylesheet.href).pathname : "../";
  var currentTheme = document.documentElement.dataset.theme === 'frost' ? 'frost' : 'warm';
  var currentPath = window.location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';

  var isRailCollapsed = false;
  var savedGroups = {};
  try {
    isRailCollapsed = window.localStorage.getItem('mokoko-sidebar-rail') === '1';
    savedGroups = JSON.parse(window.localStorage.getItem('mokoko-sidebar-groups') || '{}') || {};
  } catch (e) {}

  if (isRailCollapsed && window.innerWidth >= 961) {
    document.documentElement.classList.add('mk-rail-collapsed');
  }

  // ---- Rounded / Pill Sidebar & Top Bar Styles (Mobile Scroll Fixed) ----
  if (!document.getElementById('mk-sidebar-upgrade-css')) {
    var sbStyle = document.createElement('style');
    sbStyle.id = 'mk-sidebar-upgrade-css';
    sbStyle.textContent = ''
      + ':root {'
      + '  --sb-accent: #f2b857;'
      + '  --sb-accent-2: #ff9a8a;'
      + '  --sb-accent-rgb: 242, 184, 87;'
      + '  --sb-live: #7dbf8a;'
      + '  --sb-live-rgb: 125, 191, 138;'
      + '  --sb-surface: rgba(45, 31, 24, 0.68);'
      + '  --sb-surface-hi: rgba(62, 43, 33, 0.92);'
      + '  --sb-text: #e2d2bb;'
      + '  --sb-text-hi: #fff6e8;'
      + '  --sb-muted: #a69078;'
      + '  --tb-bg: rgba(28, 18, 14, 0.96);'
      + '  --sb-solid: #160e0b;'
      + '}'
      + '[data-theme="frost"] {'
      + '  --sb-accent: #7dd3fc;'
      + '  --sb-accent-2: #bae6fd;'
      + '  --sb-accent-rgb: 125, 211, 252;'
      + '  --sb-live: #34d399;'
      + '  --sb-live-rgb: 52, 211, 153;'
      + '  --sb-surface: rgba(17, 36, 56, 0.72);'
      + '  --sb-surface-hi: rgba(24, 49, 75, 0.92);'
      + '  --sb-text: #cbd5e1;'
      + '  --sb-text-hi: #f8fafc;'
      + '  --sb-muted: #84adc9;'
      + '  --tb-bg: rgba(10, 23, 36, 0.96);'
      + '  --sb-solid: #091522;'
      + '}'
      + '[data-theme="light"] {'
      + '  --sb-accent: #b56c12;'
      + '  --sb-accent-2: #a8323e;'
      + '  --sb-accent-rgb: 181, 108, 18;'
      + '  --sb-live: #2b6a3d;'
      + '  --sb-live-rgb: 43, 106, 61;'
      + '  --sb-surface: rgba(255, 250, 242, 0.94);'
      + '  --sb-surface-hi: #ffffff;'
      + '  --sb-text: #4a3525;'
      + '  --sb-text-hi: #1f140d;'
      + '  --sb-muted: #7a5f49;'
      + '  --tb-bg: rgba(251, 244, 233, 0.97);'
      + '  --sb-solid: #f8efe2;'
      + '}'

      /* ================= TOP MAIN BAR ================= */
      + 'header.topbar {'
      + '  display: flex !important;'
      + '  align-items: center !important;'
      + '  box-sizing: border-box !important;'
      + '  background: var(--tb-bg) !important;'
      + '  backdrop-filter: blur(12px);'
      + '  -webkit-backdrop-filter: blur(12px);'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.24) !important;'
      + '  border-radius: 9999px !important;'
      + '  box-shadow: 0 12px 28px -14px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 244, 226, 0.08) !important;'
      + '  padding-left: 16px !important;'
      + '  padding-right: 10px !important;'
      + '  gap: 8px !important;'
      + '}'
      + '[data-theme="light"] header.topbar {'
      + '  box-shadow: 0 10px 24px -14px rgba(60, 40, 20, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.8) !important;'
      + '}'
      /* Professional Crisp White Wordmark */
      + 'header.topbar .brand {'
      + '  display: inline-flex;'
      + '  align-items: center;'
      + '  text-decoration: none;'
      + '  padding: 4px 8px;'
      + '  border-radius: 9999px;'
      + '  flex-shrink: 0;'
      + '  transition: opacity .16s ease;'
      + '}'
      + 'header.topbar .brand:hover { opacity: 0.9; }'
      + 'header.topbar .brand-name {'
      + '  display: inline-flex;'
      + '  align-items: baseline;'
      + '  gap: 5px;'
      + '  font-family: "Nunito", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;'
      + '  font-size: 15.5px !important;'
      + '  font-weight: 600 !important;'
      + '  letter-spacing: -0.015em !important;'
      + '  color: #ffffff !important;'
      + '  white-space: nowrap;'
      + '}'
      + 'header.topbar .brand-hl {'
      + '  background: none !important;'
      + '  -webkit-background-clip: border-box !important;'
      + '  background-clip: border-box !important;'
      + '  -webkit-text-fill-color: #ffffff !important;'
      + '  color: #ffffff !important;'
      + '  font-weight: 800 !important;'
      + '  letter-spacing: -0.02em !important;'
      + '}'
      + '[data-theme="light"] header.topbar .brand-name {'
      + '  color: #1f140d !important;'
      + '}'
      + '[data-theme="light"] header.topbar .brand-hl {'
      + '  -webkit-text-fill-color: #1f140d !important;'
      + '  color: #1f140d !important;'
      + '}'
      + 'header.topbar .home-nav {'
      + '  display: flex;'
      + '  align-items: center;'
      + '  gap: 4px !important;'
      + '  margin-left: auto;'
      + '}'
      + 'body.has-section-nav header.topbar .home-nav {'
      + '  display: none !important;'
      + '}'
      + 'header.topbar .home-nav a {'
      + '  padding: 6px 12px !important;'
      + '  border-radius: 9999px !important;'
      + '  font-size: 13px !important;'
      + '  font-weight: 700 !important;'
      + '  color: var(--sb-text) !important;'
      + '  border: 1px solid transparent;'
      + '  text-decoration: none;'
      + '  transition: background .16s ease, color .16s ease, border-color .16s ease !important;'
      + '}'
      + 'header.topbar .home-nav a:hover {'
      + '  background: rgba(var(--sb-accent-rgb), 0.12) !important;'
      + '  border-color: rgba(var(--sb-accent-rgb), 0.25) !important;'
      + '  color: var(--sb-text-hi) !important;'
      + '}'
      /* Inline Section Navigation Slot (Bounded Flex Width so Nav Scrolls) */
      + 'header.topbar .section-nav-slot {'
      + '  display: none !important;'
      + '  flex: 1 1 0% !important;'
      + '  width: 0 !important;'
      + '  min-width: 0 !important;'
      + '  max-width: 100% !important;'
      + '  align-items: center !important;'
      + '  justify-content: flex-end;'
      + '  overflow: hidden !important;'
      + '}'
      + 'body.has-section-nav header.topbar .section-nav-slot {'
      + '  display: flex !important;'
      + '}'
      + 'header.topbar .section-nav-slot .mk-jumpbar {'
      + '  display: flex !important;'
      + '  align-items: center !important;'
      + '  width: 100% !important;'
      + '  min-width: 0 !important;'
      + '  max-width: 100% !important;'
      + '  background: transparent !important;'
      + '  border: none !important;'
      + '  outline: none !important;'
      + '  box-shadow: none !important;'
      + '  backdrop-filter: none !important;'
      + '  -webkit-backdrop-filter: none !important;'
      + '  margin: 0 !important;'
      + '  padding: 0 !important;'
      + '  position: static !important;'
      + '  overflow: hidden !important;'
      + '}'
      + 'header.topbar .section-nav-slot nav {'
      + '  display: flex !important;'
      + '  align-items: center !important;'
      + '  gap: 4px !important;'
      + '  width: 100% !important;'
      + '  min-width: 0 !important;'
      + '  max-width: 100% !important;'
      + '  height: 34px !important;'
      + '  justify-content: flex-end;'
      + '  overflow-x: auto !important;'
      + '  overflow-y: hidden !important;'
      + '  touch-action: pan-x !important;'
      + '  -webkit-overflow-scrolling: touch !important;'
      + '  overscroll-behavior-x: contain;'
      + '  scrollbar-width: none !important;'
      + '  -ms-overflow-style: none !important;'
      + '  padding: 0 !important;'
      + '  margin: 0 !important;'
      + '  border: none !important;'
      + '  background: transparent !important;'
      + '}'
      + 'header.topbar .section-nav-slot nav::-webkit-scrollbar {'
      + '  display: none !important;'
      + '  width: 0 !important;'
      + '  height: 0 !important;'
      + '}'
      + 'header.topbar .section-nav-slot a {'
      + '  position: relative;'
      + '  display: inline-flex !important;'
      + '  align-items: center !important;'
      + '  justify-content: center !important;'
      + '  gap: 5px;'
      + '  height: 30px !important;'
      + '  min-height: 30px !important;'
      + '  padding: 0 11px !important;'
      + '  margin: 0 !important;'
      + '  border-radius: 9999px !important;'
      + '  font-size: 12px !important;'
      + '  font-weight: 700 !important;'
      + '  line-height: 1 !important;'
      + '  white-space: nowrap !important;'
      + '  text-decoration: none !important;'
      + '  color: var(--sb-text) !important;'
      + '  border: 1px solid transparent !important;'
      + '  outline: none !important;'
      + '  background: transparent !important;'
      + '  box-shadow: none !important;'
      + '  touch-action: pan-x !important;'
      + '  flex: 0 0 auto !important;'
      + '  transition: background .16s ease, color .16s ease, border-color .16s ease !important;'
      + '}'
      + 'header.topbar .section-nav-slot a::before,'
      + 'header.topbar .section-nav-slot a::after {'
      + '  content: none !important;'
      + '  display: none !important;'
      + '}'
      + 'header.topbar .section-nav-slot a:hover {'
      + '  background: rgba(var(--sb-accent-rgb), 0.12) !important;'
      + '  border-color: rgba(var(--sb-accent-rgb), 0.25) !important;'
      + '  color: var(--sb-text-hi) !important;'
      + '}'
      + 'header.topbar .section-nav-slot a.active,'
      + 'header.topbar .section-nav-slot a[aria-current="location"],'
      + 'header.topbar .section-nav-slot a[aria-current="page"],'
      + 'header.topbar .section-nav-slot a[aria-current="true"] {'
      + '  background: rgba(var(--sb-accent-rgb), 0.2) !important;'
      + '  border-color: rgba(var(--sb-accent-rgb), 0.52) !important;'
      + '  color: var(--sb-accent) !important;'
      + '  box-shadow: none !important;'
      + '  outline: none !important;'
      + '}'
      + 'header.topbar .topbar-right {'
      + '  display: flex !important;'
      + '  align-items: center !important;'
      + '  gap: 6px !important;'
      + '  flex-shrink: 0 !important;'
      + '}'
      + 'header.topbar #snow-toggle,'
      + 'header.topbar #globalSnowToggle {'
      + '  display: inline-flex !important;'
      + '  align-items: center;'
      + '  gap: 6px;'
      + '  height: 34px !important;'
      + '  padding: 0 13px !important;'
      + '  border-radius: 9999px !important;'
      + '  background: var(--sb-surface) !important;'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.26) !important;'
      + '  color: var(--sb-text-hi) !important;'
      + '  font-size: 12px !important;'
      + '  font-weight: 700 !important;'
      + '  white-space: nowrap;'
      + '  cursor: pointer;'
      + '  transition: background .16s ease, border-color .16s ease, color .16s ease !important;'
      + '}'
      + 'header.topbar #snow-toggle[hidden],'
      + 'header.topbar #globalSnowToggle[hidden] {'
      + '  display: none !important;'
      + '}'
      + 'header.topbar #snow-toggle:hover,'
      + 'header.topbar #globalSnowToggle:hover {'
      + '  background: rgba(var(--sb-accent-rgb), 0.16) !important;'
      + '  border-color: rgba(var(--sb-accent-rgb), 0.5) !important;'
      + '}'
      + 'header.topbar #snow-toggle[aria-pressed="true"],'
      + 'header.topbar #globalSnowToggle[aria-pressed="true"] {'
      + '  background: rgba(var(--sb-accent-rgb), 0.16) !important;'
      + '  border-color: rgba(var(--sb-accent-rgb), 0.45) !important;'
      + '  color: var(--sb-accent) !important;'
      + '}'
      + 'header.topbar #menuBtn,'
      + 'header.topbar #themeToggle,'
      + 'header.topbar #linksBtn {'
      + '  width: 34px !important;'
      + '  height: 34px !important;'
      + '  min-width: 34px !important;'
      + '  padding: 0 !important;'
      + '  border-radius: 50% !important;'
      + '  background: var(--sb-surface) !important;'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.24) !important;'
      + '  color: var(--sb-text-hi) !important;'
      + '  display: inline-flex !important;'
      + '  align-items: center !important;'
      + '  justify-content: center !important;'
      + '  flex-shrink: 0 !important;'
      + '  transition: background .16s ease, border-color .16s ease !important;'
      + '}'
      + 'header.topbar #menuBtn:hover,'
      + 'header.topbar #themeToggle:hover,'
      + 'header.topbar #linksBtn:hover {'
      + '  background: rgba(var(--sb-accent-rgb), 0.16) !important;'
      + '  border-color: rgba(var(--sb-accent-rgb), 0.5) !important;'
      + '}'
      + '@media (min-width: 961px) {'
      + '  header.topbar #menuBtn { display: none !important; }'
      + '}'
      + 'header.topbar .dropdown {'
      + '  top: calc(100% + 10px) !important;'
      + '  right: 0 !important;'
      + '  min-width: 225px !important;'
      + '  padding: 6px !important;'
      + '  border-radius: 18px !important;'
      + '  background: var(--tb-bg) !important;'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.28) !important;'
      + '  box-shadow: 0 18px 36px -12px rgba(0, 0, 0, 0.72) !important;'
      + '}'
      + 'header.topbar .dropdown a {'
      + '  display: flex !important;'
      + '  align-items: center !important;'
      + '  gap: 9px;'
      + '  padding: 8px 12px !important;'
      + '  border-radius: 9999px !important;'
      + '  font-size: 13px !important;'
      + '  font-weight: 700 !important;'
      + '  color: var(--sb-text) !important;'
      + '  text-decoration: none;'
      + '  transition: background .16s ease, color .16s ease !important;'
      + '}'
      + 'header.topbar .dropdown a:hover {'
      + '  background: rgba(var(--sb-accent-rgb), 0.15) !important;'
      + '  color: var(--sb-text-hi) !important;'
      + '}'
      + 'header.topbar .dropdown a svg {'
      + '  width: 14px;'
      + '  height: 14px;'
      + '  color: var(--sb-accent);'
      + '  flex-shrink: 0;'
      + '}'
      + 'header.topbar .mk-dd-ext {'
      + '  margin-left: auto;'
      + '  font-size: 11px;'
      + '  color: var(--sb-muted);'
      + '}'

      /* Mobile Top Bar: Section Pills Inside Top Bar with True Horizontal Swipe */
      + '@media (max-width: 960px) {'
      + '  html.has-section-nav, body.has-section-nav { scroll-padding-top: 76px; }'
      + '  header.topbar {'
      + '    padding-left: 8px !important;'
      + '    padding-right: 8px !important;'
      + '    gap: 6px !important;'
      + '    backdrop-filter: none !important;'
      + '    -webkit-backdrop-filter: none !important;'
      + '  }'
      + '  body.has-section-nav header.topbar .brand {'
      + '    display: none !important;'
      + '  }'
      + '  header.topbar .brand { padding: 2px 4px; margin-right: auto; }'
      + '  header.topbar .brand-name { font-size: 14.5px !important; gap: 4px; }'
      + '  header.topbar #snow-toggle,'
      + '  header.topbar #globalSnowToggle {'
      + '    width: 34px !important;'
      + '    min-width: 34px !important;'
      + '    padding: 0 !important;'
      + '    justify-content: center !important;'
      + '  }'
      + '  header.topbar #snow-toggle-label,'
      + '  header.topbar .global-snow-label {'
      + '    display: none !important;'
      + '  }'
      + '  body.has-section-nav header.topbar .section-nav-slot {'
      + '    position: static !important;'
      + '    flex: 1 1 0% !important;'
      + '    width: 0 !important;'
      + '    min-width: 0 !important;'
      + '    max-width: 100% !important;'
      + '    height: 36px !important;'
      + '    padding: 0 !important;'
      + '    border: none !important;'
      + '    background: transparent !important;'
      + '    box-shadow: none !important;'
      + '    justify-content: flex-start !important;'
      + '    overflow: hidden !important;'
      + '  }'
      + '  body.has-section-nav header.topbar .section-nav-slot nav,'
      + '  body.has-section-nav header.topbar .section-nav-slot .mk-jumpbar {'
      + '    justify-content: flex-start !important;'
      + '  }'
      + '  body.has-section-nav header.topbar .section-nav-slot nav {'
      + '    padding: 0 4px !important;'
      + '    height: 36px !important;'
      + '  }'
      + '}'

      /* ================= FLOATING ROUNDED / PILL SIDEBAR (PC & MOBILE) ================= */
      + '#sidebar {'
      + '  --sb-bg: linear-gradient(180deg, #1b110d 0%, #120b09 100%);'
      + '  display: flex !important;'
      + '  flex-direction: column !important;'
      + '  background: var(--sb-bg) !important;'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.24) !important;'
      + '  border-radius: 30px !important;'
      + '  overflow: hidden !important;'
      + '  box-shadow: 0 14px 34px -14px rgba(0, 0, 0, 0.65) !important;'
      + '  padding-bottom: env(safe-area-inset-bottom, 0px);'
      + '  backface-visibility: hidden;'
      + '  -webkit-backface-visibility: hidden;'
      + '}'
      + '[data-theme="frost"] #sidebar {'
      + '  --sb-bg: linear-gradient(180deg, #0b1826 0%, #071019 100%);'
      + '}'
      + '[data-theme="light"] #sidebar {'
      + '  --sb-bg: linear-gradient(180deg, #fcf6ec 0%, #f3e8d6 100%);'
      + '  box-shadow: 0 12px 28px -14px rgba(60, 40, 20, 0.14) !important;'
      + '}'
      + '#sidebarBackdrop {'
      + '  backdrop-filter: none !important;'
      + '  -webkit-backdrop-filter: none !important;'
      + '  transition: opacity .22s ease !important;'
      + '  will-change: opacity;'
      + '}'
      + 'html.mk-sb-sliding #snow-canvas {'
      + '  visibility: hidden !important;'
      + '}'
      + 'html.mk-sb-sliding #sidebar * {'
      + '  transition: none !important;'
      + '}'
      + '#sidebar .sidebar-head {'
      + '  flex-shrink: 0 !important;'
      + '  padding: 12px 14px 6px !important;'
      + '  border-bottom: none !important;'
      + '  display: flex !important;'
      + '  align-items: center !important;'
      + '  justify-content: space-between !important;'
      + '  gap: 8px;'
      + '}'
      + '#sidebar .mk-sb-caption {'
      + '  font-size: 10.5px;'
      + '  font-weight: 800;'
      + '  letter-spacing: 0.1em;'
      + '  text-transform: uppercase;'
      + '  color: var(--sb-muted);'
      + '  padding-left: 6px;'
      + '  white-space: nowrap;'
      + '  overflow: hidden;'
      + '  transition: opacity .18s ease;'
      + '}'
      + '#sidebar .mk-rail-toggle, #sidebar .sidebar-close {'
      + '  width: 30px !important;'
      + '  height: 30px !important;'
      + '  min-width: 30px !important;'
      + '  padding: 0 !important;'
      + '  border-radius: 50% !important;'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.28) !important;'
      + '  background: var(--sb-surface) !important;'
      + '  color: var(--sb-text) !important;'
      + '  align-items: center !important;'
      + '  justify-content: center !important;'
      + '  cursor: pointer;'
      + '  flex-shrink: 0;'
      + '  transition: background .16s ease, color .16s ease, border-color .16s ease;'
      + '}'
      + '#sidebar .mk-rail-toggle { display: none; }'
      + '#sidebar .mk-rail-toggle:hover, #sidebar .sidebar-close:hover {'
      + '  background: rgba(var(--sb-accent-rgb), 0.16) !important;'
      + '  border-color: rgba(var(--sb-accent-rgb), 0.5) !important;'
      + '  color: var(--sb-accent) !important;'
      + '}'
      + '#sidebar .mk-rail-toggle svg, #sidebar .sidebar-close svg { width: 14px; height: 14px; transition: transform .24s cubic-bezier(.22, 1, .36, 1); }'
      + '#sidebar .sidebar-body {'
      + '  flex: 1 1 0% !important;'
      + '  min-height: 0 !important;'
      + '  max-height: none !important;'
      + '  padding: 6px 8px 14px !important;'
      + '  display: flex !important;'
      + '  flex-direction: column !important;'
      + '  gap: 10px;'
      + '  overflow-y: auto !important;'
      + '  overflow-x: hidden !important;'
      + '  touch-action: pan-y !important;'
      + '  overscroll-behavior: contain;'
      + '  -webkit-overflow-scrolling: touch !important;'
      + '  scrollbar-width: thin;'
      + '  scrollbar-color: rgba(var(--sb-accent-rgb), 0.32) transparent;'
      + '}'
      + '#sidebar .sidebar-body::-webkit-scrollbar { width: 4px; }'
      + '#sidebar .sidebar-body::-webkit-scrollbar-track { background: transparent; }'
      + '#sidebar .sidebar-body::-webkit-scrollbar-thumb {'
      + '  background: rgba(var(--sb-accent-rgb), 0.3);'
      + '  border-radius: 9999px;'
      + '}'
      + '#sidebar .sidebar-body::-webkit-scrollbar-thumb:hover {'
      + '  background: rgba(var(--sb-accent-rgb), 0.55);'
      + '}'
      + '#sidebar .navgroup { margin: 0 !important; flex-shrink: 0; }'
      + '#sidebar .navgroup-toggle {'
      + '  width: 100%;'
      + '  display: flex;'
      + '  align-items: center;'
      + '  justify-content: space-between;'
      + '  padding: 4px 10px 5px;'
      + '  background: transparent;'
      + '  border: none;'
      + '  color: var(--sb-accent);'
      + '  font-size: 10.5px;'
      + '  font-weight: 800;'
      + '  letter-spacing: 0.09em;'
      + '  text-transform: uppercase;'
      + '  white-space: nowrap;'
      + '  cursor: pointer;'
      + '  transition: opacity .18s ease;'
      + '}'
      + '#sidebar .navgroup-left {'
      + '  display: flex;'
      + '  align-items: center;'
      + '  gap: 7px;'
      + '}'
      + '#sidebar .navgroup-dot {'
      + '  width: 6px;'
      + '  height: 6px;'
      + '  border-radius: 50% !important;'
      + '  background: var(--sb-accent);'
      + '  flex-shrink: 0;'
      + '}'
      + '#sidebar .navgroup-chev {'
      + '  width: 12px;'
      + '  height: 12px;'
      + '  opacity: 0.75;'
      + '  flex-shrink: 0;'
      + '  transition: transform .18s ease;'
      + '}'
      + '#sidebar .navgroup.is-collapsed .navgroup-chev { transform: rotate(-90deg); }'
      + '#sidebar .navgroup.is-collapsed .navgroup-items { display: none; }'
      + '#sidebar .navgroup-items {'
      + '  display: flex;'
      + '  flex-direction: column;'
      + '  gap: 3px;'
      + '}'
      + '#sidebar .navlink {'
      + '  position: relative;'
      + '  display: flex !important;'
      + '  align-items: center;'
      + '  gap: 10px;'
      + '  padding: 5px 12px 5px 5px !important;'
      + '  border-radius: 9999px !important;'
      + '  color: var(--sb-text) !important;'
      + '  font-size: 13.5px;'
      + '  font-weight: 600;'
      + '  white-space: nowrap;'
      + '  touch-action: pan-y !important;'
      + '  border: 1px solid transparent;'
      + '  transition: background .16s ease, color .16s ease, border-color .16s ease !important;'
      + '}'
      + '#sidebar .navlink > span:not(.mk-nav-ico) {'
      + '  transition: opacity .18s ease;'
      + '}'
      + '#sidebar .navlink:hover {'
      + '  background: rgba(var(--sb-accent-rgb), 0.1) !important;'
      + '  border-color: rgba(var(--sb-accent-rgb), 0.24) !important;'
      + '  color: var(--sb-text-hi) !important;'
      + '}'
      + '#sidebar .mk-nav-ico {'
      + '  width: 34px !important;'
      + '  height: 34px !important;'
      + '  border-radius: 50% !important;'
      + '  display: grid !important;'
      + '  place-items: center !important;'
      + '  background: var(--sb-surface) !important;'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.18) !important;'
      + '  color: var(--sb-muted) !important;'
      + '  flex-shrink: 0;'
      + '  transition: background .16s ease, color .16s ease, border-color .16s ease;'
      + '}'
      + '#sidebar .mk-nav-ico svg {'
      + '  width: 15px !important;'
      + '  height: 15px !important;'
      + '  stroke: currentColor;'
      + '}'
      + '#sidebar .navlink:hover .mk-nav-ico {'
      + '  background: rgba(var(--sb-accent-rgb), 0.16) !important;'
      + '  border-color: rgba(var(--sb-accent-rgb), 0.38) !important;'
      + '  color: var(--sb-accent) !important;'
      + '}'
      + '#sidebar .navlink.active, #sidebar .navlink[aria-current="page"] {'
      + '  background: linear-gradient(90deg, rgba(var(--sb-accent-rgb), 0.2) 0%, rgba(var(--sb-accent-rgb), 0.05) 100%) !important;'
      + '  border-color: rgba(var(--sb-accent-rgb), 0.42) !important;'
      + '  color: var(--sb-text-hi) !important;'
      + '  font-weight: 700 !important;'
      + '}'
      + '#sidebar .navlink.active .mk-nav-ico, #sidebar .navlink[aria-current="page"] .mk-nav-ico {'
      + '  background: rgba(var(--sb-accent-rgb), 0.14) !important;'
      + '  border-color: rgba(var(--sb-accent-rgb), 0.45) !important;'
      + '  color: var(--sb-accent) !important;'
      + '  box-shadow: none !important;'
      + '}'
      + '#sidebar .navlink.active .mk-nav-ico svg, #sidebar .navlink[aria-current="page"] .mk-nav-ico svg {'
      + '  color: var(--sb-accent) !important;'
      + '  stroke: var(--sb-accent) !important;'
      + '}'
      + '#sidebar .live-badge {'
      + '  margin-left: auto;'
      + '  display: inline-flex;'
      + '  align-items: center;'
      + '  gap: 4px;'
      + '  font-size: 9.5px;'
      + '  font-weight: 800;'
      + '  letter-spacing: 0.06em;'
      + '  text-transform: uppercase;'
      + '  padding: 2px 7px;'
      + '  border-radius: 9999px !important;'
      + '  background: rgba(var(--sb-live-rgb), 0.16);'
      + '  color: var(--sb-live);'
      + '  border: 1px solid rgba(var(--sb-live-rgb), 0.38);'
      + '}'
      + '#sidebar .live-badge::before {'
      + '  content: "";'
      + '  width: 5px;'
      + '  height: 5px;'
      + '  border-radius: 50% !important;'
      + '  background: var(--sb-live);'
      + '}'
      + '#sidebar .soon-badge {'
      + '  margin-left: auto;'
      + '  font-size: 9.5px;'
      + '  font-weight: 800;'
      + '  letter-spacing: 0.05em;'
      + '  text-transform: uppercase;'
      + '  padding: 2px 7px;'
      + '  border-radius: 9999px !important;'
      + '  background: rgba(var(--sb-accent-rgb), 0.15);'
      + '  color: var(--sb-accent);'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.3);'
      + '}'
      /* Need A Hand Card — Fitted Buttons Inside Card at Bottom of Scroll */
      + '#sidebar .sidebar-foot {'
      + '  box-sizing: border-box !important;'
      + '  width: 100% !important;'
      + '  max-width: 100% !important;'
      + '  flex-shrink: 0 !important;'
      + '  margin: 6px 0 2px !important;'
      + '  padding: 12px !important;'
      + '  border-radius: 22px !important;'
      + '  background: linear-gradient(145deg, rgba(88, 101, 242, 0.15), rgba(var(--sb-accent-rgb), 0.07)) !important;'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.22) !important;'
      + '  overflow: hidden;'
      + '}'
      + '#sidebar .mk-foot-row {'
      + '  display: grid !important;'
      + '  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;'
      + '  align-items: center !important;'
      + '  gap: 6px !important;'
      + '  width: 100% !important;'
      + '}'
      + '#sidebar .sidebar-discord-link {'
      + '  box-sizing: border-box !important;'
      + '  width: 100% !important;'
      + '  min-width: 0 !important;'
      + '  justify-content: center !important;'
      + '  border-radius: 9999px !important;'
      + '  padding: 8px 8px !important;'
      + '  font-size: 12px !important;'
      + '  transition: background .16s ease !important;'
      + '}'
      + '#sidebar .mk-store-link {'
      + '  box-sizing: border-box !important;'
      + '  width: 100% !important;'
      + '  min-width: 0 !important;'
      + '  display: inline-flex !important;'
      + '  align-items: center !important;'
      + '  justify-content: center !important;'
      + '  padding: 8px 8px !important;'
      + '  border-radius: 9999px !important;'
      + '  background: rgba(var(--sb-accent-rgb), 0.16);'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.35);'
      + '  color: var(--sb-accent);'
      + '  font-size: 12px !important;'
      + '  font-weight: 700;'
      + '  text-decoration: none;'
      + '  white-space: nowrap;'
      + '  transition: background .16s ease;'
      + '}'
      + '#sidebar .mk-store-link:hover {'
      + '  background: rgba(var(--sb-accent-rgb), 0.26);'
      + '}'

      /* Mobile Floating Rounded Drawer — Definite Height + Smooth Touch Scroll */
      + '@media (max-width: 960px) {'
      + '  #sidebar .mk-rail-toggle { display: none !important; }'
      + '  #sidebar .sidebar-close { display: inline-flex !important; }'
      + '  #sidebar {'
      + '    top: 10px !important;'
      + '    bottom: 10px !important;'
      + '    left: 10px !important;'
      + '    margin: 0 !important;'
      + '    height: calc(100vh - 20px) !important;'
      + '    height: calc(100dvh - 20px) !important;'
      + '    max-height: calc(100vh - 20px) !important;'
      + '    width: min(82vw, 296px) !important;'
      + '    max-width: 296px !important;'
      + '    background: var(--sb-solid) !important;'
      + '    border-radius: 28px !important;'
      + '    box-shadow: none !important;'
      + '    transform: translate3d(calc(-100% - 20px), 0, 0);'
      + '    will-change: transform;'
      + '    transition: transform .24s cubic-bezier(.22, 1, .36, 1) !important;'
      + '  }'
      + '  #sidebar.open,'
      + '  body.sidebar-open #sidebar,'
      + '  #sidebar[aria-hidden="false"] {'
      + '    pointer-events: auto !important;'
      + '    transform: translate3d(0, 0, 0) !important;'
      + '  }'
      + '  #sidebar .navlink.active, #sidebar .navlink[aria-current="page"] {'
      + '    background: rgba(var(--sb-accent-rgb), 0.16) !important;'
      + '  }'
      + '  #sidebar .sidebar-foot {'
      + '    background: rgba(88, 101, 242, 0.12) !important;'
      + '  }'
      + '  #sidebar .sidebar-head { padding: 14px 14px 8px !important; }'
      + '  #sidebar .navlink { min-height: 44px; }'
      + '  #sidebar .navgroup-toggle { min-height: 36px; }'
      + '}'

      /* PC Smooth Animated Container & Clean Collapsed Pill Rail */
      + '@media (min-width: 961px) {'
      + '  #sidebar .sidebar-close { display: none !important; }'
      + '  #sidebar .mk-rail-toggle { display: inline-flex !important; }'
      + '  .shell {'
      + '    display: grid !important;'
      + '    grid-template-columns: 252px minmax(0, 1fr) !important;'
      + '    padding-left: 14px;'
      + '    gap: 14px;'
      + '    transition: grid-template-columns .28s cubic-bezier(.22, 1, .36, 1) !important;'
      + '  }'
      + '  #sidebar {'
      + '    position: sticky !important;'
      + '    top: 76px !important;'
      + '    width: 252px !important;'
      + '    min-width: 0 !important;'
      + '    height: calc(100vh - 90px) !important;'
      + '    max-height: calc(100vh - 90px) !important;'
      + '    margin: 0 !important;'
      + '    border-radius: 30px !important;'
      + '    will-change: width;'
      + '    transition: width .28s cubic-bezier(.22, 1, .36, 1), border-radius .28s cubic-bezier(.22, 1, .36, 1) !important;'
      + '  }'
      + '  html.mk-rail-collapsed .shell {'
      + '    grid-template-columns: 62px minmax(0, 1fr) !important;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar {'
      + '    width: 62px !important;'
      + '    border-radius: 31px !important;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .sidebar-head {'
      + '    justify-content: center !important;'
      + '    padding: 13px 0 7px !important;'
      + '    gap: 0;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .mk-sb-caption {'
      + '    display: none !important;'
      + '    opacity: 0;'
      + '    width: 0;'
      + '    padding: 0;'
      + '    pointer-events: none;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .mk-rail-toggle svg { transform: rotate(180deg); }'
      + '  html.mk-rail-collapsed #sidebar .sidebar-body {'
      + '    padding: 4px 0 12px !important;'
      + '    gap: 6px;'
      + '    align-items: center;'
      + '    scrollbar-width: none;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .sidebar-body::-webkit-scrollbar { display: none; }'
      + '  html.mk-rail-collapsed #sidebar .navgroup {'
      + '    width: 100%;'
      + '    display: flex;'
      + '    flex-direction: column;'
      + '    align-items: center;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .navgroup-toggle {'
      + '    display: none !important;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .navgroup.is-collapsed .navgroup-items {'
      + '    display: flex !important;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .navgroup-items {'
      + '    align-items: center;'
      + '    gap: 6px;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .navlink,'
      + '  html.mk-rail-collapsed #sidebar .navlink:hover,'
      + '  html.mk-rail-collapsed #sidebar .navlink.active,'
      + '  html.mk-rail-collapsed #sidebar .navlink[aria-current="page"] {'
      + '    width: 38px !important;'
      + '    height: 38px !important;'
      + '    padding: 0 !important;'
      + '    gap: 0 !important;'
      + '    justify-content: center !important;'
      + '    background: transparent !important;'
      + '    border: none !important;'
      + '    box-shadow: none !important;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .navlink > span:not(.mk-nav-ico) {'
      + '    display: none !important;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .mk-nav-ico {'
      + '    width: 38px !important;'
      + '    height: 38px !important;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .navlink.active .mk-nav-ico,'
      + '  html.mk-rail-collapsed #sidebar .navlink[aria-current="page"] .mk-nav-ico {'
      + '    background: rgba(var(--sb-accent-rgb), 0.2) !important;'
      + '    border-color: rgba(var(--sb-accent-rgb), 0.6) !important;'
      + '    box-shadow: 0 0 12px rgba(var(--sb-accent-rgb), 0.22) !important;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .sidebar-foot {'
      + '    display: none !important;'
      + '  }'
      /* ---- Collapsed rail: force true horizontal centering ---- */
      + '  html.mk-rail-collapsed #sidebar {'
      + '    padding: 0 !important;'
      + '    box-sizing: border-box !important;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .sidebar-head,'
      + '  html.mk-rail-collapsed #sidebar .sidebar-body {'
      + '    box-sizing: border-box !important;'
      + '    width: 100% !important;'
      + '    margin: 0 !important;'
      + '    padding-left: 0 !important;'
      + '    padding-right: 0 !important;'
      + '    align-items: center !important;'
      + '    justify-content: center !important;'
      + '    scrollbar-gutter: auto !important;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .mk-rail-toggle {'
      + '    margin: 0 !important;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .navgroup,'
      + '  html.mk-rail-collapsed #sidebar .navgroup-items {'
      + '    box-sizing: border-box !important;'
      + '    width: 100% !important;'
      + '    margin: 0 !important;'
      + '    padding: 0 !important;'
      + '    align-items: center !important;'
      + '  }'
      + '  html.mk-rail-collapsed #sidebar .navlink,'
      + '  html.mk-rail-collapsed #sidebar .mk-nav-ico {'
      + '    box-sizing: border-box !important;'
      + '    margin: 0 auto !important;'
      + '  }'
      + '}'

      /* Floating Pill Tooltip for Collapsed PC Rail */
      + '#mkRailTooltip {'
      + '  position: fixed;'
      + '  z-index: 1200;'
      + '  padding: 6px 13px;'
      + '  border-radius: 9999px;'
      + '  background: var(--tb-bg);'
      + '  color: var(--sb-text-hi);'
      + '  border: 1px solid rgba(var(--sb-accent-rgb), 0.42);'
      + '  font-size: 12px;'
      + '  font-weight: 700;'
      + '  white-space: nowrap;'
      + '  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45);'
      + '  pointer-events: none;'
      + '  opacity: 0;'
      + '  transform: translateY(-50%) translateX(-4px);'
      + '  transition: opacity .14s ease, transform .14s ease;'
      + '}'
      + '#mkRailTooltip.is-visible {'
      + '  opacity: 1;'
      + '  transform: translateY(-50%) translateX(0);'
      + '}';
    document.head.appendChild(sbStyle);
  }

  function icon(d){
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
  }

  function dropdownLinksHtml(){
    return DROPDOWN_LINKS.map(function(l){
      var ico = l.icon ? icon(l.icon) : '';
      return '<a href="' + l.href + '" target="_blank" rel="noopener">'
        + ico
        + '<span>' + l.label + '</span>'
        + '<span class="mk-dd-ext" aria-hidden="true">\u2197</span>'
        + '</a>';
    }).join('');
  }

  var TOPBAR_HTML = ''
    + '<header class="topbar" role="banner">'
    + '  <button class="icon-btn menu-btn" id="menuBtn" type="button" aria-label="Open navigation" aria-controls="sidebar" aria-expanded="false">'
    + '    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line class="ham-line l1" x1="3" y1="6" x2="21" y2="6"/><line class="ham-line l2" x1="3" y1="12" x2="21" y2="12"/><line class="ham-line l3" x1="3" y1="18" x2="21" y2="18"/></svg>'
    + '  </button>'
    + '  <a class="brand" href="' + ROOT + '">'
    + '    <span class="brand-name"><span class="brand-hl">Mokoko!</span> Community</span>'
    + '  </a>'
    + '  <nav class="home-nav" aria-label="Main sections">'
    + '    <a href="' + ROOT + '#explore">Explore</a>'
    + '    <a href="' + ROOT + 'getting-started/joining">Join</a>'
    + '    <a href="' + ROOT + 'gameplay/survival">Gameplay</a>'
    + '    <a href="' + ROOT + 'fishing">Fishing</a>'
    + '    <a href="' + ROOT + 'community/ranks">Ranks</a>'
    + '  </nav>'
    + '  <div class="section-nav-slot" id="sectionNavSlot"></div>'
    + '  <div class="topbar-right">'
    + '    <button class="icon-btn global-snow-toggle" id="globalSnowToggle" type="button" aria-pressed="false" aria-label="Turn snowfall on" title="Snowfall: off" hidden>'
    + '      ' + icon('<path d="M12 2v20M4.93 4.93l14.14 14.14M2 12h20M4.93 19.07 19.07 4.93"/><path d="m8 4 4 2 4-2M8 20l4-2 4 2M4 8l2 4-2 4M20 8l-2 4 2 4"/>')
    + '      <span class="global-snow-label">Snow: Off</span>'
    + '    </button>'
    + '    <button class="icon-btn theme-toggle" id="themeToggle" type="button" aria-pressed="' + (currentTheme === 'frost' ? 'true' : 'false') + '" aria-label="Toggle color theme" title="Toggle color theme">'
    + '      <span class="theme-swatch theme-swatch-' + currentTheme + '" aria-hidden="true"></span>'
    + '    </button>'
    + '    <div class="menu-wrap">'
    + '      <button class="icon-btn menu-toggle" id="linksBtn" aria-label="More links" aria-haspopup="true" aria-expanded="false">'
    + '        ' + icon('<path d="M6 9l6 6 6-6"/>')
    + '      </button>'
    + '      <div class="dropdown" id="linksDropdown">' + dropdownLinksHtml() + '</div>'
    + '    </div>'
    + '  </div>'
    + '</header>';

  function sidebarInner(){
    var chev = '<svg class="navgroup-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    return NAV.map(function(g){
      var hasActiveItem = false;
      var items = g.items.map(function(it){
        var clean = it.href.replace(/^\//, '');
        var href = ROOT + clean;
        var itemPath = new URL(href, window.location.origin).pathname.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
        var isCurrent = itemPath === currentPath;
        if (isCurrent) hasActiveItem = true;
        var badge = it.live
          ? '<span class="live-badge">Live</span>'
          : (it.soon ? '<span class="soon-badge">Soon</span>' : '');
        return '<a class="navlink' + (isCurrent ? ' active' : '') + '" href="'+href+'" data-label="'+it.label+'"' + (isCurrent ? ' aria-current="page"' : '') + '>'
          + '<span class="mk-nav-ico">'+icon(it.icon)+'</span>'
          + '<span>'+it.label+'</span>'
          + badge
          + '</a>';
      }).join('');
      var collapsed = !hasActiveItem && !!savedGroups[g.group];
      return '<div class="navgroup' + (collapsed ? ' is-collapsed' : '') + '" data-group="'+g.group+'">'
        + '<button type="button" class="navgroup-toggle" aria-expanded="' + (collapsed ? 'false' : 'true') + '">'
        + '  <span class="navgroup-left"><span class="navgroup-dot" aria-hidden="true"></span><span>'+g.group+'</span></span>'
        +    chev
        + '</button>'
        + '<div class="navgroup-items">'+items+'</div>'
        + '</div>';
    }).join('');
  }

  function sidebarFooter(){
    return '<div class="sidebar-foot">'
      + '  <div class="navgroup-title">Need a hand?</div>'
      + '  <p>Ask the community, share builds and hear about updates.</p>'
      + '  <div class="mk-foot-row">'
      + '    <a class="sidebar-discord-link" href="' + DISCORD_URL + '" target="_blank" rel="noopener">' + DISCORD_ICON + '<span>Discord</span></a>'
      + '    <a class="mk-store-link" href="' + STORE_URL + '" target="_blank" rel="noopener">Store \u2197</a>'
      + '  </div>'
      + '</div>';
  }

  var SIDEBAR_HTML = ''
    + '<nav class="sidebar" id="sidebar" aria-label="Wiki navigation">'
    + '  <div class="sidebar-head">'
    + '    <span class="mk-sb-caption">Navigation</span>'
    + '    <button class="mk-rail-toggle" id="mkRailToggle" type="button" aria-label="Collapse sidebar" title="Collapse sidebar">'
    + '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>'
    + '    </button>'
    + '    <button class="sidebar-close" id="sidebarClose" type="button" aria-label="Close navigation">'
    + '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
    + '    </button>'
    + '  </div>'
    + '  <div class="sidebar-body" id="mkSidebarBody">'
    +      sidebarInner()
    +      sidebarFooter()
    + '  </div>'
    + '</nav>';
  var BACKDROP_HTML = '<div class="sidebar-backdrop" id="sidebarBackdrop"></div>';

  var topbarSlot = document.getElementById('topbarSlot');
  var sidebarSlot = document.getElementById('sidebarSlot');
  var backdropSlot = document.getElementById('backdropSlot');
  var shell = document.querySelector('.shell');
  if(topbarSlot) topbarSlot.outerHTML = TOPBAR_HTML;
  if(sidebarSlot) sidebarSlot.outerHTML = SIDEBAR_HTML;
  if(backdropSlot) backdropSlot.remove();

  // ---- Floating Tooltip for Collapsed PC Pill Rail ----
  var railTip = document.createElement('div');
  railTip.id = 'mkRailTooltip';
  document.body.appendChild(railTip);

  function hideRailTooltip(){
    railTip.classList.remove('is-visible');
  }

  var sidebarLinks = document.querySelectorAll('#sidebar .navlink');
  Array.prototype.forEach.call(sidebarLinks, function(link){
    link.addEventListener('mouseenter', function(){
      if (window.innerWidth < 961 || !document.documentElement.classList.contains('mk-rail-collapsed')) return;
      var label = link.getAttribute('data-label');
      if (!label) return;
      var rect = link.getBoundingClientRect();
      railTip.textContent = label;
      railTip.style.left = (rect.right + 12) + 'px';
      railTip.style.top = (rect.top + rect.height / 2) + 'px';
      railTip.classList.add('is-visible');
    });
    link.addEventListener('mouseleave', hideRailTooltip);
  });

  // ---- Desktop Smooth Pill-Rail Collapse Toggle ----
  var railToggle = document.getElementById('mkRailToggle');
  if (railToggle) {
    railToggle.addEventListener('click', function(){
      hideRailTooltip();
      var rootEl = document.documentElement;
      var collapsed = !rootEl.classList.contains('mk-rail-collapsed');
      rootEl.classList.toggle('mk-rail-collapsed', collapsed);
      railToggle.setAttribute('aria-label', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
      railToggle.title = collapsed ? 'Expand sidebar' : 'Collapse sidebar';
      try { window.localStorage.setItem('mokoko-sidebar-rail', collapsed ? '1' : '0'); } catch (e) {}
    });
  }

  // ---- Persistent Collapsible Categories ----
  var toggles = document.querySelectorAll('#sidebar .navgroup-toggle');
  Array.prototype.forEach.call(toggles, function(btn){
    btn.addEventListener('click', function(){
      var group = btn.parentElement;
      var groupName = group.getAttribute('data-group');
      var closed = group.classList.toggle('is-collapsed');
      btn.setAttribute('aria-expanded', closed ? 'false' : 'true');
      if (groupName) {
        savedGroups[groupName] = closed;
        try { window.localStorage.setItem('mokoko-sidebar-groups', JSON.stringify(savedGroups)); } catch (e) {}
      }
    });
  });

  // ---- Mobile GPU-Boosted Slide & Swipe-to-Close ----
  var sidebarEl = document.getElementById('sidebar');
  var sidebarBody = document.getElementById('mkSidebarBody');
  var slideTimer = null;

  if (sidebarBody) {
    sidebarBody.addEventListener('scroll', hideRailTooltip, { passive: true });
  }

  function boostMobileSlide(){
    if (window.innerWidth >= 961) return;
    var rootEl = document.documentElement;
    rootEl.classList.add('mk-sb-sliding');
    clearTimeout(slideTimer);
    slideTimer = setTimeout(function(){
      rootEl.classList.remove('mk-sb-sliding');
    }, 280);
  }

  var menuBtn = document.getElementById('menuBtn');
  var closeBtnEl = document.getElementById('sidebarClose');
  if (menuBtn) {
    menuBtn.addEventListener('pointerdown', boostMobileSlide, { passive: true });
    menuBtn.addEventListener('click', boostMobileSlide, { passive: true });
  }
  if (closeBtnEl) {
    closeBtnEl.addEventListener('pointerdown', boostMobileSlide, { passive: true });
    closeBtnEl.addEventListener('click', boostMobileSlide, { passive: true });
  }

  function centerActiveLink(){
    if (!sidebarBody) return;
    var active = sidebarBody.querySelector('.navlink.active, .navlink[aria-current="page"]');
    if (!active) return;
    var offset = active.offsetTop - (sidebarBody.clientHeight / 2) + (active.offsetHeight / 2);
    sidebarBody.scrollTop = Math.max(0, offset);
  }
  setTimeout(centerActiveLink, 80);

  if (sidebarEl) {
    var touchStartX = 0;
    var touchStartY = 0;
    sidebarEl.addEventListener('touchstart', function(e){
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    sidebarEl.addEventListener('touchend', function(e){
      if (window.innerWidth >= 961 || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - touchStartX;
      var dy = e.changedTouches[0].clientY - touchStartY;
      if (dx < -55 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        boostMobileSlide();
        var closeBtn = document.getElementById('sidebarClose');
        if (closeBtn) closeBtn.click();
      }
    }, { passive: true });
  }

  // ---- Dock & Sync Page Sections in Top Main Bar ----
  var topbar = document.querySelector('.topbar');
  var sectionNavSlot = document.getElementById('sectionNavSlot');
  var jumpbar = document.querySelector('main .mk-jumpbar');
  if(topbar && sectionNavSlot && jumpbar){
    var pageButtons = Array.prototype.slice.call(jumpbar.querySelectorAll('button:not(#snow-toggle)'));
    pageButtons.forEach(function(button){
      if(!jumpbar.contains(button)) return;
      var wrapper = button.closest('.relative');
      if(wrapper && jumpbar.contains(wrapper) && !wrapper.querySelector('#snow-toggle')){
        wrapper.remove();
      }else{
        button.remove();
      }
    });

    var pageSnowToggle = jumpbar.querySelector('#snow-toggle');
    if(pageSnowToggle && !document.body.classList.contains('home')){
      var snowWrapper = pageSnowToggle.parentElement;
      var topbarRight = topbar.querySelector('.topbar-right');
      var themeToggle = topbar.querySelector('#themeToggle');
      if(topbarRight) topbarRight.insertBefore(pageSnowToggle, themeToggle);
      if(snowWrapper && snowWrapper !== jumpbar && !snowWrapper.children.length){
        snowWrapper.remove();
      }
    }

    var sectionNav = jumpbar.querySelector('nav');
    if(sectionNav){
      Array.prototype.slice.call(jumpbar.children).forEach(function(child){
        if(!child.contains(sectionNav) &&
            !(document.body.classList.contains('home') && pageSnowToggle && child.contains(pageSnowToggle))){
          child.remove();
        }
      });
    }

    var scope = jumpbar.parentElement;
    var pageMain = document.querySelector('main');
    while(scope && scope !== document.body){
      Array.prototype.forEach.call(scope.classList || [], function(className){
        if(/^mk-[a-z]+$/.test(className) && className !== 'mk-jumpbar'){
          jumpbar.classList.add(className);
        }
      });
      if(scope === pageMain) break;
      scope = scope.parentElement;
    }
    sectionNavSlot.appendChild(jumpbar);
    document.body.classList.add('has-section-nav');
    document.documentElement.classList.add('has-section-nav');
  } else if (topbar && sectionNavSlot) {
    var mainEl = document.querySelector('main');
    if (mainEl) {
      var rawHeadings = Array.prototype.slice.call(mainEl.querySelectorAll('section[id] > h2, section[id] > h3, h2'));
      var headings = rawHeadings.filter(function(h){
        if (h.closest('.mk-jumpbar, aside, .pagenav, .doc-footer') || h.classList.contains('sr-only')) return false;
        var txt = (h.textContent || '').trim();
        return txt.length >= 2 && txt.length <= 42;
      });
      if (headings.length >= 2) {
        var autoJump = document.createElement('div');
        autoJump.className = 'mk-jumpbar';
        var autoNav = document.createElement('nav');
        autoNav.setAttribute('aria-label', 'Page sections');
        var pairs = [];
        headings.forEach(function(h, idx){
          var sec = h.closest('section[id]');
          var targetEl = sec || h;
          if (!targetEl.id) {
            var slug = (h.textContent || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
            targetEl.id = (slug || 'section') + '-' + idx;
          }
          var a = document.createElement('a');
          a.href = '#' + targetEl.id;
          a.textContent = (h.textContent || '').trim();
          autoNav.appendChild(a);
          pairs.push({ link: a, target: targetEl });
        });
        autoJump.appendChild(autoNav);
        sectionNavSlot.appendChild(autoJump);
        document.body.classList.add('has-section-nav');
        document.documentElement.classList.add('has-section-nav');

        var syncAutoNav = function(){
          var offset = (topbar ? topbar.getBoundingClientRect().bottom : 70) + 28;
          var activeIdx = 0;
          for (var i = 0; i < pairs.length; i++) {
            if (pairs[i].target.getBoundingClientRect().top <= offset) activeIdx = i;
          }
          if ((window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 24)) {
            activeIdx = pairs.length - 1;
          }
          pairs.forEach(function(p, idx){
            var on = idx === activeIdx;
            p.link.classList.toggle('active', on);
            if (on) p.link.setAttribute('aria-current', 'location');
            else p.link.removeAttribute('aria-current');
          });
        };
        window.addEventListener('scroll', syncAutoNav, { passive: true });
        window.addEventListener('resize', syncAutoNav, { passive: true });
        syncAutoNav();
      }
    }
  }

  if (sectionNavSlot && document.body.classList.contains('has-section-nav')) {
    var slotNav = sectionNavSlot.querySelector('nav');
    var slotLinks = slotNav ? Array.prototype.slice.call(slotNav.querySelectorAll('a')) : [];
    var centerActiveSlotPill = function(){
      if (!slotNav) return;
      var activeLink = slotNav.querySelector('a.active, a[aria-current="location"], a[aria-current="page"]');
      if (!activeLink && slotLinks.length && window.scrollY < 100) {
        slotLinks[0].classList.add('active');
        activeLink = slotLinks[0];
      }
      if (activeLink && slotNav.scrollWidth > slotNav.clientWidth) {
        var left = activeLink.offsetLeft - (slotNav.clientWidth - activeLink.offsetWidth) / 2;
        slotNav.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
      }
    };
    if (slotNav) {
      new MutationObserver(centerActiveSlotPill).observe(slotNav, {
        attributes: true,
        attributeFilter: ['class', 'aria-current'],
        subtree: true
      });
      setTimeout(centerActiveSlotPill, 150);
    }
  }

  var globalSnowToggle = document.getElementById('globalSnowToggle');
  if(globalSnowToggle){
    globalSnowToggle.hidden = !!document.getElementById('snow-toggle') &&
      !document.body.classList.contains('home');
  }

  if(shell) shell.insertAdjacentHTML('afterbegin', BACKDROP_HTML);
  else document.body.insertAdjacentHTML('beforeend', BACKDROP_HTML);

  var themeToggle = document.getElementById('themeToggle');
  if(themeToggle){
    themeToggle.addEventListener('click', function(){
      currentTheme = currentTheme === 'frost' ? 'warm' : 'frost';
      document.documentElement.dataset.theme = currentTheme;
      themeToggle.setAttribute('aria-pressed', currentTheme === 'frost' ? 'true' : 'false');
      var swatch = themeToggle.querySelector('.theme-swatch');
      if(swatch) swatch.className = 'theme-swatch theme-swatch-' + currentTheme;
      var themeColor = document.getElementById('themeColorMeta');
      if(themeColor) themeColor.content = currentTheme === 'frost' ? '#08131d' : '#140d0a';
      try{
        window.localStorage.setItem('mokoko-theme', currentTheme);
      }catch(error){
        console.warn('Theme preference could not be saved.', error);
      }
    });
  }
})();
