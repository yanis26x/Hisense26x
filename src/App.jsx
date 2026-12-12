
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./App.css";
import { alignAppRow, focusElement, getFocusTargets, getRemoteKey, findSpatialTarget } from "./spatialNavigation.js";

const initialApps = [
  { name: "Store", description: "Store", color: "#0170cc", id: null },
  { name: "addicted", description: "Media Gallery", image: "/addicted.webp", decorative: true },
  { name: "PlayStation", description: "PlayStation", color: "#000", id: "ps5" },
  { name: "YouTube", description: "YouTube", color: "#ffffff", id: "youtube" },
  { name: "Netflix", description: "Netflix", color: "#171717", id: "netflix" },
  { name: "HDMI 1", description: "HDMi1", color: "#0866bc", id: "hdmi1" },
  { name: "HDMI 2", description: "HDMi2", color: "#0866bc", id: "hdmi2" },
  { name: "Prime Video", description: "Amazon Prime Video", color: "#0866bc", id: "prime" },
  { name: "Spotify", description: "Spotify", color: "#000000", id: null },
];

const brandedApps = ["PlayStation", "YouTube", "Netflix", "HDMI 1", "HDMI 2", "Prime Video", "Spotify"];

const adjustableGlassApps = ["PlayStation", "YouTube", "Netflix", "HDMI 1", "HDMI 2", "Prime Video", "Spotify"];

const games = [];

function SettingsIcon({ name }) {
  const paths = {
    image: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="m3 16 5-5 5 5 3-3 5 5" /><circle cx="16" cy="8" r="1" /></>,
    display: <><rect x="3" y="3" width="18" height="14" rx="1" /><path d="M8 21h8m-4-4v4" /></>,
    palette: <><path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-4 2 2 0 0 1 1-3h3a3 3 0 0 0 3-3 9 9 0 0 0-9-8Z" /><circle cx="7" cy="10" r=".6" /><circle cx="10" cy="6" r=".6" /><circle cx="15" cy="6" r=".6" /><circle cx="18" cy="10" r=".6" /></>,
    layers: <><path d="m3 7 9-4 9 4-9 4Zm0 5 9 4 9-4M3 17l9 4 9-4" /></>,
    sliders: <><path d="M3 6h18M3 12h18M3 18h18" /><circle cx="8" cy="6" r="2" /><circle cx="16" cy="12" r="2" /><circle cx="10" cy="18" r="2" /></>,
    eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
    home: <><path d="m3 10 9-7 9 7M5 9v12h5v-7h4v7h5V9" /></>,
  };
  return <svg className="settings-icon" viewBox="0 0 24 24" aria-hidden="true">{paths[name] || paths.image}</svg>;
}

function AppLogo({ name }) {
  if (name === "PlayStation") return <img className="app-logo-image" src="/logo/FFlogo.png" alt="" />;
  if (name === "Blood") return <img className="app-logo-image" src="/logo/bloodPlusWhite.png" alt="" />;
  if (name === "Prime Video") return <img className="app-logo-image" src="/logo/amazon.png" alt="" />;
  if (name === "YouTube") {
    return (
      <>
        <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute", pointerEvents: "none" }}>
          <defs>
            <filter id="youtube-wordmark-thin" x="0" y="0" width="100%" height="100%">
              <feMorphology in="SourceGraphic" operator="erode" radius="0.45" />
            </filter>
          </defs>
        </svg>
        <span className="youtube-wordmark" role="img" aria-label="YouTube" /><img className="app-logo-image youtube-original-wordmark" src="/logo/YTBlogo.svg" alt="" />
      </>
    );
  }

  if (name === "Netflix") {
    return <img className="app-logo-image netflix-title-logo" src="/logo/Netflix.png" alt="" />;
  }

  if (name === "Spotify") {
    return <img className="app-logo-image spotify-white-logo" src="/logo/spotify.svg" alt="" />;
  }

  if (name.startsWith("HDMI")) {
    return <img className="app-logo-image hdmi-logo hdmi-one-logo" src="/logo/HDMI.svg" alt="" />;
  }

  return null;
}

function BrandedAppArtwork({ name }) {
  const isInput = name.startsWith("HDMI");
  return (
    <span className={`branded-artwork ${name === "PlayStation" ? "playstation-artwork" : ""}`} aria-hidden="true">
      <span className="branded-category-icon">
        {name === "PlayStation" ? (
          <img className="service-category-logo" src="/mini-logo/playstation3.png" alt="" />
        ) : name === "Netflix" ? (
          <img className="service-category-logo" src="/logo/Netflix.png" alt="" />
        ) : name === "Prime Video" ? (
          <img className="service-category-logo" src="/logo/prime.svg" alt="" />
        ) : name === "Blood" ? (
          <img className="service-category-logo pentagram-category-logo" src="/icon/pentagram.png" alt="" />
        ) : name === "Spotify" ? (
          <img className="service-category-logo" src="/logo/spotify.png" alt="" />
        ) : name === "YouTube" ? (
          <img className="service-category-logo" src="/logo/ytb.svg" alt="" />
        ) : (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          {isInput ? (
            <>
              <path d="M6 20h52a2 2 0 0 1 2 2v13a2 2 0 0 1-1.4 1.9L53 39l-6 5H17l-6-5-5.6-2.1A2 2 0 0 1 4 35V22a2 2 0 0 1 2-2z" />
              <path d="M15 31h34" />
              <text x="58" y="55" textAnchor="end" fill="currentColor" stroke="none" fontFamily="Arial, sans-serif" fontSize="12">{name === "HDMI 1" ? "1" : "2"}</text>
            </>
          ) : name === "Netflix" ? (
            <path d="M16 7h10v49l-10 2zM38 7h10v51l-10-2zM16 7h10l22 51-11-2z" fill="currentColor" stroke="none" />
          ) : name === "Prime Video" ? (
            <>
              <rect x="7" y="8" width="50" height="31" rx="2" />
              <path d="m28 17 11 6-11 6z" fill="currentColor" stroke="none" />
              <path d="M6 58V48a4 4 0 0 1 8 0v10m7 0V48a4 4 0 0 1 8 0v10m7 0V48a4 4 0 0 1 8 0v10m7 0V48a4 4 0 0 1 8 0v10" />
            </>
          ) : name === "YouTube" ? (
            <>
              <rect x="7" y="12" width="50" height="34" rx="4" />
              <path d="M25 54h14M32 46v8" />
            </>
          ) : (
            <>
              <path d="m9 21 7-8h13l7 8h15a5 5 0 0 1 5 5v22a5 5 0 0 1-5 5H13a5 5 0 0 1-5-5V26a5 5 0 0 1 5-5z" />
              <circle cx="32" cy="36" r="10" />
              <path d="M45 27h3" />
            </>
          )}
        </svg>
        )}
      </span>
      <span className="branded-divider"><span>{name === "PlayStation" ? "PLAY" : isInput ? "EXTERNAL INPUT" : name === "Spotify" ? "MUSIC" : "ENTERTAINMENT"}</span></span>
      <span className={`branded-service ${isInput ? "branded-input" : ""}`}>
        <AppLogo name={name} />
      </span>
    </span>
  );
}

