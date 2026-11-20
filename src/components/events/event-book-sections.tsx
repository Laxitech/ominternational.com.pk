"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type EventItem = {
  id: string;
  badge?: string;
  date?: string;
  title: string;
  description: string;
  images: {
    src: string;
    alt: string;
  }[];
};

export const EVENTS: EventItem[] = [
  {
    id: "karachi-ceremony",
    badge: "Inauguration Ceremony",
    date: "27-07-2019",
    title: "Opening Ceremony of OM International Karachi Facilitation Center (27-07-19)",
    description:
      "The Malaysian Consul General in Karachi, Mr. Khairul Nazran Abd Rahman, and Prof. Dr. Omar Masood jointly inaugurated the OM International Facilitation Centre in Karachi. The Consul General congratulated Prof. Dr. Omar Masood and his team for their valuable efforts in promoting high-quality Malaysian higher education across Pakistan through the establishment of facilitation centres nationwide.",
    images: [
      {
        src: "/images/eventbook-section1/Picture1.png",
        alt: "Inauguration ribbon cutting at OM International Karachi Facilitation Center",
      },
      {
        src: "/images/eventbook-section1/Picture2.png",
        alt: "Malaysian Consul General Mr. Khairul Nazran Abd Rahman and Prof. Dr. Omar Masood during ceremony",
      },
      {
        src: "/images/eventbook-section1/Picture3.png",
        alt: "Dignitaries and guests at OM International Karachi Facilitation Center opening",
      },
      {
        src: "/images/eventbook-section1/Picture4.png",
        alt: "Group photograph marking the inauguration of the Karachi Facilitation Centre",
      },
    ],
  },
  {
    id: "icmap-session",
    badge: "Professional Engagement",
    date: "27-07-2019",
    title: "OM International Career Pathway Session with ICMAP (27-7-2019)",
    description:
      "OM International Team conducted career pathway session with Institute of Cost and Management Accountants of Pakistan (ICMAP) qualified members in Karachi on July 27, 2019.",
    images: [
      {
        src: "/images/eventbook-section2/Picture5.png",
        alt: "OM International career pathway briefing with ICMAP qualified members in Karachi",
      },
      {
        src: "/images/eventbook-section2/Picture6.png",
        alt: "Presentation and discussion during ICMAP career pathway session",
      },
      {
        src: "/images/eventbook-section2/Picture7.png",
        alt: "Participants and delegates at OM International ICMAP career pathway session",
      },
    ],
  },
  {
    id: "consulate-meeting",
    badge: "Diplomatic Milestone",
    date: "26-07-2019",
    title: "Meeting at the Consulate General of Malaysia, Karachi (26 July 2019)",
    description:
      "OM International CEO, Prof. Dr. Omar Masood, along with his team, met with Mr. Khairul Nazran Abd Rahman, Malaysian Consul General, at the Consulate General of Malaysia in Karachi.",
    images: [
      {
        src: "/images/eventbook-section3/Picture8.png",
        alt: "Prof. Dr. Omar Masood meeting with Malaysian Consul General Mr. Khairul Nazran Abd Rahman at Consulate General of Malaysia, Karachi",
      },
      {
        src: "/images/eventbook-section3/Picture9.png",
        alt: "Delegation meeting at the Consulate General of Malaysia in Karachi",
      },
    ],
  },
  {
    id: "lahore-ceremony",
    badge: "Inauguration Ceremony",
    date: "22-06-2019",
    title: "Opening Ceremony of Lahore Facilitation Centre (22 June 2019)",
    description:
      "Prof. Dr. Omar Masood, Director of OM International, inaugurated the Lahore Facilitation Centre, strengthening OM International’s commitment to bringing quality international education to students' doorsteps across Pakistan.",
    images: [
      {
        src: "/images/eventbook-section4/Picture10.png",
        alt: "Ribbon cutting and inauguration of Lahore Facilitation Centre by Prof. Dr. Omar Masood",
      },
      {
        src: "/images/eventbook-section4/Picture11.png",
        alt: "Official plaque and ceremony at OM International Lahore Facilitation Centre",
      },
      {
        src: "/images/eventbook-section4/Picture12.png",
        alt: "Attendees, academic guests, and staff at the Lahore Facilitation Centre opening ceremony",
      },
    ],
  },
];

