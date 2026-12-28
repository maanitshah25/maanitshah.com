"use client";

import { KeyboardEvent, PointerEvent, useRef, useState } from "react";
import Image, { StaticImageData } from "next/image";
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from "react-icons/fi";

export type Certificate = {
  title: string;
  year?: string;
  context: string;
  alt: string;
  image: StaticImageData;
};

// How far a card sits from the front, as a share of its own width.
const SPREAD = 0.58;

const CertificateCarousel = ({ items }: { items: Certificate[] }) => {
  const [active, setActive] = useState(0);
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const start = useRef<{ x: number; width: number } | null>(null);
  const moved = useRef(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const count = items.length;
  const current = items[active];

  const go = (index: number) => {
    const next = ((index % count) + count) % count;
    setActive(next);
    // Keep focus on the front card when it was on the one moving back.
    if (document.activeElement === cards.current[active]) cards.current[next]?.focus({ preventScroll: true });
  };

  // Signed distance from the front, taking the short way round the loop.
  const distance = (index: number) => {
    const raw = (((index - active - offset) % count) + count) % count;
    return raw > count / 2 ? raw - count : raw;
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const card = event.currentTarget.firstElementChild as HTMLElement;
    start.current = { x: event.clientX, width: card.offsetWidth * SPREAD };
    moved.current = false;
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!start.current) return;
    const dx = event.clientX - start.current.x;
    if (!moved.current) {
      if (Math.abs(dx) < 6) return;
      moved.current = true;
      setDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    setOffset(-dx / start.current.width);
  };

  const onPointerEnd = () => {
    if (!start.current) return;
    start.current = null;
    if (!moved.current) return;
    // A short flick is enough to move on by one.
    const steps = Math.abs(offset) > 0.15 && Math.abs(offset) < 0.5 ? Math.sign(offset) : Math.round(offset);
    go(active + steps);
    setOffset(0);
    setDragging(false);
    // Cleared after the click that ends the drag, so that click opens nothing.
    setTimeout(() => (moved.current = false));
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") go(active - 1);
    else if (event.key === "ArrowRight") go(active + 1);
    else return;
    event.preventDefault();
  };

  const onCardClick = (index: number) => {
    if (moved.current) return;
    if (index !== active) return go(index);
    setZoomed(true);
    dialogRef.current?.showModal();
  };

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Certificates">
      <div onKeyDown={onKeyDown}>
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          className={`grid touch-pan-y select-none place-items-center overflow-x-clip py-6 [perspective:1400px] ${
            dragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {items.map(({ title, alt, image }, index) => {
            const d = distance(index);
            const near = Math.min(Math.abs(d), 3);
            const isActive = index === active;
            return (
              <button
                key={title}
                ref={(node) => {
                  cards.current[index] = node;
                }}
                type="button"
                tabIndex={isActive ? 0 : -1}
                aria-hidden={!isActive}
                aria-label={isActive ? `View ${title} full size` : undefined}
                onClick={() => onCardClick(index)}
                style={{
                  transform: `translateX(${(d * SPREAD * 100).toFixed(2)}%) translateZ(${(-near * 170).toFixed(1)}px) rotateY(${(Math.max(-1, Math.min(1, d)) * -32).toFixed(2)}deg)`,
                  zIndex: 10 - Math.round(near * 2),
                  opacity: near > 2.4 ? 0 : 1,
                  pointerEvents: near > 2.4 ? "none" : undefined,
                }}
                className={`relative col-start-1 row-start-1 aspect-[22/17] w-[70vw] max-w-[300px] cursor-[inherit] overflow-hidden rounded-xl border border-line bg-surface shadow-xl md:w-[460px] md:max-w-none ${
                  dragging ? "" : "motion-safe:transition-[transform,opacity] motion-safe:duration-500 motion-safe:ease-out"
                }`}
              >
                <Image
                  src={image}
                  alt={alt}
                  fill
                  draggable={false}
                  sizes="(min-width: 768px) 460px, 300px"
                  className="object-cover"
                />
                {isActive && (
                  <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-interactive text-bg shadow-lg">
                    <FiMaximize2 size={15} aria-hidden="true" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* All captions share one cell, so the tallest sets the height and nothing below moves. */}
        <div className="mx-auto mt-4 grid max-w-xl text-center">
          {items.map(({ title, year, context }, index) => (
            <div key={title} className={`col-start-1 row-start-1 ${index === active ? "" : "invisible"}`}>
              <h3 className="text-balance font-display text-xl font-medium leading-snug text-text md:text-2xl">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {year && <span className="font-medium text-text">{year}. </span>}
                {context}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-center gap-2">
          <button type="button" onClick={() => go(active - 1)} aria-label="Previous certificate" className="demo-chip !p-2.5">
            <FiChevronLeft size={18} aria-hidden="true" />
          </button>
          {items.map(({ title }, index) => (
            <button
              key={title}
              type="button"
              onClick={() => go(index)}
              aria-label={`Show ${title}`}
              aria-current={index === active ? "true" : undefined}
              className="grid h-6 w-6 place-items-center rounded-full"
            >
              <span
                className={`h-2 rounded-full bg-interactive motion-safe:transition-[width,opacity] motion-safe:duration-300 ${
                  index === active ? "w-5" : "w-2 opacity-40"
                }`}
              />
            </button>
          ))}
          <button type="button" onClick={() => go(active + 1)} aria-label="Next certificate" className="demo-chip !p-2.5">
            <FiChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
        <p role="status" className="sr-only">
          {`Certificate ${active + 1} of ${count}: ${current.title}`}
        </p>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={current.title}
        onClose={() => setZoomed(false)}
        onClick={(event) => event.target === event.currentTarget && dialogRef.current?.close()}
        className="certificate-dialog m-auto max-h-[92dvh] max-w-[min(94vw,1000px)] rounded-2xl border border-line bg-surface p-0 text-text"
      >
        {zoomed && (
          <div className="p-3 md:p-4">
            <div className="mb-3 flex items-center justify-between gap-4 pl-1">
              <p className="font-display text-lg font-medium leading-snug">{current.title}</p>
              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                aria-label="Close certificate"
                className="shrink-0 rounded-full p-2 transition-colors duration-200 hover:bg-bg"
              >
                <FiX size={20} aria-hidden="true" />
              </button>
            </div>
            <Image
              src={current.image}
              alt={current.alt}
              sizes="(min-width: 1064px) 1000px, 94vw"
              className="max-h-[78dvh] w-auto rounded-lg object-contain"
            />
          </div>
        )}
      </dialog>
    </div>
  );
};

export default CertificateCarousel;
