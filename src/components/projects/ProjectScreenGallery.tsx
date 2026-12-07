"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type ProjectScreenGalleryProps = {
  projectId: string;
  projectName: string;
  screens: string[];
};

export default function ProjectScreenGallery({ projectId, projectName, screens }: ProjectScreenGalleryProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeScreen, setActiveScreen] = useState(0);
  const close = () => setIsOpen(false);
  const showPrevious = () => setActiveScreen((current) => (current - 1 + screens.length) % screens.length);
  const showNext = () => setActiveScreen((current) => (current + 1) % screens.length);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, screens.length]);

  const open = () => {
    setActiveScreen(0);
    setIsOpen(true);
  };
  const imageSource = `/project-screens/${projectId}/${encodeURIComponent(screens[activeScreen])}`;

  return (
    <>
      <button type="button" onClick={open} className="border-b border-neutral-200 px-6 py-5 text-center font-semibold transition-colors hover:bg-neutral-50 sm:border-b-0 sm:border-r">
        View screens
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-8" role="dialog" aria-modal="true" aria-label={`${projectName} screen gallery`} onClick={close}>
          <div className="relative flex h-full w-full max-w-7xl flex-col" onClick={close}>
            <div className="flex items-center justify-between gap-4 pb-3 text-white sm:pb-5">
              <button type="button" onClick={close} className="grid h-11 w-11 place-items-center rounded-full border border-white/30 text-2xl transition hover:bg-white hover:text-black" aria-label="Close gallery and return to the project page">❮</button>
              <p className="text-center text-sm font-medium sm:text-base">{projectName} <span className="text-white/60">{activeScreen + 1} / {screens.length}</span></p>
              <button type="button" onClick={close} className="rounded-full px-3 py-2 text-sm text-white/80 transition hover:bg-white/15 hover:text-white" aria-label="Close gallery">Close</button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center">
              <button type="button" onClick={(event) => { event.stopPropagation(); showPrevious(); }} className="absolute left-0 z-10 grid h-12 w-12 place-items-center rounded-full bg-black/60 text-3xl text-white transition hover:bg-white hover:text-black sm:left-4 sm:h-14 sm:w-14" aria-label="Previous image">‹</button>
              <button type="button" onClick={(event) => { event.stopPropagation(); showNext(); }} className="absolute right-0 z-10 grid h-12 w-12 place-items-center rounded-full bg-black/60 text-3xl text-white transition hover:bg-white hover:text-black sm:right-4 sm:h-14 sm:w-14" aria-label="Next image">›</button>
              <Image src={imageSource} alt={`${projectName} screen ${activeScreen + 1}`} fill sizes="100vw" className="cursor-pointer rounded-lg object-contain shadow-2xl" onClick={close} priority />
            </div>
            <p className="pt-3 text-center text-xs text-white/60 sm:pt-5">Tap the image or outside the gallery to close · Use arrow keys to navigate</p>
          </div>
        </div>
      )}
    </>
  );
}
