'use strict';

const offlineStatus = document.querySelector('#offline-status');

async function prepareOffline() {
  if (!('serviceWorker' in navigator) || !window.isSecureContext) {
    offlineStatus.textContent = 'Per installare l’app aprila dal link HTTPS in Safari o Chrome.';
    return;
  }
  try {
    const registration = await navigator.serviceWorker.register('./sw.js', {
      scope: './', updateViaCache: 'none'
    });
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) {
      await new Promise(resolve => navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true }));
    }
    offlineStatus.textContent = 'Pronta senza Internet · Aggiungila alla schermata Home.';
    if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone) {
      offlineStatus.textContent = 'App installata · Disponibile senza Internet.';
    }
    window.addEventListener('online', () => { registration.update().catch(() => {}); });
  } catch {
    offlineStatus.textContent = 'Installazione incompleta. Riapri con Internet per completarla.';
  }
}

prepareOffline();
