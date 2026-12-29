import { useRef, useState } from 'react';
import { X } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '@/src/lib/motion';
import { AppDownloadPanel } from '@/src/components/AppDownloadPanel';
import { AppDownloadQr } from '@/src/components/AppDownloadQr';
import { AppDownloadStoreButtons } from '@/src/components/AppDownloadStoreButtons';
import { cn } from '@/src/lib/utils';

gsap.registerPlugin(useGSAP);

const REVEAL_INSET_PX = 16;

/**
 * Right-edge app card:
 * - Rest: half tucked off-screen
 * - Hover: slides fully into view
 * - Click: opens the QR scanner
 */
export function AppDownloadFloatingWidget({ embedded = false }: { embedded?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [open, setOpen] = useState(false);
  const revealed = hovered || open;

  useGSAP(
    () => {
      const card = cardRef.current;
      if (!card) return;
      gsap.set(card, { x: 0, xPercent: 50 });
    },
    { scope: rootRef },
  );

  useGSAP(
    () => {
      const card = cardRef.current;
      if (!card) return;

      gsap.to(card, {
        xPercent: revealed ? 0 : 50,
        x: revealed ? -REVEAL_INSET_PX : 0,
        duration: prefersReducedMotion() ? 0 : 0.38,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    },
    { dependencies: [revealed], scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      className={cn(
        'pointer-events-auto',
        !embedded &&
          'fixed z-[calc(var(--z-toast)-1)] right-0 bottom-[calc(5.75rem+env(safe-area-inset-bottom))]',
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        ref={cardRef}
        className="rounded-2xl border border-white/10 bg-[#0a0a0a] shadow-2xl"
      >
        {open ? (
          <div className="flex items-center gap-3.5 p-3.5">
            <AppDownloadQr size="md" />
            <div className="flex min-w-0 flex-col gap-2.5">
              <p className="text-xs font-medium leading-tight text-white/90">
                Scan to download
              </p>
              <AppDownloadStoreButtons />
            </div>
            <button
              type="button"
              aria-label="Close app download scanner"
              onClick={() => setOpen(false)}
              className="rounded-full p-1 text-white/45 transition-colors hover:text-white"
            >
              <X className="h-3.5 w-3.5" aria-hidden />
            </button>
          </div>
        ) : (
          <button
            type="button"
            aria-expanded={false}
            aria-label="Open app download scanner"
            onClick={() => setOpen(true)}
            className="block p-3.5 text-left"
          >
            <AppDownloadPanel />
          </button>
        )}
      </div>
    </div>
  );
}
