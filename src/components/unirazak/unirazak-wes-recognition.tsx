"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, FileText, Globe, X, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";

type ReportItem = {
  title: string;
  subtitle: string;
  imageSrc: string;
  pdfSrc?: string;
  badge: string;
  description: string;
  aspect: string;
};

const WES_REPORTS: ReportItem[] = [
  {
    title: "WES Evaluation Report – Bachelor of Accounting (BAcc)",
    subtitle: "Universiti Tun Abdul Razak (UNIRAZAK)",
    imageSrc: "/images/UniRazak Accreditation/WES Report BAcc 1.png",
    pdfSrc: "/images/UniRazak Accreditation/WES Report BAcc 1.pdf",
    badge: "U.S. Bachelor's Degree Equivalency",
    description:
      "Official World Education Services (WES) credential evaluation verifying the UniRazak Bachelor of Accounting as equivalent to a bachelor's degree from a regionally accredited institution in the United States.",
    aspect: "aspect-[3/4]",
  },
  {
    title: "WES Evaluation Report – Master of Business Administration (MBA)",
    subtitle: "Universiti Tun Abdul Razak (UNIRAZAK)",
    imageSrc: "/images/UniRazak Accreditation/WES Report MBA.jpeg",
    badge: "U.S. / Canada Evaluation Standard",
    description:
      "Official World Education Services (WES) credential evaluation report authenticating the UniRazak Master of Business Administration (MBA) for global academic and professional recognition.",
    aspect: "aspect-[3/4]",
  },
];

const WES_WEBSITE_SCREENSHOTS = [
  {
    title: "WES Required Documents & University Verification Criteria",
    imageSrc: "/images/UniRazak Accreditation/we_ss.jpeg",
    alt: "WES required documents criteria for UniRazak degrees",
  },
];

export default function UnirazakWesRecognition() {
  const [selectedImage, setSelectedImage] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    if (!selectedImage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage]);

  return (
    <section aria-labelledby="wes-recognition-heading" className="py-12 sm:py-16 border-b border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Main Section Header */}
        <div className="text-center max-w-4xl mx-auto">


          <h2
            id="wes-recognition-heading"
            className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl text-balance"
          >
            UniRazak Degree Recognized Globally by World Education Services WES (Canada/USA)
          </h2>

          {/* remove the paragraph to keep simple and clean */}
        </div>

        {/* WES Evaluation Reports Grid */}
        <div>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-heading">
                Official WES Evaluation Reports
              </h3>
              <p className="text-xs sm:text-sm text-body">
                Verified WES credential assessment certificates for UniRazak programmes.
              </p>
            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {WES_REPORTS.map((report, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-3xl border border-border bg-surface-alt p-6 sm:p-8 shadow-xs hover:border-primary/40 transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 border border-accent/20 px-3 py-1 text-xs font-semibold text-accent">
                      {report.badge}
                    </span>
                    {report.pdfSrc && (
                      <a
                        href={report.pdfSrc}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-hover"
                      >
                        <FileText className="size-3.5" />
                        <span>View PDF</span>
                      </a>
                    )}
                  </div>

                  <h4 className="font-display text-lg font-bold text-heading">
                    {report.title}
                  </h4>
                  <p className="text-xs font-medium text-muted mb-4">
                    {report.subtitle}
                  </p>

                  {/* Image Card */}
                  <figure
                    onClick={() => setSelectedImage({ src: report.imageSrc, title: report.title })}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedImage({ src: report.imageSrc, title: report.title });
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`View ${report.title}`}
                    className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-all duration-300 hover:shadow-md hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <div className={cn("relative w-full overflow-hidden bg-surface-dark/5", report.aspect)}>
                      <Image
                        src={report.imageSrc}
                        alt={report.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-contain p-2 transition-transform duration-300 group-hover:scale-102"
                      />
                      <div
                        className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        aria-hidden="true"
                      >
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 text-xs font-semibold text-heading shadow">
                          <ZoomIn className="size-3.5 text-primary" /> Click to Expand
                        </span>
                      </div>
                    </div>
                  </figure>

                  <p className="mt-4 text-xs sm:text-sm text-body leading-relaxed">
                    {report.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* WES Website Recognition & Reference Section */}
        <div className="rounded-3xl border border-border bg-surface-alt p-6 sm:p-10 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-border">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <Globe className="size-4.5 text-primary" />
                <span className="text-xs font-bold uppercase tracking-wider text-accent">
                  Official WES Portal
                </span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-heading">
                You may refer to this website: WES Recognition
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-body">
                Check required academic documents and credential equivalency rules directly on the official World Education Services portal.
              </p>
            </div>

            <div className="shrink-0">
              <Link
                href="https://applications.wes.org/required-documents"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-xs sm:text-sm font-semibold text-surface shadow-xs hover:bg-primary-hover transition-colors"
              >
                <span>Visit WES Required Documents</span>
                <ExternalLink className="size-3.5" />
              </Link>
            </div>
          </div>

          {/* Website Screenshots Grid */}
          <div>
            <p className="text-xs font-semibold text-muted mb-4 uppercase tracking-wider">
              WES Portal Verification Screenshots
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-1 gap-6">
              {WES_WEBSITE_SCREENSHOTS.map((item, idx) => (
                <figure
                  key={idx}
                  onClick={() => setSelectedImage({ src: item.imageSrc, title: item.title })}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedImage({ src: item.imageSrc, title: item.title });
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`View ${item.title}`}
                  className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-all duration-300 hover:shadow-md hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-dark/5">
                    <Image
                      src={item.imageSrc}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-contain p-2 transition-transform duration-300 group-hover:scale-103"
                    />
                    <div
                      className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      aria-hidden="true"
                    >
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-heading shadow">
                        <ZoomIn className="size-3.5 text-primary" /> View Screenshot
                      </span>
                    </div>
                  </div>
                  <figcaption className="p-3 border-t border-border bg-surface text-center">
                    <p className="text-xs font-semibold text-heading truncate">
                      {item.title}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedImage.title}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] max-w-4xl w-full overflow-hidden rounded-2xl bg-surface p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                aria-label="Close"
                className="absolute right-3 top-3 z-10 rounded-full bg-surface-dark/70 p-2 text-white hover:bg-surface-dark transition-colors"
              >
                <X className="size-5" />
              </button>
              <div className="relative h-[74vh] w-full max-w-3xl mx-auto">
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  fill
                  className="object-contain"
                  sizes="90vw"
                  priority
                />
              </div>
              <div className="mt-3 border-t border-border pt-2 text-center">
                <h3 className="text-sm sm:text-base font-bold text-heading">
                  {selectedImage.title}
                </h3>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
