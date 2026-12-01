'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Entry } from '@/lib/content';
import DetailBody from './DetailBody';

type Pointed = { entry: Entry; anchor: HTMLElement };

/** Long enough that a cursor crossing the page does not flash a panel. */
const HOVER_DELAY_MS = 90;
const GAP_PX = 8;
const EDGE_PX = 12;

const surface = 'rounded-[10px] border border-hair2 bg-panel text-fg';

/**
 * Shows an entry's details for anything carrying `data-detail="<entry id>"`.
 * With a mouse it is a panel beside the thing being pointed at, gone when the
 * pointer leaves. A finger has no hover, so a tap opens the same content as a
 * modal instead, which is also where the entry's link lives.
 * Mounted once; rows and strip parts stay server components.
 */
export default function DetailPanel({ entries }: { entries: readonly Entry[] }) {
  const [pointed, setPointed] = useState<Pointed | null>(null);
  const [tapped, setTapped] = useState<Entry | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const find = (target: EventTarget | null): Pointed | null => {
      if (!(target instanceof Element)) return null;
      const anchor = target.closest<HTMLElement>('[data-detail]');
      const entry = entries.find((candidate) => candidate.id === anchor?.dataset.detail);
      return anchor && entry ? { entry, anchor } : null;
    };

    // Read from each pointer rather than a media query: a device can have both a
    // mouse and a touchscreen, and the query only describes one of them.
    let touching = false;
    let current: HTMLElement | null = null;
    let timer = 0;

    const show = (found: Pointed) => {
      current = found.anchor;
      setPointed(found);
    };
    const hide = () => {
      window.clearTimeout(timer);
      current = null;
      setPointed(null);
    };
    const enter = (target: EventTarget | null) => {
      const found = find(target);
      if (!found || found.anchor === current) return;
      window.clearTimeout(timer);
      if (current) show(found);
      else timer = window.setTimeout(() => show(found), HOVER_DELAY_MS);
    };

    const onPointerDown = (event: PointerEvent) => {
      touching = event.pointerType !== 'mouse';
    };
    const onPointerOver = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') enter(event.target);
    };
    // Moving straight onto a neighbour swaps the panel in place rather than closing and reopening it.
    const onPointerOut = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const from = find(event.target);
      if (!from) return;
      const to = find(event.relatedTarget);
      if (to?.anchor === from.anchor) return;
      if (!to) hide();
      else if (current) show(to);
    };
    const onFocusIn = (event: FocusEvent) => {
      if (!touching) enter(event.target);
    };
    // A tap has no hover to show details on, so it opens the sheet in place of following the link.
    const onClick = (event: MouseEvent) => {
      if (!touching) return;
      const found = find(event.target);
      if (!found) return;
      event.preventDefault();
      hide();
      setTapped(found.entry);
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('pointerover', onPointerOver);
    document.addEventListener('pointerout', onPointerOut);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', hide);
    document.addEventListener('click', onClick);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('pointerout', onPointerOut);
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', hide);
      document.removeEventListener('click', onClick);
    };
  }, [entries]);

  // Below the anchor when there is room, above it when there is not, never off-screen.
  useLayoutEffect(() => {
    if (!pointed) return;

    const place = () => {
      const panel = panelRef.current;
      if (!panel) return;
      const anchor = pointed.anchor.getBoundingClientRect();
      const left = Math.max(EDGE_PX, Math.min(anchor.left, window.innerWidth - panel.offsetWidth - EDGE_PX));
      const below = anchor.bottom + GAP_PX;
      const fitsBelow = below + panel.offsetHeight <= window.innerHeight - EDGE_PX;
      const top = Math.max(EDGE_PX, fitsBelow ? below : anchor.top - panel.offsetHeight - GAP_PX);
      panel.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`;
    };

    place();
    window.addEventListener('scroll', place, { passive: true });
    window.addEventListener('resize', place);
    return () => {
      window.removeEventListener('scroll', place);
      window.removeEventListener('resize', place);
    };
  }, [pointed]);

  useEffect(() => {
    if (tapped) sheetRef.current?.showModal();
  }, [tapped]);

  return (
    <>
      {pointed && (
        // The outer box only positions; the fade runs on the inner one so the two transforms never fight.
        <div
          ref={panelRef}
          role="tooltip"
          className="pointer-events-none fixed left-0 top-0 z-20 w-[min(440px,calc(100vw-24px))]"
        >
          <div className={`detail-in ${surface}`}>
            <DetailBody entry={pointed.entry} />
          </div>
        </div>
      )}

      <dialog
        ref={sheetRef}
        aria-label="Details"
        onClose={() => setTapped(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className={`detail-in m-auto max-h-[calc(100vh-48px)] w-[min(440px,calc(100vw-32px))] overflow-auto p-0 backdrop:bg-black/60 ${surface}`}
      >
        {tapped && (
          <DetailBody
            entry={tapped}
            linked
            action={
              <button
                type="button"
                onClick={() => sheetRef.current?.close()}
                className="py-1.5 pl-3 font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.14em] text-faint outline-none focus-visible:text-fg"
              >
                Close
              </button>
            }
          />
        )}
      </dialog>
    </>
  );
}
