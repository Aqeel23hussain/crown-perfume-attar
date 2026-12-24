'use client';

import { useEffect, useState } from 'react';

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
};

export function PwaInstallPrompt() {
  const [installEvent, setInstallEvent] = useState<InstallPromptEvent | null>(null);
  const [isIos, setIsIos] = useState(false);
  const [showIosHelp, setShowIosHelp] = useState(false);
  const [updateReady, setUpdateReady] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

    const userAgent = window.navigator.userAgent;
    const ios = /iPad|iPhone|iPod/.test(userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

    setIsIos(ios && !standalone);

    const handleBeforeInstall = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as InstallPromptEvent);
    };

    const handleInstalled = () => {
      setInstallEvent(null);
      setShowIosHelp(false);
      setDismissed(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleInstalled);

    if ('serviceWorker' in navigator && window.isSecureContext) {
      navigator.serviceWorker.register('/sw.js', { scope: '/' })
        .then((reg) => {
          setRegistration(reg);
          void reg.update();

          if (reg.waiting && navigator.serviceWorker.controller) {
            setUpdateReady(true);
          }

          reg.addEventListener('updatefound', () => {
            const worker = reg.installing;
            worker?.addEventListener('statechange', () => {
              if (worker.state === 'installed' && navigator.serviceWorker.controller) {
                setUpdateReady(true);
              }
            });
          });
        })
        .catch((error) => {
          console.error('Crown PWA service worker registration failed:', error);
        });
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  const install = async () => {
    if (installEvent) {
      await installEvent.prompt();
      const choice = await installEvent.userChoice;
      if (choice.outcome === 'accepted') setInstallEvent(null);
      return;
    }

    if (isIos) setShowIosHelp((current) => !current);
  };

  const applyUpdate = () => {
    if (!registration?.waiting) return;
    const reloadOnControllerChange = () => window.location.reload();
    navigator.serviceWorker.addEventListener('controllerchange', reloadOnControllerChange, { once: true });
    registration.waiting.postMessage({ type: 'SKIP_WAITING' });
  };

  if (dismissed) return null;

  if (updateReady) {
    return (
      <div className="fixed bottom-4 left-4 right-4 z-[100] mx-auto flex max-w-md items-center justify-between gap-3 rounded-2xl border border-[#C5A059]/60 bg-[#041812]/95 p-3 text-white shadow-2xl backdrop-blur-xl">
        <p className="text-xs sm:text-sm">A new Crown app version is ready.</p>
        <div className="flex shrink-0 items-center gap-2">
          <button onClick={() => setUpdateReady(false)} className="rounded-full px-3 py-2 text-xs text-white/70">
            Later
          </button>
          <button onClick={applyUpdate} className="rounded-full bg-[#D4AF37] px-4 py-2 text-xs font-bold text-[#041812]">
            Update
          </button>
        </div>
      </div>
    );
  }

  if (!installEvent && !isIos) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[100] mx-auto max-w-md rounded-2xl border border-[#C5A059]/60 bg-[#041812]/95 p-3 text-white shadow-2xl backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/60 bg-[#D4AF37]/10 text-xl">👑</div>
        <div className="min-w-0 flex-1">
          <p className="font-serif text-base font-bold text-[#D4AF37]">Install Crown App</p>
          <p className="text-[11px] text-white/70">Keep your fragrance collection one tap away.</p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <button onClick={install} className="rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C5A059] px-4 py-2.5 text-xs font-bold text-[#041812]">
            {isIos ? 'How to install' : 'Install'}
          </button>
          <button onClick={() => setDismissed(true)} className="px-2 py-1 text-[10px] text-white/60 underline underline-offset-2">
            Not now
          </button>
        </div>
      </div>
      {showIosHelp && (
        <div className="mt-3 rounded-xl border border-white/10 bg-white/5 p-3 text-xs leading-relaxed text-white/85">
          In Safari, tap <strong>Share</strong>, choose <strong>Add to Home Screen</strong>, then tap <strong>Add</strong>.
        </div>
      )}
    </div>
  );
}