type EventCardProps = {
  event: EventItem;
  onOpenModal: (event: EventItem, initialIndex: number) => void;
};

function EventCard({ event, onOpenModal }: EventCardProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlide((curr) => (curr > 0 ? curr - 1 : event.images.length - 1));
  };

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlide((curr) => (curr < event.images.length - 1 ? curr + 1 : 0));
  };


  return (
    <div className="flex flex-col justify-between rounded-3xl border border-border bg-surface shadow-xs transition-all duration-300 hover:border-primary/40 hover:shadow-lg overflow-hidden group">
      <div>
        {/* Compact Card Slider Box */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-dark/5">
          {/* Horizontal Slide Track (like homepage carousel) */}
          <div
            className="flex h-full w-full transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
          >
            {event.images.map((img, idx) => (
              <div
                key={idx}
                onClick={() => onOpenModal(event, idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenModal(event, idx);
                  }
                }}
                aria-label={`View photo ${idx + 1} of ${event.title}`}
                className="relative h-full w-full shrink-0 basis-full cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-102"
                  priority={event.id === "karachi-ceremony" && idx === 0}
                />
                {/* Hover overlay hint */}
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-heading shadow">
                    <ZoomIn className="size-3.5 text-primary" /> Click to Expand
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Top Left Event Badge */}
          {event.badge && (
            <span className="absolute top-3 left-3 z-10 inline-flex items-center rounded-full bg-primary/90 px-3 py-1 text-xs font-semibold text-white shadow-xs backdrop-blur-xs">
              {event.badge}
            </span>
          )}

          {/* Top Right Photo Count */}
          <span className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-xs">
            <Camera className="size-3" />
            <span>
              {activeSlide + 1} / {event.images.length}
            </span>
          </span>

          {/* Navigation Arrows */}
          {event.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={prevSlide}
                aria-label={`Previous photo for ${event.title}`}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 size-8 sm:size-9 rounded-full bg-surface/90 text-heading hover:bg-surface hover:text-primary shadow-md flex items-center justify-center transition-transform hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-primary"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label={`Next photo for ${event.title}`}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 size-8 sm:size-9 rounded-full bg-surface/90 text-heading hover:bg-surface hover:text-primary shadow-md flex items-center justify-center transition-transform hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-primary"
              >
                <ChevronRight className="size-5" />
              </button>

              {/* Bottom Dot Indicators */}
              <div
                className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 rounded-full bg-black/40 px-2.5 py-1 backdrop-blur-xs"
                role="tablist"
                aria-label="Photo carousel indicators"
              >
                {event.images.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveSlide(dotIdx);
                    }}
                    role="tab"
                    aria-selected={dotIdx === activeSlide}
                    aria-label={`Go to slide ${dotIdx + 1}`}
                    className={cn(
                      "size-2 rounded-full transition-all",
                      dotIdx === activeSlide
                        ? "bg-white w-4.5"
                        : "bg-white/50 hover:bg-white/80"
                    )}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Text Details */}
        <div className="p-6 sm:p-8">
          {event.date && (
            <div className="flex items-center gap-1.5 text-xs font-semibold text-accent mb-2">
              <Calendar className="size-3.5" />
              <span>{event.date}</span>
            </div>
          )}

          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-heading leading-snug">
            {event.title}
          </h3>

          <p className="mt-3 text-sm sm:text-base leading-relaxed text-body">
            {event.description}
          </p>
        </div>
      </div>
    </div>
  );
}

type EventBookSectionsProps = {
  showMainHeader?: boolean;
  showViewAllCta?: boolean;
};