const personalPhotos = ["/logo/BLOOD-plus.PNG"];

const wallpapers = ["/wallpaper/PS5background.JPG", "/wallpaper/black.svg", "/wallpaper/frutigeraero8.jpg", "/wallpaper/PS3.jpeg", "/wallpaper/frutigeraero3.jpg"];

function getVidaaAPIResult() {
  const result = {
    omi_platform: typeof window.omi_platform,
    opera_omi: typeof window.opera_omi,
    Hisense_GetCountryCode: typeof window.Hisense_GetCountryCode,
  };

  return JSON.stringify(result, null, 2);
}

function DashboardMessage({ text }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const fit = () => {
      let low = 4, high = 36;
      for (let i = 0; i < 10; i++) {
        const size = (low + high) / 2;
        element.style.fontSize = `${size}px`;
        if (element.scrollHeight <= element.clientHeight && element.scrollWidth <= element.clientWidth) low = size;
        else high = size;
      }
      element.style.fontSize = `${low}px`;
    };
    fit();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(fit) : null;
    observer?.observe(element);
    window.addEventListener("resize", fit);
    return () => { observer?.disconnect(); window.removeEventListener("resize", fit); };
  }, [text]);
  return <p ref={ref} className="dashboard-message">{text}</p>;
}

function MusicPlayer({ active, visible }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [pausedByUser, setPausedByUser] = useState(false);
  useEffect(() => {
    if (!active || pausedByUser) return;
    const tryPlay = () => audioRef.current?.play().catch(() => {});
    tryPlay();
    window.addEventListener("pointerdown", tryPlay);
    window.addEventListener("keydown", tryPlay);
    return () => { window.removeEventListener("pointerdown", tryPlay); window.removeEventListener("keydown", tryPlay); };
  }, [active, pausedByUser]);
  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) { setPausedByUser(true); audio.pause(); }
    else { setPausedByUser(false); audio.play().catch(() => {}); }
  };
  return <div className="music-player" hidden={!visible}><audio ref={audioRef} src="/SFX/tomadoi.mp3" loop preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} /><span className="music-player-icon" aria-hidden="true">♫</span><span className="music-player-title">Tomadoi</span><button type="button" onClick={toggle} aria-label={playing ? "Pause music" : "Play music"}>{playing ? "❚❚" : "▶"}</button></div>;
}

function DashboardQr() {
  return <div className="personal-info-qr"><img src="/icon/QR.png" alt="QR code pour modifier le dashboard" /></div>;
}

