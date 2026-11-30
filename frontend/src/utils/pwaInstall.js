/**
 * Utility PWA Install & Service Worker MyAkademika
 * Menangkap event beforeinstallprompt sejak awal aplikasi dimuat agar
 * tombol "Install Aplikasi" di Navbar dapat memicu dialog install asli browser.
 */

const PWA_EVENT_NAME = 'tka_pwa_install_changed';

let deferredPrompt = null;
let initialized = false;
let manualInstalledFlag = false;

export function detectDevicePlatform() {
  if (typeof navigator === 'undefined') return 'desktop';
  const ua = navigator.userAgent || '';
  const isIOS =
    /iPad|iPhone|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isIOS) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'desktop';
}

export function isRunningStandalone() {
  if (typeof window === 'undefined') return false;
  if (manualInstalledFlag) return true;
  const standaloneMedia =
    typeof window.matchMedia === 'function' &&
    (window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: minimal-ui)').matches);
  const iosStandalone = typeof navigator !== 'undefined' && navigator.standalone === true;
  const twaReferrer =
    typeof document !== 'undefined' && document.referrer.startsWith('android-app://');
  return Boolean(standaloneMedia || iosStandalone || twaReferrer);
}

function notifyListeners() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(PWA_EVENT_NAME));
  }
}

export function getPwaInstallState() {
  return {
    isInstalled: isRunningStandalone(),
    canPrompt: Boolean(deferredPrompt),
    platform: detectDevicePlatform(),
  };
}

export function subscribePwaInstall(callback) {
  if (typeof window === 'undefined' || typeof callback !== 'function') {
    return () => {};
  }
  const handler = () => callback(getPwaInstallState());
  window.addEventListener(PWA_EVENT_NAME, handler);
  return () => window.removeEventListener(PWA_EVENT_NAME, handler);
}

export async function promptPwaInstall() {
  if (!deferredPrompt) {
    return { outcome: 'unavailable' };
  }

  const promptEvent = deferredPrompt;
  deferredPrompt = null;
  notifyListeners();

  try {
    await promptEvent.prompt();
    const choiceResult = await promptEvent.userChoice;
    if (choiceResult?.outcome === 'accepted') {
      manualInstalledFlag = true;
      notifyListeners();
    }
    return { outcome: choiceResult?.outcome || 'dismissed' };
  } catch {
    return { outcome: 'unavailable' };
  }
}

export function initPwaInstall() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  // Tangkap event native install prompt (Chrome, Edge, Android, dll.)
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event;
    notifyListeners();
  });

  // Tangkap event ketika aplikasi selesai diinstal
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    manualInstalledFlag = true;
    notifyListeners();
  });

  // Pantau perubahan display-mode ke standalone
  if (typeof window.matchMedia === 'function') {
    const mediaQuery = window.matchMedia('(display-mode: standalone)');
    const onChange = () => notifyListeners();
    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', onChange);
    } else if (typeof mediaQuery.addListener === 'function') {
      mediaQuery.addListener(onChange);
    }
  }

  // Daftarkan Service Worker agar memenuhi kriteria instalasi PWA
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
        // Fallback path relatif jika di-host pada subpath
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    });
  }
}