export default function EventBookSections({
  showMainHeader = true,
  showViewAllCta = true,
}: EventBookSectionsProps) {
  const [modalState, setModalState] = useState<{
    event: EventItem;
    photoIndex: number;
  } | null>(null);

  const handleOpenModal = useCallback((event: EventItem, initialIndex: number) => {
    setModalState({ event, photoIndex: initialIndex });
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalState(null);
  }, []);

  const handleModalPrev = useCallback(() => {
    setModalState((curr) => {
      if (!curr) return null;
      const count = curr.event.images.length;
      return {
        ...curr,
        photoIndex: (curr.photoIndex - 1 + count) % count,
      };
    });
  }, []);

  const handleModalNext = useCallback(() => {
    setModalState((curr) => {
      if (!curr) return null;
      const count = curr.event.images.length;
      return {
        ...curr,
        photoIndex: (curr.photoIndex + 1) % count,
      };
    });
  }, []);

  useEffect(() => {
    if (!modalState) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleCloseModal();
      else if (e.key === "ArrowLeft") handleModalPrev();
      else if (e.key === "ArrowRight") handleModalNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalState, handleCloseModal, handleModalPrev, handleModalNext]);

  const activePhoto = modalState
    ? modalState.event.images[modalState.photoIndex]
    : null;

  return (
    <section aria-labelledby="events-book-heading" className="py-12 sm:py-16 lg:py-20 bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Event Header */}
        {showMainHeader && (
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-accent sm:text-sm">
              Milestones &amp; Engagements
            </p>
            <h2
              id="events-book-heading"
              className="mt-3 text-balance font-display text-[clamp(2rem,5vw,3.25rem)] font-extrabold tracking-tight text-heading leading-[1.1]"
            >
              OM International Events &amp; Ceremonies
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-body">
              A visual journey of our nationwide facilitation center inaugurations, diplomatic engagements, and professional career pathway sessions.
            </p>
            {showViewAllCta && (
              <div className="mt-6 flex justify-center">
                <Link
                  href="/events-book"
                  className="inline-flex items-center gap-2 rounded-xl border border-primary/25 bg-primary-subtle px-5 py-2.5 text-xs font-semibold text-primary hover:bg-primary hover:text-surface transition-all"
                >
                  <span>View Full Events Book &amp; Photo Gallery</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Compact Event Boxes Grid: 2 items per line on tablet/desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {EVENTS.map((event) => (
            <EventCard key={event.id} event={event} onOpenModal={handleOpenModal} />
          ))}
        </div>

        {/* Prominent Bottom CTA */}
        {showViewAllCta && (
          <div className="mt-16 text-center border-t border-border pt-12">
            <Link
              href="/events-book"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-sm font-semibold text-surface shadow-md hover:bg-primary-hover active:bg-primary-pressed transition-all hover:gap-3"
            >
              <span>Explore All Events &amp; Ceremonies</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {modalState && activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalState.event.title}
          onClick={handleCloseModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] max-w-5xl w-full overflow-hidden rounded-2xl bg-surface p-4 sm:p-6 shadow-2xl flex flex-col"
          >
            {/* Top Bar with Title and Close */}
            <div className="flex items-center justify-between pb-3 border-b border-border mb-3">
              <div>
                <p className="text-xs font-semibold text-accent uppercase tracking-wider">
                  {modalState.event.badge} · Photo {modalState.photoIndex + 1} of{" "}
                  {modalState.event.images.length}
                </p>
                <h4 className="text-sm sm:text-base font-bold text-heading truncate max-w-xl">
                  {modalState.event.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Close modal"
                className="rounded-full bg-surface-dark/10 p-2 text-heading hover:bg-surface-dark hover:text-white transition-colors"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Modal Image with Left/Right Arrows */}
            <div className="relative h-[65vh] w-full overflow-hidden rounded-xl bg-surface-dark/5">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                className="object-contain"
                sizes="90vw"
                priority
              />

              {modalState.event.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handleModalPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 size-10 rounded-full bg-surface/90 text-heading hover:bg-surface hover:text-primary shadow-lg flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
                  >
                    <ChevronLeft className="size-6" />
                  </button>
                  <button
                    type="button"
                    onClick={handleModalNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 size-10 rounded-full bg-surface/90 text-heading hover:bg-surface hover:text-primary shadow-lg flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
                  >
                    <ChevronRight className="size-6" />
                  </button>
                </>
              )}
            </div>

            {/* Caption */}
            <div className="mt-3 text-center">
              <p className="text-xs sm:text-sm text-body">
                {activePhoto.alt}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