export default function App() {
  const [screenInfo, setScreenInfo] = useState({ message: "", photo: "" });
  useEffect(() => {
    let active = true;
    const refresh = async () => {
      try {
        const response = await fetch("/api/screen-info", { cache: "no-store" });
        if (response.ok) { const info = await response.json(); if (active) setScreenInfo(info); }
      } catch { /* Keep the last received information while the server is unavailable. */ }
    };
    refresh();
    const timer = setInterval(refresh, 3000);
    return () => { active = false; clearInterval(timer); };
  }, []);
  const [introActive, setIntroActive] = useState(true);
  const [introStage, setIntroStage] = useState("ja");
  const [standby, setStandby] = useState(false);
  const standbyRef = useRef(false);
  useEffect(() => {
    if (introActive) return;
    let timer;
    let suppressClick = false;
    const schedule = () => {
      clearTimeout(timer);
      timer = setTimeout(() => { standbyRef.current = true; setStandby(true); }, 20000);
    };
    const activity = event => {
      if (standbyRef.current) {
        standbyRef.current = false;
        setStandby(false);
        if (event.type === "pointerdown" || event.type === "touchstart") suppressClick = true;
        event.preventDefault();
        event.stopImmediatePropagation();
      }
      schedule();
    };
    const preventWakeClick = event => {
      if (!suppressClick) return;
      suppressClick = false;
      event.preventDefault();
      event.stopImmediatePropagation();
    };
    const events = ["keydown", "pointerdown", "pointermove", "touchstart", "wheel"];
    events.forEach(type => window.addEventListener(type, activity, { capture: true, passive: false }));
    window.addEventListener("click", preventWakeClick, true);
    schedule();
    return () => {
      clearTimeout(timer);
      events.forEach(type => window.removeEventListener(type, activity, true));
      window.removeEventListener("click", preventWakeClick, true);
    };
  }, [introActive]);
  const introAudioRef = useRef(null);
  const introSkipRef = useRef(null);

  useEffect(() => {
    if (!introActive) return;
    const audio = introAudioRef.current;
    const playAudio = () => {
      if (audio && audio.paused && !audio.ended) {
        // Some TV browsers require a remote/pointer gesture before playing sound.
        audio.play().catch(() => {});
      }
    };
    playAudio();
    window.addEventListener("keydown", playAudio, true);
    window.addEventListener("pointerdown", playAudio, true);
    return () => {
      window.removeEventListener("keydown", playAudio, true);
      window.removeEventListener("pointerdown", playAudio, true);
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    };
  }, [introActive]);

  useEffect(() => {
    if (!introActive) return;
    const englishTimer = setTimeout(() => setIntroStage("en"), 5000);
    return () => {
      clearTimeout(englishTimer);
    };
  }, [introActive]);

  useEffect(() => {
    if (introActive) introSkipRef.current?.focus({ preventScroll: true });
  }, [introActive]);

  const [apiResult, setApiResult] = useState("");
  const apiTimerRef = useRef(null);

  function testVidaaAPI() {
    clearTimeout(apiTimerRef.current);
    setApiResult(getVidaaAPIResult());
  }

  useEffect(() => {
    try {
      const fn = window.omi_platform?.sendPlatformMessage;

      // One-time diagnostic of the TV bridge after mounting.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setApiResult(
        fn ? Function.prototype.toString.call(fn) : "API indisponible"
      );
    } catch (error) {
      setApiResult(String(error));
    }
    apiTimerRef.current = setTimeout(() => setApiResult(""), 5000);
    return () => clearTimeout(apiTimerRef.current);
  }, []);

  const [page, setPage] = useState("home");
  const [settingsTab, setSettingsTab] = useState("background");
  const [selectionEffect, setSelectionEffect] = useState(() => {
    try {
      const saved = localStorage.getItem("vidaa-selection-effect");
      return ["none", "outline", "glow", "neon", "neon-pink"].includes(saved) ? saved : "outline";
    } catch { return "outline"; }
  });
  useEffect(() => {
    try { localStorage.setItem("vidaa-selection-effect", selectionEffect); } catch { /* Storage may be unavailable on TV. */ }
  }, [selectionEffect]);
  const [cardLayout, setCardLayout] = useState(() => {
    try { return localStorage.getItem("vidaa-card-layout") === "mini" ? "mini" : "dual"; } catch { return "dual"; }
  });
  const [logoColor, setLogoColor] = useState(() => {
    try { return localStorage.getItem("vidaa-logo-color") === "original" ? "original" : "white"; } catch { return "white"; }
  });
  const [miniLogoColor, setMiniLogoColor] = useState(() => {
    try { return localStorage.getItem("vidaa-mini-logo-color") === "white" ? "white" : "original"; } catch { return "original"; }
  });
  useEffect(() => {
    try {
      localStorage.setItem("vidaa-card-layout", cardLayout);
      localStorage.setItem("vidaa-logo-color", logoColor);
      localStorage.setItem("vidaa-mini-logo-color", miniLogoColor);
    } catch { /* Storage may be unavailable on TV. */ }
  }, [cardLayout, logoColor, miniLogoColor]);
  const [transparentCards, setTransparentCards] = useState(() => {
    try { return localStorage.getItem("vidaa-transparent-cards") === "true"; } catch { return false; }
  });
  useEffect(() => {
    try { localStorage.setItem("vidaa-transparent-cards", String(transparentCards)); } catch { /* Storage may be unavailable on TV. */ }
  }, [transparentCards]);
  const [sharedGlass, setSharedGlass] = useState(() => {
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem("vidaa-shared-glass")) || JSON.parse(localStorage.getItem("vidaa-app-glass"))?.YouTube || {};
    } catch { /* Use defaults. */ }
    return {
      transparency: Number.isFinite(saved.transparency) ? Math.max(0, Math.min(100, saved.transparency)) : 50,
      blur: Number.isFinite(saved.blur) ? Math.max(0, Math.min(40, saved.blur)) : 24,
    };
  });
  useEffect(() => {
    try { localStorage.setItem("vidaa-shared-glass", JSON.stringify(sharedGlass)); } catch { /* Storage may be unavailable on TV. */ }
  }, [sharedGlass]);

  function glassStyle(name) {
    return adjustableGlassApps.includes(name) ? { "--card-glass-opacity": 1 - sharedGlass.transparency / 100, "--card-glass-blur": `${sharedGlass.blur}px` } : undefined;
  }

  function updateGlassSetting(key, value) {
    setSharedGlass(previous => ({ ...previous, [key]: value }));
    setTransparentCards(true);
  }

  function handleGlassSliderKey(event, key) {
    const remoteKey = getRemoteKey(event);
    if (remoteKey !== "ArrowLeft" && remoteKey !== "ArrowRight") return;
    event.preventDefault();
    event.stopPropagation();
    const step = key === "transparency" ? 5 : 1;
    const max = key === "transparency" ? 100 : 40;
    const next = sharedGlass[key] + (remoteKey === "ArrowRight" ? step : -step);
    updateGlassSetting(key, Math.max(0, Math.min(max, next)));
  }

  const [cardRadius, setCardRadius] = useState(() => {
    try {
      const saved = Number(localStorage.getItem("vidaa-card-radius"));
      return [0, 12].includes(saved) ? saved : 0;
    } catch { return 0; }
  });

  useEffect(() => {
    try { localStorage.setItem("vidaa-card-radius", String(cardRadius)); } catch { /* Storage may be unavailable on TV. */ }
  }, [cardRadius]);

  const apps = initialApps;
  const [folderExpanded, setFolderExpanded] = useState(false);
  const photoButtonsRef = useRef([]);
  const gameButtonsRef = useRef([]);
  const [selectedGame, setSelectedGame] = useState(0);
  const photoCloseRef = useRef(null);

  const [galleryOpen, setGalleryOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [selected, setSelected] = useState(() => initialApps.findIndex(app => app.name === "addicted"));
  const [wallpaperIndex, setWallpaperIndex] = useState(() => {
    try {
      const saved = wallpapers.indexOf(localStorage.getItem("vidaa-wallpaper"));
      return saved < 0 ? 0 : saved;
    } catch { return 0; }
  });
  useEffect(() => {
    try { localStorage.setItem("vidaa-wallpaper", wallpapers[wallpaperIndex]); } catch { /* Storage may be unavailable on TV. */ }
  }, [wallpaperIndex]);
  const [clock, setClock] = useState("");
  const buttonsRef = useRef([]);
  const lastNavigationRef = useRef(0);
  const launcherRef = useRef(null);
  const remoteModeRef = useRef(true);
  const lastFocusRef = useRef(null);
  const rowRef = useRef(null);

  useEffect(() => {
    if (!galleryOpen) return;
    const opener = lastFocusRef.current;
    photoCloseRef.current?.focus({ preventScroll: true });
    function handlePhotoKey(event) {
      const key = getRemoteKey(event);
      if (key === "Back" || key === "ArrowLeft" || key === "ArrowRight" || event.key === "Tab") {
        event.preventDefault();
        event.stopImmediatePropagation();
        remoteModeRef.current = true;
        if (key === "Back") setGalleryOpen(false);
        else if (key === "ArrowLeft" || key === "ArrowRight") {
          const direction = key === "ArrowRight" ? 1 : -1;
          setPhotoIndex(index => (index + direction + personalPhotos.length) % personalPhotos.length);
        } else photoCloseRef.current?.focus({ preventScroll: true });
      } else if (key === "Enter") {
        event.preventDefault();
        event.stopImmediatePropagation();
        if (!event.repeat) setGalleryOpen(false);
      }
    }
    window.addEventListener("keydown", handlePhotoKey, true);
    return () => {
      window.removeEventListener("keydown", handlePhotoKey, true);
      opener?.focus({ preventScroll: true });
    };
  }, [galleryOpen]);

  useEffect(() => {
    function updateClock() {
      setClock(
        new Date().toLocaleTimeString("fr-CA", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    }

    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const root = launcherRef.current;
    function handleKey(event) {
      const key = getRemoteKey(event);
      if (introActive && key) {
        event.preventDefault();
        if (key === "ArrowDown") introSkipRef.current?.focus({ preventScroll: true });
        if (key === "Enter" && !event.repeat && document.activeElement === introSkipRef.current) introSkipRef.current.click();
        return;
      }
      if (!key || event.altKey || event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      remoteModeRef.current = true;
      root.dataset.remote = "true";
      // Gallery input is handled by its capture listener.
      if (introActive || galleryOpen) return;
      const targets = getFocusTargets(root);
      const current = targets.includes(document.activeElement) ? document.activeElement : null;
      if (key === "Back") {
        if (event.repeat) return;
        if (folderExpanded) {
          setFolderExpanded(false);
          focusElement(buttonsRef.current[selected]);
        } else if (page === "settings") setPage("home");
        else focusElement(buttonsRef.current[selected]);
        return;
      }
      if (key === "Enter") {
        if (event.repeat) return;
        if (!current) {
          focusElement(buttonsRef.current[selected] || targets[0]);
        } else {
          current.click();
        }
        return;
      }
      // Rate-limit held arrows, while keeping individual presses responsive.
      const now = performance.now();
      if (event.repeat && now - lastNavigationRef.current < 140) return;
      lastNavigationRef.current = now;
      if (!current) {
        focusElement(page === "home" ? buttonsRef.current[selected] : targets[0]);
        return;
      }
      if (page === "home" && key === "ArrowUp" && current.closest(".app-row")) {
        setFolderExpanded(false);
        focusElement(root.querySelector('.main-sections button[aria-label="Settings"]'));
        return;
      }
      if (page === "home" && key === "ArrowDown" && current.closest(".main-sections")) {
        focusElement(buttonsRef.current[selected]);
        return;
      }
      const photoPosition = photoButtonsRef.current.indexOf(current);
      if (key === "ArrowUp" && current.closest(".folder-app-row") && photoPosition < 4) {
        focusElement(buttonsRef.current[selected]);
        return;
      }
      const next = findSpatialTarget(current, targets, key);
      if (next) focusElement(next);
    }
    function pointerMode(event) {
      remoteModeRef.current = false;
      delete root.dataset.remote;
      if (folderExpanded && event.clientY < Math.max(80, window.innerHeight * .12)) setFolderExpanded(false);
    }
    function rememberFocus(event) {
      lastFocusRef.current = event.target;
      root.dataset.headerFocus = String(Boolean(event.target.closest(".main-sections")));
      if (!event.target.closest(".folder-app-row")) setFolderExpanded(false);
    }
    window.addEventListener("keydown", handleKey);
    root.addEventListener("pointermove", pointerMode);
    root.addEventListener("pointerdown", pointerMode);
    root.addEventListener("focusin", rememberFocus);
    return () => {
      window.removeEventListener("keydown", handleKey);
      root.removeEventListener("pointermove", pointerMode);
      root.removeEventListener("pointerdown", pointerMode);
      root.removeEventListener("focusin", rememberFocus);
    };
  }, [selected, page, galleryOpen, introActive, folderExpanded]);

  useEffect(() => {
    // Restore focus after a page change, closing the gallery, or removal of a transient button.
    const root = launcherRef.current;
    const frame = requestAnimationFrame(() => {
      if (introActive || galleryOpen) return;
      const targets = getFocusTargets(root);
      if (targets.includes(document.activeElement)) return;
      const remembered = targets.includes(lastFocusRef.current) ? lastFocusRef.current : null;
      const fallback = page === "settings"
        ? root.querySelector('.neon-sidebar button[aria-current="page"]')
        : buttonsRef.current[selected];
      if (remoteModeRef.current) {
        root.dataset.remote = "true";
        focusElement(remembered || fallback || targets[0]);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [page, settingsTab, galleryOpen, selected, introActive]);

  useLayoutEffect(() => {
    const row = rowRef.current;
    const tile = buttonsRef.current[selected];
    if (page !== "home" || !row || !tile || galleryOpen) return;
    const align = () => alignAppRow(row, tile);
    align();
    window.addEventListener("resize", align);
    return () => window.removeEventListener("resize", align);
  }, [selected, page, galleryOpen, apps]);

  async function launch(app) {
    if (app.gameGroup) {
      setFolderExpanded(true);
      focusElement(gameButtonsRef.current[selectedGame]);
      return;
    }

    if (app.decorative) return;

    if (!app.id) {
      alert("Cette application sera ajoutée prochainement.");
      return;
    }

    try {
      const response = await fetch(`/api/launch/${app.id}`, {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Commande VIDAA échouée");
      }
    } catch (error) {
      console.error(error);
      alert("Impossible de lancer l'application sur la TV.");
    }
  }

  return (
    <>
    <main inert={introActive || galleryOpen ? true : undefined} aria-hidden={introActive || galleryOpen ? true : undefined} ref={launcherRef} data-card-layout={cardLayout} data-logo-color={logoColor} data-mini-logo-color={miniLogoColor} data-settings-wallpaper={wallpapers[wallpaperIndex]} className={`launcher ${page === "settings" ? "settings-mode" : ""} ${standby ? "standby-mode" : ""} ${wallpapers[wallpaperIndex] === "/wallpaper/PS5background.JPG" ? "ps5-soft-background" : ""} selection-${selectionEffect} ${galleryOpen ? "gallery-open" : ""} ${folderExpanded && (apps[selected].name === "addicted" || apps[selected].gameGroup) && page === "home" ? "folder-expanded" : ""}`} style={{ "--wallpaper": `url("${wallpapers[wallpaperIndex]}")`, "--card-radius": `${cardRadius}px` }}>
      <div className="background-shade" />



      <header className="topbar">
        <div className="app-description brand">
          {page === "settings"
            ? <span id="settings-title"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 3-.6 2.2-1.3.8-2.2-.6-2.5 4.2 1.6 1.6v1.6l-1.6 1.6L5.4 19l2.2-.6 1.3.8.6 2.2h5l.6-2.2 1.3-.8 2.2.6 2.5-4.2-1.6-1.6v-1.6l1.6-1.6-2.5-4.2-2.2.6-1.3-.8L14.5 3z" /><circle cx="12" cy="12" r="3.5" /></svg>Settings</span>
            : <img className="brand-blood" src={["/wallpaper/frutigeraero3.jpg", "/wallpaper/frutigeraero8.jpg"].includes(wallpapers[wallpaperIndex]) ? "/logo/BLOOD-plus.PNG" : "/logo/bloodPlusWhite.png"} alt="Blood Plus" />}
        </div>
        <div className="topbar-right">
          <nav className="main-sections" aria-label="Outils du launcher">
            <button type="button" onClick={testVidaaAPI} aria-label="Test VIDAA API" title="Test VIDAA API">
              <img className="test-api-symbol" src="/icon/cd.png" alt="" />
            </button>
            <button type="button" onClick={() => setPage(page === "settings" ? "home" : "settings")} aria-label={page === "settings" ? "Home" : "Settings"} title={page === "settings" ? "Home" : "Settings"}>
              {page === "settings" ? (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7M5 9v12h5v-7h4v7h5V9" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 3-.6 2.2-1.3.8-2.2-.6-2.5 4.2 1.6 1.6v1.6l-1.6 1.6L5.4 19l2.2-.6 1.3.8.6 2.2h5l.6-2.2 1.3-.8 2.2.6 2.5-4.2-1.6-1.6v-1.6l1.6-1.6-2.5-4.2-2.2.6-1.3-.8L14.5 3z" /><circle cx="12" cy="12" r="3.5" /></svg>
              )}
            </button>
            <button type="button" onClick={() => setWallpaperIndex(value => (value + 1) % wallpapers.length)} aria-label="Change theme" title="Change theme">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.4-3.4 1.5 1.5 0 0 1 1.1-2.6H18a3 3 0 0 0 3-3 9 9 0 0 0-9-9z" /><circle cx="7.5" cy="10" r="1" fill="currentColor" /><circle cx="11" cy="6.8" r="1" fill="currentColor" /><circle cx="15.5" cy="7.5" r="1" fill="currentColor" /><circle cx="17.5" cy="11" r="1" fill="currentColor" /></svg>
            </button>
          </nav>
          <span className="topbar-clock">{clock}</span>
        </div>
      </header>

      <section className="apps" aria-label="Applications et entrées HDMI" hidden={page !== "home"}>
        <div ref={rowRef} className="app-row">
          {apps.map((app, index) => (
            <button
              key={app.name}
              style={glassStyle(app.name)}
              ref={el => { buttonsRef.current[index] = el; }}
              className={`app ${app.name === "Spotify" ? "spotify-card" : ""} ${app.name === "PlayStation" ? "playstation-card" : ""} ${app.name === "Help" ? "help-card" : ""} ${brandedApps.includes(app.name) ? "branded-card" : ""} ${selected === index ? "selected" : ""} ${["addicted", "Help"].includes(app.name) ? "original-card" : transparentCards ? "glass-card" : ""}`}
              onMouseMove={() => {
                if (selected !== index) {
                  setSelected(index);
                  buttonsRef.current[index]?.focus({ preventScroll: true });
                }
              }}
              onFocus={() => setSelected(index)}
              onClick={() => launch(app)}
              aria-label={app.name}
              aria-expanded={app.gameGroup ? folderExpanded : undefined}
              aria-controls={selected === index && app.gameGroup ? "game-library" : undefined}
            >
              <span
                className="app-tile"
              >
                <span className="app-artwork" style={{ background: app.color || "#111" }}>
                {app.name === "Store" ? (
                  <span className="store-artwork">
                    <img className="store-icon" src="/mini-logo/PSstore.png" alt="" />
                    <span className="store-label">Store</span>
                  </span>
                ) : app.gameGroup ? (
                  <span className="game-group-grid" aria-hidden="true">
                    {games.map(game => <img key={game.name} src={game.image} alt="" />)}
                    <span className="game-group-folder"><svg viewBox="0 0 48 48"><path d="M5 13a3 3 0 0 1 3-3h12l5 5h15a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" /><path d="M5 21h38" /></svg></span>
                  </span>
                ) : brandedApps.includes(app.name) ? (
                  <BrandedAppArtwork name={app.name} />
                ) : app.image ? (
                  <img className="app-image" src={app.image} alt="" />
                ) : (
                  <span className={`app-logo ${["PlayStation", "Spotify", "YouTube", "Netflix", "Prime Video"].includes(app.name) || app.name.startsWith("HDMI") ? "large-logo" : ""}`}>
                    <AppLogo name={app.name} />
                  </span>
                )}
                {app.name === "Help" && <img className="help-blood-frame" src="/wallpaper/bloodFrame.png" alt="" />}
                </span>
                {selected === index && !app.gameGroup && <span className="app-start">{app.name === "Help" ? "@yanis26x" : "Start"}<img className="app-start-disc" src={app.name === "Help" ? "/mini-logo/playstation3.png" : "/icon/cd.png"} alt="" /></span>}
                {selected === index && app.gameGroup && <span className="app-start game-group-open" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5 9 7 7 7-7" /></svg></span>}
              </span>

            </button>
          ))}
        </div>
        <div className="selected-app-title" aria-live="polite">
            <div className="app-heading">
              <h1>{apps[selected].name === "Help" ? <img className="app-heading-logo blood-title-logo" src="/logo/BLOOD-plus.PNG" alt="BLOOD-plus" /> : apps[selected].name}</h1>
            </div>
        </div>
        <div className={`selected-app-details ${apps[selected].name === "addicted" ? "photo-gallery-details" : ""}`}>
          {apps[selected].gameGroup ? (
            <div id="game-library" className="folder-app-row game-library-row" role="group" aria-label="Games">
              {games.map((game, index) => (
                <figure className="game-library-item" key={game.name}>
                  <button
                    type="button"
                    className={`app game-library-card ${selectedGame === index ? "selected" : ""}`}
                    ref={element => { gameButtonsRef.current[index] = element; }}
                    aria-label={`${game.name}, locked`}
                    aria-disabled="true"
                    data-focusable-disabled="true"
                    onFocus={() => { setFolderExpanded(true); setSelectedGame(index); }}
                    onMouseMove={event => {
                      if (document.activeElement !== event.currentTarget) event.currentTarget.focus({ preventScroll: true });
                    }}
                    onClick={event => event.preventDefault()}
                  >
                    <span className="app-tile">
                      <span className="app-artwork"><img className="app-image" src={game.image} alt="" /></span>
                      {folderExpanded && <span className="app-start game-title-bar"><span className="game-title-text">{game.name}</span>
                        <svg className="app-start-disc game-lock" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /><circle cx="12" cy="15" r="1" /></svg>
                      </span>}
                    </span>
                  </button>
                </figure>
              ))}
            </div>
          ) : apps[selected].name === "addicted" ? (
            null
          ) : null}
        </div>
      </section>

      {page === "settings" && (
        <section className="neon-settings" aria-labelledby="settings-title">
          <nav className="neon-sidebar" aria-label="Settings sections">
            {[["background", "Background", "image"]].map(([tab, label, icon]) => (
              <button key={tab} type="button" aria-current={settingsTab === tab ? "page" : undefined} onClick={() => setSettingsTab(tab)}><SettingsIcon name={icon} /><span>{label}</span></button>
            ))}
            <button type="button" className="neon-home" onClick={() => setPage("home")}><SettingsIcon name="home" /><span>Home</span></button>
          </nav>
          <div className={`neon-workspace tab-${settingsTab}`}>
            <header className="neon-heading">
              <SettingsIcon name={settingsTab === "display" ? "display" : "image"} />
              <div><h1>{settingsTab === "appearance" ? "Appearance" : settingsTab === "display" ? "Display" : "Background"}</h1><p>{settingsTab === "appearance" ? "Customize the look and feel of your launcher." : settingsTab === "display" ? "Make your home screen your own." : "Choose the backdrop for your launcher."}</p></div>
            </header>
            {settingsTab === "appearance" && <div className="neon-appearance-grid">
              <section className="neon-panel theme-panel" aria-label="Selection style">
                <h2><SettingsIcon name="palette" />Theme Color</h2>
                <div className="neon-color-options">
                  {[["none", "None"], ["outline", "Outline"], ["glow", "Blue glow"], ["neon", "Neon blue"], ["neon-pink", "Neon pink"]].map(([effect, label]) => (
                    <button key={effect} type="button" className={`neon-swatch swatch-${effect}`} aria-label={label} aria-pressed={selectionEffect === effect} onClick={() => setSelectionEffect(effect)}>{effect === "none" ? "None" : selectionEffect === effect ? <span aria-hidden="true">✓</span> : null}</button>
                  ))}
                </div>
              </section>
              <section className="neon-panel style-panel">
                <div className="neon-panel-heading"><h2><SettingsIcon name="layers" />Card Style</h2><div className="neon-corners" role="group" aria-label="Card corners">{[[0, "Square"], [12, "Rounded"]].map(([radius, label]) => <button key={radius} type="button" aria-label={label} aria-pressed={cardRadius === radius} onClick={() => setCardRadius(radius)}><span style={{ borderRadius: radius ? 5 : 0 }} /></button>)}</div></div>
                <div className="card-logo-controls">
                  <div role="group" aria-label="Logo layout"><span>Layout</span>{[["dual", "2 logos"], ["mini", "Mini logo"]].map(([value, label]) => <button key={value} type="button" aria-pressed={cardLayout === value} onClick={() => setCardLayout(value)}>{label}</button>)}</div>
                  <div role="group" aria-label="Logo color"><span>Logo</span>{[["white", "White"], ["original", "Original"]].map(([value, label]) => <button key={value} type="button" aria-pressed={logoColor === value} onClick={() => setLogoColor(value)}>{label}</button>)}</div>
                  <div role="group" aria-label="Mini logo color"><span>Mini logo</span>{[["white", "White"], ["original", "Original"]].map(([value, label]) => <button key={value} type="button" aria-pressed={miniLogoColor === value} onClick={() => setMiniLogoColor(value)}>{label}</button>)}</div>
                </div>
                <div className="neon-style-options">
                  <button type="button" aria-pressed={!transparentCards} onClick={() => setTransparentCards(false)}><span className="neon-style-sample style-default">{!transparentCards && <span className="neon-check" aria-hidden="true">✓</span>}</span><span>Default</span></button>
                </div>
              </section>
              <aside className="neon-panel neon-preview" aria-label="YouTube card preview">
                <div className="neon-preview-stage" style={glassStyle("YouTube")}>
                  <div className={`app selected branded-card ${transparentCards ? "glass-card" : ""}`}><div className="app-tile"><span className="app-artwork"><BrandedAppArtwork name="YouTube" /></span><span className="app-start">Start<img className="app-start-disc" src="/icon/cd.png" alt="" /></span></div></div>
                </div>
              </aside>
              <section className="neon-panel neon-background">
                <h2><SettingsIcon name="image" />Background</h2>
                <div className="neon-wallpapers">{wallpapers.map((wallpaper, index) => <button key={wallpaper} type="button" aria-label={wallpaper.endsWith("black.svg") ? "Black theme" : `Wallpaper ${index + 1}`} aria-pressed={wallpaperIndex === index} onClick={() => setWallpaperIndex(index)} style={{ backgroundImage: `url("${wallpaper}")` }}>{wallpaperIndex === index && <span className="neon-check" aria-hidden="true">✓</span>}</button>)}</div>
              </section>
              <section className="neon-panel neon-adjustments">
                <h2><SettingsIcon name="sliders" />Adjustments</h2>
                <div className="neon-slider-row"><label htmlFor="app-transparency">Transparency</label><input id="app-transparency" type="range" min="0" max="100" step="5" value={sharedGlass.transparency} style={{ "--range-fill": `${sharedGlass.transparency}%` }} onChange={event => updateGlassSetting("transparency", Number(event.target.value))} onKeyDown={event => handleGlassSliderKey(event, "transparency")} /><output htmlFor="app-transparency">{sharedGlass.transparency}%</output></div>
                <div className="neon-slider-row"><label htmlFor="app-blur">Blur</label><input id="app-blur" type="range" min="0" max="40" value={sharedGlass.blur} style={{ "--range-fill": `${sharedGlass.blur / 40 * 100}%` }} onChange={event => updateGlassSetting("blur", Number(event.target.value))} onKeyDown={event => handleGlassSliderKey(event, "blur")} /><output htmlFor="app-blur">{sharedGlass.blur} px</output></div>
              </section>
            </div>}
            {settingsTab === "display" && <div className="neon-display-grid">
              <section className="neon-panel neon-screen-panel"><h2><SettingsIcon name="eye" />Screen Preview</h2><div className="screen-preview" role="img" aria-label="Screen preview" style={{ backgroundImage: `url("${wallpapers[wallpaperIndex]}")` }}><div className="screen-preview-apps" aria-hidden="true"><span /><span /><span /><span /></div></div></section>
              <section className="neon-panel neon-display-options"><h2><SettingsIcon name="display" />Screen identity</h2><button type="button" className="neon-change-wallpaper" onClick={() => setWallpaperIndex(value => (value + 1) % wallpapers.length)}><SettingsIcon name="image" /><span>Wallpaper</span><span>{wallpaperIndex + 1} / {wallpapers.length} →</span></button></section>
            </div>}
            {settingsTab === "background" && <section className="neon-panel neon-wallpaper-gallery" aria-label="Wallpapers">{wallpapers.map((wallpaper, index) => <button key={wallpaper} type="button" aria-label={wallpaper.endsWith("black.svg") ? "Black theme" : `Wallpaper ${index + 1}`} aria-pressed={wallpaperIndex === index} onClick={() => setWallpaperIndex(index)} style={{ backgroundImage: `url("${wallpaper}")` }}>{wallpaperIndex === index && <span className="neon-check" aria-hidden="true">✓</span>}</button>)}</section>}
          </div>
        </section>
      )}


      <MusicPlayer active={!introActive} visible={page === "home" && !galleryOpen && !folderExpanded} />

      {(standby || (page === "home" && !galleryOpen && !folderExpanded)) && (
        <aside className="personal-info" aria-label="Informations personnelles">
          {screenInfo.mode === "photos" && !standby ? (
            <div className="personal-info-gallery" aria-label="Photos personnelles">
              {Array.from({ length: 3 }, (_, index) => <img key={index} src={screenInfo.photos?.[index] || "/games/confetti.jpg"} alt={`Photo ${index + 1}`} />)}
            </div>
          ) : (<>
          <div className="personal-info-photo"><img src={(standby && screenInfo.mode === "photos" ? screenInfo.photos?.[0] : screenInfo.photo) || "/games/confetti.jpg"} alt="Photo personnelle" /></div>
          <div className="personal-info-content">
            <strong className={standby ? "standby-title" : undefined}>{standby ? <>© 2026 <b>yanis26x</b> · All rights reserved.</> : "Dashboard"}</strong>
            <DashboardMessage text={screenInfo.message.trim() || "you can type what ever you want here! (exemple: dont forget to beat my wife when i finish watching TV). You can also change the picture to the left for somthing that while make you happy ( Xans pills )"} />
          </div>
          </>)}
          {standby ? <div className="personal-info-clock">{clock}</div> : <DashboardQr />}
        </aside>
      )}

      {apiResult && (
        <aside className="api-result-panel" aria-label="Diagnostic API VIDAA" aria-live="polite">
          <button type="button" className="api-result-close" onClick={() => setApiResult("")} aria-label="Fermer le diagnostic API">×</button>
          <pre>{apiResult}</pre>
        </aside>
      )}
    </main>
    {galleryOpen && !standby && (
      <div className="photo-viewer" role="dialog" aria-modal="true" aria-label={`Photo ${photoIndex + 1} sur ${personalPhotos.length}`}>
        <img src={personalPhotos[photoIndex]} alt={`Photo ${photoIndex + 1}`} />
        <button ref={photoCloseRef} type="button" className="photo-viewer-close" onClick={() => setGalleryOpen(false)} aria-label="Fermer la photo">×</button>
      </div>
    )}
    <audio ref={introAudioRef} src="/SFX/startup.mp3" preload="auto" />
    {introActive && (
      <section className="startup-warning" role="alert" aria-labelledby="intro-warning-title">
        {introStage !== "ja" && (
          <header className="english-warning-banner" lang="en">
            <img className="english-banner-pentagram" src="/icon/pentagram.png" alt="" />
          </header>
        )}
        <div className={`gc-warning-screen jp-warning-screen ${introStage !== "ja" ? "en-warning-screen" : ""}`} lang={introStage === "ja" ? "ja" : "en"}>
          {introStage === "ja" ? (
            <>
              <h1 id="intro-warning-title" className="gc-warning-title">
                <svg viewBox="0 0 60 56" aria-hidden="true"><path d="M30 2 58 54H2z" fill="#ffe33b" /><path d="M30 17v19" stroke="#171406" strokeWidth="6" strokeLinecap="round" /><circle cx="30" cy="45" r="3" fill="#171406" /></svg>
                <span><ruby>警告<rt>けいこく</rt></ruby> - <ruby>健康<rt>けんこう</rt></ruby>と<ruby>安全<rt>あんぜん</rt></ruby>のために</span>
              </h1>
              <div className="gc-warning-body">
                <p>
                  ご<ruby>使用<rt>しよう</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>に<ruby>取扱説明書<rt>とりあつかいせつめいしょ</rt></ruby>の「<ruby>安全<rt>あんぜん</rt></ruby>に<ruby>使用<rt>しよう</rt></ruby>し<br />
                  ていただくために…」をお<ruby>読<rt>よ</rt></ruby>みください。
                </p>
                <p>
                  ここには、あなたの<ruby>健康<rt>けんこう</rt></ruby>と<ruby>安全<rt>あんぜん</rt></ruby>のための<br />
                  <ruby>大切<rt>たいせつ</rt></ruby>な<ruby>内容<rt>ないよう</rt></ruby>が<ruby>書<rt>か</rt></ruby>かれています。
                </p>
              </div>
              <div className="gc-warning-information">
                <p>この<ruby>内容<rt>ないよう</rt></ruby>はホームページでも<ruby>見<rt>み</rt></ruby>ることができます。</p>
                <span>https://soundcloud.com/ca-hed-cobraz/mantra-good-i-casted-so-many</span>
                <p className="intro-japanese-message">私はもうすぐ死ぬ。それは分かっている。</p>
              </div>
            </>
          ) : (
            <>
              <div className="english-warning-content">
                <h1 id="intro-warning-title" className="gc-warning-title"><span>WARNING</span><img className="warning-blood-logo" src="/logo/bloodPlusWhite.png" alt="Blood Plus" /></h1>
                <div className="gc-warning-body">
                  <p className="firmware-device-note">Developed using a <strong>Hisense 50A6KV.</strong> Compatibility with other devices and firmware versions has not been verified.</p>
                  <div className="firmware-danger">
                    <span className="firmware-danger-label">SYSTEM INTEGRITY AT RISK</span>
                    <p>Modifying firmware, flashing incompatible files or interrupting an update can corrupt the system and <strong>BRICK YOUR TV.</strong></p>
                    <p>Your screen may never turn on again. A factory reset may not restore it. Recovery may require professional repair.</p>
                  </div>
                  <p className="firmware-final-warning">Use this app at your own risk.<br /><strong>If you can see this message, it’s already too late.</strong></p>
                </div>
                <div className="gc-warning-information">
                  <p className="firmware-scar">Scar doesn’t disappear.</p>
                  <p>To get help, visit:</p>
                  <span>https://soundcloud.com/ca-hed-cobraz/mantra-good-i-casted-so-many</span>
                </div>
              </div>
            </>
          )}
        </div>
        <button ref={introSkipRef} type="button" className="intro-skip" lang="en" onClick={() => setIntroActive(false)}>SKIP</button>
      </section>
    )}
    </>
  );
}
