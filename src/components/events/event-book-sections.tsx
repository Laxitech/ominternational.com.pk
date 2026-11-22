"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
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
  description?: string;
  details?: string[];
  images: {
    src: string;
    alt: string;
  }[];
};

export const EVENTS: EventItem[] = [
  {
    id: "collab-unirazak-kl",
    title: "OM International Collaboration with Universiti Tun Abdul Razak at UniRazak Main Campus, Jalan Tun Razak, Kuala Lumpur, Malaysia",
    images: [
      {
        src: "/images/events-book/image1.jpeg",
        alt: "OM International Collaboration with Universiti Tun Abdul Razak at UniRazak Main Campus - Photo 1",
      },
      {
        src: "/images/events-book/image2.jpeg",
        alt: "OM International Collaboration with Universiti Tun Abdul Razak at UniRazak Main Campus - Photo 2",
      },
      {
        src: "/images/events-book/image3.jpeg",
        alt: "OM International Collaboration with Universiti Tun Abdul Razak at UniRazak Main Campus - Photo 3",
      },
      {
        src: "/images/events-book/image4.jpeg",
        alt: "OM International Collaboration with Universiti Tun Abdul Razak at UniRazak Main Campus - Photo 4",
      },
      {
        src: "/images/events-book/image5.jpeg",
        alt: "OM International Collaboration with Universiti Tun Abdul Razak at UniRazak Main Campus - Photo 5",
      },
    ],
  },
  {
    id: "unirazak-ceremony-pk",
    title: "UniRazak Malaysia Collaboration Ceremony in Pakistan in presence of His Excellency Mr. Mohammad Syafik Firdaus, CFO Dr. Firdaus Jamal and Marketing Head Mr. Asyraf and SKC CEO Mr. Faiz Ahmad",
    images: [
      {
        src: "/images/events-book/image6.jpeg",
        alt: "UniRazak Malaysia Collaboration Ceremony in Pakistan - Photo 1",
      },
      {
        src: "/images/events-book/image7.jpeg",
        alt: "UniRazak Malaysia Collaboration Ceremony in Pakistan - Photo 2",
      },
      {
        src: "/images/events-book/image8.jpeg",
        alt: "UniRazak Malaysia Collaboration Ceremony in Pakistan - Photo 3",
      },
      {
        src: "/images/events-book/image9.jpeg",
        alt: "UniRazak Malaysia Collaboration Ceremony in Pakistan - Photo 4",
      },
      {
        src: "/images/events-book/image10.jpeg",
        alt: "UniRazak Malaysia Collaboration Ceremony in Pakistan - Photo 5",
      },
      {
        src: "/images/events-book/image11.jpeg",
        alt: "UniRazak Malaysia Collaboration Ceremony in Pakistan - Photo 6",
      },
      {
        src: "/images/events-book/image12.jpeg",
        alt: "UniRazak Malaysia Collaboration Ceremony in Pakistan - Photo 7",
      },
    ],
  },
  {
    id: "qa-team-visit",
    title: "UniRazak Quality and Assurance Team Visit to OM International Pakistan",
    details: [
      "Registrar: Aini Juhaida Abu Samah",
      "Quality Assurance Head: Nur Anisliyana Che Ahmad",
      "Chief Finance Officer: Dr. Muhammad Firdaus Jamal”",
      "SKC CEO: Faiz Ahmed",
      "Education Director SKC: Dr Sarina Harun",
      "SAT Department Head: Salsabiila Binti Asry",
    ],
    images: [
      {
        src: "/images/events-book/image13.jpeg",
        alt: "UniRazak Quality and Assurance Team Visit - Photo 1",
      },
      {
        src: "/images/events-book/image14.jpeg",
        alt: "UniRazak Quality and Assurance Team Visit - Photo 2",
      },
      {
        src: "/images/events-book/image15.jpeg",
        alt: "UniRazak Quality and Assurance Team Visit - Photo 3",
      },
      {
        src: "/images/events-book/image16.jpeg",
        alt: "UniRazak Quality and Assurance Team Visit - Photo 4",
      },
      {
        src: "/images/events-book/image17.jpeg",
        alt: "UniRazak Quality and Assurance Team Visit - Photo 5",
      },
      {
        src: "/images/events-book/image18.jpeg",
        alt: "UniRazak Quality and Assurance Team Visit - Photo 6",
      },
      {
        src: "/images/events-book/image19.jpeg",
        alt: "UniRazak Quality and Assurance Team Visit - Photo 7",
      },
    ],
  },
  {
    id: "meeting-ambassador-ikram",
    title: "Meeting with Malaysian Ambassador Respected Sir Ikram Mohammad Ibrahim",
    images: [
      {
        src: "/images/events-book/image20.jpeg",
        alt: "Meeting with Malaysian Ambassador Respected Sir Ikram Mohammad Ibrahim",
      },
    ],
  },
  {
    id: "meeting-ambassador-azhar",
    title: "Meeting with Malaysian Ambassador Respected Sir H.E. Dato Mohammad Azhar Mazlan",
    images: [
      {
        src: "/images/events-book/image21.jpeg",
        alt: "Meeting with Malaysian Ambassador Respected Sir H.E. Dato Mohammad Azhar Mazlan - Photo 1",
      },
      {
        src: "/images/events-book/image22.jpeg",
        alt: "Meeting with Malaysian Ambassador Respected Sir H.E. Dato Mohammad Azhar Mazlan - Photo 2",
      },
      {
        src: "/images/events-book/image23.jpeg",
        alt: "Meeting with Malaysian Ambassador Respected Sir H.E. Dato Mohammad Azhar Mazlan - Photo 3",
      },
    ],
  },
  {
    id: "consulate-meeting-karachi",
    title: "Meeting at the Consulate General with Mr. Khairul Nazran Abd Rahman (Malaysian Consul General) Karachi",
    images: [
      {
        src: "/images/events-book/image24.jpeg",
        alt: "Meeting at the Consulate General with Mr. Khairul Nazran Abd Rahman Karachi - Photo 1",
      },
      {
        src: "/images/events-book/image25.jpeg",
        alt: "Meeting at the Consulate General with Mr. Khairul Nazran Abd Rahman Karachi - Photo 2",
      },
    ],
  },
  {
    id: "karachi-ceremony",
    title: "Opening Ceremony of OM International Karachi Facilitation Center in presence of Malaysian Consul General in Karachi, Mr. Khairul Nazran Abd Rahman",
    images: [
      {
        src: "/images/events-book/image26.jpeg",
        alt: "Opening Ceremony of OM International Karachi Facilitation Center - Photo 1",
      },
      {
        src: "/images/events-book/image27.jpeg",
        alt: "Opening Ceremony of OM International Karachi Facilitation Center - Photo 2",
      },
      {
        src: "/images/events-book/image28.jpeg",
        alt: "Opening Ceremony of OM International Karachi Facilitation Center - Photo 3",
      },
    ],
  },
  {
    id: "rawalpindi-ceremony",
    title: "Opening Ceremony of Rawalpindi Facilitation Center",
    images: [
      {
        src: "/images/events-book/image29.jpeg",
        alt: "Opening Ceremony of Rawalpindi Facilitation Center - Photo 1",
      },
      {
        src: "/images/events-book/image30.jpeg",
        alt: "Opening Ceremony of Rawalpindi Facilitation Center - Photo 2",
      },
      {
        src: "/images/events-book/image31.jpeg",
        alt: "Opening Ceremony of Rawalpindi Facilitation Center - Photo 3",
      },
      {
        src: "/images/events-book/image32.jpeg",
        alt: "Opening Ceremony of Rawalpindi Facilitation Center - Photo 4",
      },
    ],
  },
  {
    id: "lahore-ceremony",
    title: "Opening Ceremony of Lahore Facilitation Center",
    images: [
      {
        src: "/images/events-book/image33.jpeg",
        alt: "Opening Ceremony of Lahore Facilitation Center - Photo 1",
      },
      {
        src: "/images/events-book/image34.jpeg",
        alt: "Opening Ceremony of Lahore Facilitation Center - Photo 2",
      },
      {
        src: "/images/events-book/image35.jpeg",
        alt: "Opening Ceremony of Lahore Facilitation Center - Photo 3",
      },
      {
        src: "/images/events-book/image36.jpeg",
        alt: "Opening Ceremony of Lahore Facilitation Center - Photo 4",
      },
      {
        src: "/images/events-book/image37.jpeg",
        alt: "Opening Ceremony of Lahore Facilitation Center - Photo 5",
      },
      {
        src: "/images/events-book/image38.jpeg",
        alt: "Opening Ceremony of Lahore Facilitation Center - Photo 6",
      },
      {
        src: "/images/events-book/image39.jpeg",
        alt: "Opening Ceremony of Lahore Facilitation Center - Photo 7",
      },
      {
        src: "/images/events-book/image40.jpeg",
        alt: "Opening Ceremony of Lahore Facilitation Center - Photo 8",
      },
    ],
  },
  {
    id: "icmap-session",
    title: "OM International Career Pathway Session with ICMAP",
    images: [
      {
        src: "/images/events-book/image41.jpeg",
        alt: "OM International Career Pathway Session with ICMAP - Photo 1",
      },
      {
        src: "/images/events-book/image42.jpeg",
        alt: "OM International Career Pathway Session with ICMAP - Photo 2",
      },
      {
        src: "/images/events-book/image43.jpeg",
        alt: "OM International Career Pathway Session with ICMAP - Photo 3",
      },
    ],
  },
  {
    id: "news-mou-ceremonies",
    title: "News and Updates about OM International MOU Signing Ceremonies in Pakistan",
    images: [
      {
        src: "/images/events-book/image44.jpeg",
        alt: "News and Updates about OM International MOU Signing Ceremonies - Photo 1",
      },
      {
        src: "/images/events-book/image45.jpeg",
        alt: "News and Updates about OM International MOU Signing Ceremonies - Photo 2",
      },
      {
        src: "/images/events-book/image46.jpeg",
        alt: "News and Updates about OM International MOU Signing Ceremonies - Photo 3",
      },
      {
        src: "/images/events-book/image47.jpeg",
        alt: "News and Updates about OM International MOU Signing Ceremonies - Photo 4",
      },
      {
        src: "/images/events-book/image48.jpeg",
        alt: "News and Updates about OM International MOU Signing Ceremonies - Photo 5",
      },
      {
        src: "/images/events-book/image49.jpeg",
        alt: "News and Updates about OM International MOU Signing Ceremonies - Photo 6",
      },
      {
        src: "/images/events-book/image50.jpeg",
        alt: "News and Updates about OM International MOU Signing Ceremonies - Photo 7",
      },
      {
        src: "/images/events-book/image51.jpeg",
        alt: "News and Updates about OM International MOU Signing Ceremonies - Photo 8",
      },
      {
        src: "/images/events-book/image52.jpeg",
        alt: "News and Updates about OM International MOU Signing Ceremonies - Photo 9",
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
          {/* Horizontal Slide Track */}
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
                  priority={idx === 0 && event.id === "collab-unirazak-kl"}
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
          <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-heading leading-snug">
            {event.title}
          </h3>

          {event.description && (
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-body">
              {event.description}
            </p>
          )}

          {event.details && event.details.length > 0 && (
            <div className="mt-4 rounded-2xl bg-surface-alt/70 p-4 sm:p-5 border border-border/70">
              <p className="text-xs font-bold uppercase tracking-wider text-heading mb-2.5">
                UniRazak Team Members
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-body">
                {event.details.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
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
              Event Gallery
            </p>
            <h2
              id="events-book-heading"
              className="mt-3 text-balance font-display text-[clamp(2rem,5vw,3.25rem)] font-extrabold tracking-tight text-heading leading-[1.1]"
            >
              OM International Event gallery
            </h2>
            {showViewAllCta && (
              <div className="mt-6 flex justify-center">
                <Link
                  href="/events-book"
                  className="inline-flex items-center gap-2 rounded-xl border border-primary/25 bg-primary-subtle px-5 py-2.5 text-xs font-semibold text-primary hover:bg-primary hover:text-surface transition-all"
                >
                  <span>View Full Event Gallery</span>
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
              <div className="pr-4">
                <p className="text-xs font-semibold text-accent uppercase tracking-wider">
                  Photo {modalState.photoIndex + 1} of{" "}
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
                className="shrink-0 rounded-full bg-surface-dark/10 p-2 text-heading hover:bg-surface-dark hover:text-white transition-colors"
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
