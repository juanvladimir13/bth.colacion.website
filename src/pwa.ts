import { registerSW } from 'virtual:pwa-register';

const CACHE_MAX_AGE_MS = 6 * 60 * 60 * 1000; // 6 horas
const CHECK_INTERVAL_MS = 15 * 60 * 1000; // 15 minutos
const NETWORK_TIMEOUT_MS = 5000;
const LAST_CACHE_UPDATE_KEY = 'pwa:last-cache-update';

let isPurging = false;
let isCheckingUpdate = false;
let swRegistration: ServiceWorkerRegistration | undefined;

function readLastCacheUpdate(): number | null {
  try {
    const raw = window.localStorage.getItem(LAST_CACHE_UPDATE_KEY);
    if (!raw) return null;
    const timestamp = Number(raw);
    return Number.isFinite(timestamp) && timestamp > 0 ? timestamp : null;
  } catch {
    return null;
  }
}

function writeLastCacheUpdate(timestamp = Date.now()): boolean {
  try {
    window.localStorage.setItem(LAST_CACHE_UPDATE_KEY, String(timestamp));
    return true;
  } catch {
    return false;
  }
}

function clearLastCacheUpdate(): void {
  try {
    window.localStorage.removeItem(LAST_CACHE_UPDATE_KEY);
  } catch {
    // Ignorar si localStorage no está disponible
  }
}

function isCacheExpired(now = Date.now()): boolean {
  const lastUpdate = readLastCacheUpdate();
  if (lastUpdate === null) return false;

  if (lastUpdate > now) {
    writeLastCacheUpdate(now);
    return false;
  }

  return now - lastUpdate >= CACHE_MAX_AGE_MS;
}

async function canReachServer(): Promise<boolean> {
  if (!navigator.onLine) return false;

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), NETWORK_TIMEOUT_MS);

  try {
    const response = await fetch('/sw.js', {
      cache: 'no-store',
      signal: controller.signal,
    });
    const contentType = response.headers.get('content-type') ?? '';
    return response.ok && /javascript/i.test(contentType);
  } catch {
    return false;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

async function purgeExpiredCacheIfNeeded(): Promise<boolean> {
  if (isPurging) return false;
  if (!('serviceWorker' in navigator) || !('caches' in window)) return false;

  const lastUpdate = readLastCacheUpdate();
  if (lastUpdate === null) {
    writeLastCacheUpdate();
    return false;
  }

  if (!isCacheExpired()) return false;

  isPurging = true;
  try {
    const reachable = await canReachServer();
    if (!reachable) return false;

    if (!isCacheExpired()) return false;

    const [registrations, cacheNames] = await Promise.all([
      navigator.serviceWorker.getRegistrations(),
      caches.keys(),
    ]);

    if (registrations.length === 0 && cacheNames.length === 0) {
      writeLastCacheUpdate();
      return false;
    }

    await Promise.all(registrations.map((registration) => registration.unregister()));
    await Promise.all(cacheNames.map((cacheName) => caches.delete(cacheName)));

    if (!writeLastCacheUpdate()) {
      clearLastCacheUpdate();
    }

    console.info('[PWA] Caché expirada (>6 h) eliminada. Recargando desde red.');
    return true;
  } catch (error) {
    console.error('[PWA] Error al limpiar la caché expirada:', error);
    return false;
  } finally {
    isPurging = false;
  }
}

async function checkForSwUpdate(): Promise<void> {
  if (isPurging || isCheckingUpdate) return;
  if (!navigator.onLine || !swRegistration) return;
  if (swRegistration.installing || swRegistration.waiting) return;

  isCheckingUpdate = true;
  try {
    await swRegistration.update();
  } catch {
    // Ignorar errores transitorios de red durante la verificación
  } finally {
    isCheckingUpdate = false;
  }
}

async function checkCacheAndUpdates(): Promise<void> {
  const purged = await purgeExpiredCacheIfNeeded();
  if (purged) {
    window.location.reload();
    return;
  }

  await checkForSwUpdate();
}

async function initPwa(): Promise<void> {
  const purged = await purgeExpiredCacheIfNeeded();
  if (purged) {
    window.location.reload();
    return;
  }

  registerSW({
    immediate: true,
    updateViaCache: 'none',
    onRegisteredSW(_swScriptUrl, registration) {
      swRegistration = registration;
    },
    onOfflineReady() {
      writeLastCacheUpdate();
      console.info('[PWA] Aplicación lista para funcionar sin conexión.');
    },
    onNeedReload() {
      writeLastCacheUpdate();
      window.location.reload();
    },
    onRegisterError(error) {
      console.error('[PWA] Error al registrar el Service Worker:', error);
    },
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      void checkCacheAndUpdates();
    }
  });

  window.addEventListener('online', () => {
    void checkCacheAndUpdates();
  });

  window.setInterval(() => {
    if (document.visibilityState === 'visible') {
      void checkCacheAndUpdates();
    }
  }, CHECK_INTERVAL_MS);
}

void initPwa();
