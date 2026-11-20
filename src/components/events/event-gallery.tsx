"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Images,
  X,
  ZoomIn,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { EventPhoto } from "@/data/event-book-images";

type EventGalleryProps = {
  photos: EventPhoto[];
};

export default function EventGallery({ photos }: EventGalleryProps) {
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const handleCloseAll = useCallback(() => {
    setSelectedPhotoIndex(null);
    setIsGalleryModalOpen(false);
  }, []);

  const handlePrevPhoto = useCallback(() => {
    setSelectedPhotoIndex((curr) => {
      if (curr === null) return null;
      return curr > 0 ? curr - 1 : photos.length - 1;
    });
  }, [photos.length]);

  const handleNextPhoto = useCallback(() => {
    setSelectedPhotoIndex((curr) => {
      if (curr === null) return null;
      return curr < photos.length - 1 ? curr + 1 : 0;
    });
  }, [photos.length]);

  // Keyboard navigation
  useEffect(() => {
    if (!isGalleryModalOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (selectedPhotoIndex !== null) {
          setSelectedPhotoIndex(null);
        } else {
          handleCloseAll();
        }
      } else if (selectedPhotoIndex !== null) {
        if (e.key === "ArrowLeft") {
          handlePrevPhoto();
        } else if (e.key === "ArrowRight") {
          handleNextPhoto();
        }
      }
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isGalleryModalOpen, selectedPhotoIndex, handleCloseAll, handlePrevPhoto, handleNextPhoto]);

  const activePhoto =
    selectedPhotoIndex !== null ? photos[selectedPhotoIndex] : null;

  return (
    <>
      {/* Clean Callout Section with View Archive Button (No raw pictures on page) */}
      <section
        aria-labelledby="archive-gallery-heading"
        className="py-12 sm:py-16 bg-surface-alt border-t border-border"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 border border-accent/20 px-3.5 py-1 text-xs font-semibold text-accent mb-3">
            Visual Memories
          </span>
          <h2
            id="archive-gallery-heading"
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-heading"
          >
            Complete Photographic Archive
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-body max-w-2xl mx-auto">
            Browse our complete collection of {photos.length} historical photographs documenting nationwide facilitation center launches, diplomatic sessions, and academic ceremonies.
          </p>
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setIsGalleryModalOpen(true)}
              className="inline-flex items-center gap-2.5 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-surface shadow-md hover:bg-primary-hover active:bg-primary-pressed transition-all hover:scale-102 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Images className="size-4.5" />
              <span>View Archive Gallery ({photos.length} Photos)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Gallery Modal Dialog */}
      {isGalleryModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Event Archive Photo Gallery"
          onClick={handleCloseAll}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col max-h-[92vh] max-w-6xl w-full overflow-hidden rounded-2xl bg-surface shadow-2xl border border-border"
          >
            {/* Modal Top Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-surface shrink-0">
              <div className="flex items-center gap-3">
                {selectedPhotoIndex !== null ? (
                  <button
                    type="button"
                    onClick={() => setSelectedPhotoIndex(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-hover transition-colors"
                  >
                    <ArrowLeft className="size-4" />
                    <span>Back to Gallery</span>
                  </button>
                ) : (
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-heading">
                      OM International Photo Archive
                    </h3>
                    <p className="text-xs text-muted">
                      {photos.length} Photographs · Click any photo to expand
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3">
                {selectedPhotoIndex !== null && (
                  <span className="text-xs font-medium text-muted">
                    Photo {selectedPhotoIndex + 1} of {photos.length}
                  </span>
                )}
                <button
                  type="button"
                  onClick={handleCloseAll}
                  aria-label="Close archive gallery"
                  className="rounded-full bg-surface-dark/10 p-2 text-heading hover:bg-surface-dark hover:text-white transition-colors"
                >
                  <X className="size-5" />
                </button>
              </div>
            </div>

            {/* Modal Content: Grid or Full-Screen Lightbox */}
            {activePhoto !== null && selectedPhotoIndex !== null ? (
              /* Single Photo Full View inside Dialog */
              <div className="relative flex flex-col items-center justify-center p-4 sm:p-6 bg-surface-dark/95 text-white flex-1 min-h-[60vh] max-h-[80vh] overflow-hidden">
                <div className="relative h-[65vh] w-full flex items-center justify-center">
                  <Image
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    fill
                    priority
                    sizes="90vw"
                    className="object-contain"
                  />

                  {/* Previous / Next Arrow Controls */}
                  <button
                    type="button"
                    onClick={handlePrevPhoto}
                    aria-label="Previous photo"
                    className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2.5 sm:p-3 text-white hover:bg-black/90 transition-all hover:scale-105"
                  >
                    <ChevronLeft className="size-5 sm:size-6" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextPhoto}
                    aria-label="Next photo"
                    className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2.5 sm:p-3 text-white hover:bg-black/90 transition-all hover:scale-105"
                  >
                    <ChevronRight className="size-5 sm:size-6" />
                  </button>
                </div>

                <div className="mt-3 text-center">
                  <p className="text-xs sm:text-sm font-medium text-white/90">
                    {activePhoto.alt}
                  </p>
                  <p className="text-[11px] text-white/50 mt-1">
                    Use Arrow keys ← / → to navigate · Esc to return to gallery
                  </p>
                </div>
              </div>
            ) : (
              /* Thumbnail Gallery Grid inside Dialog */
              <div className="overflow-y-auto p-4 sm:p-6 max-h-[78vh]">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
                  {photos.map((photo, index) => (
                    <figure
                      key={photo.id}
                      onClick={() => setSelectedPhotoIndex(index)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedPhotoIndex(index);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`View photo ${index + 1}`}
                      className={cn(
                        "group relative cursor-pointer overflow-hidden rounded-xl border border-border bg-surface-alt shadow-2xs",
                        "transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md",
                        "focus-visible:outline-2 focus-visible:outline-primary",
                      )}
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-dark/5">
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                        >
                          <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-[11px] font-semibold text-heading shadow">
                            <ZoomIn className="size-3 text-primary" /> View
                          </span>
                        </div>
                      </div>
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
