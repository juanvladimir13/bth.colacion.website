import { registerSW } from 'virtual:pwa-register';

registerSW({
  immediate: true,
  onOfflineReady() {
    console.info('[PWA] Aplicación lista para funcionar sin conexión.');
  },
  onRegisterError(error) {
    console.error('[PWA] Error al registrar el Service Worker:', error);
  },
});
