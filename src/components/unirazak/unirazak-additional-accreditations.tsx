"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Download, ExternalLink, FileText, X, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";

type ImageModalState = {
  src: string;
  alt: string;
  title: string;
} | null;

const MQA_PDF_ATTACHMENTS = [
  {
    title: "Doctor of Philosophy MQA Certificate",
    imageSrc: "/images/UniRazak Accreditation/phd-mqa-page-1.png",
    pdfSrc: "/images/UniRazak Accreditation/Doctor-of-Philosophy MQA Certificate.pdf",
    alt: "Doctor of Philosophy MQA Certificate – First Page Preview",
    degreeLevel: "Doctor of Philosophy (PhD)",
  },
  {
    title: "Master MQA Certificate",
    imageSrc: "/images/UniRazak Accreditation/master-mqa-page-1.png",
    pdfSrc: "/images/UniRazak Accreditation/Master MQA Certificate.pdf",
    alt: "Master MQA Certificate – First Page Preview",
    degreeLevel: "Master's Degree",
  },
  {
    title: "Bachelor of Accounting MQA Accreditation Letter",
    imageSrc: "/images/UniRazak Accreditation/bachelor-mqa-page-1.png",
    pdfSrc: "/images/UniRazak Accreditation/Bachelor of Accounting MQA Accreditation Letter.pdf",
    alt: "Bachelor of Accounting MQA Accreditation Letter – First Page Preview",
    degreeLevel: "Bachelor of Accounting",
  },
];

const AGENCY_PAGES = [
  {
    title: "Attested Degree Scroll (Page 1) – MOFA & UAE Embassy Stamps",
    src: "/images/UniRazak Accreditation/agency/attested-degree-page-1.png",
    alt: "UniRazak Attested Degree Scroll Page 1 with MOFA & UAE Embassy Malaysia stamps",
    aspect: "aspect-[3/4]",
  },
  {
    title: "Attested Degree Document (Page 2)",
    src: "/images/UniRazak Accreditation/agency/attested-degree-page-2.png",
    alt: "UniRazak Attested Degree Document Page 2",
    aspect: "aspect-[3/4]",
  },
  {
    title: "Attested Degree Document (Page 3)",
    src: "/images/UniRazak Accreditation/agency/attested-degree-page-3.png",
    alt: "UniRazak Attested Degree Document Page 3",
    aspect: "aspect-[3/4]",
  },
  {
    title: "Attested Degree Document (Page 4)",
    src: "/images/UniRazak Accreditation/agency/attested-degree-page-4.png",
    alt: "UniRazak Attested Degree Document Page 4",
    aspect: "aspect-[3/4]",
  },
  {
    title: "Attested Degree Document (Page 5)",
    src: "/images/UniRazak Accreditation/agency/attested-degree-page-5.png",
    alt: "UniRazak Attested Degree Document Page 5",
    aspect: "aspect-[3/4]",
  },
  {
    title: "Attested Degree Document (Page 6)",
    src: "/images/UniRazak Accreditation/agency/attested-degree-page-6.png",
    alt: "UniRazak Attested Degree Document Page 6",
    aspect: "aspect-[3/4]",
  },
  {
    title: "Attested Degree Document (Page 7)",
    src: "/images/UniRazak Accreditation/agency/attested-degree-page-7.png",
    alt: "UniRazak Attested Degree Document Page 7",
    aspect: "aspect-[3/4]",
  },
  {
    title: "Attested Degree Document (Page 8)",
    src: "/images/UniRazak Accreditation/agency/attested-degree-page-8.png",
    alt: "UniRazak Attested Degree Document Page 8",
    aspect: "aspect-[3/4]",
  },
];

export default function UnirazakAdditionalAccreditations() {
  const [selectedImage, setSelectedImage] = useState<ImageModalState>(null);

  useEffect(() => {
    if (!selectedImage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage]);

  return (
    <div className="divide-y divide-border bg-surface">
      {/* 1. Recognized Globally by Comparative Education Services (Canada) */}
      <section aria-labelledby="ces-heading" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <h2
              id="ces-heading"
              className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl"
            >
              Recognized Globally by Comparative Education Services (Canada)
            </h2>
          </div>

          <div className="flex justify-center">
            <figure
              onClick={() =>
                setSelectedImage({
                  src: "/images/UniRazak Accreditation/CES.png",
                  alt: "Comparative Education Services (CES Canada) Evaluation Report",
                  title: "Comparative Education Services (Canada) Evaluation Report",
                })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedImage({
                    src: "/images/UniRazak Accreditation/CES.png",
                    alt: "Comparative Education Services (CES Canada) Evaluation Report",
                    title: "Comparative Education Services (Canada) Evaluation Report",
                  });
                }
              }}
              tabIndex={0}
              role="button"
              aria-label="View Comparative Education Services (Canada) evaluation report"
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface-alt shadow-xs transition-all duration-300 hover:shadow-lg hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary max-w-md w-full"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-dark/5">
                <Image
                  src="/images/UniRazak Accreditation/CES.png"
                  alt="Comparative Education Services (CES Canada) Evaluation Report"
                  fill
                  sizes="(max-width: 640px) 100vw, 450px"
                  className="object-contain p-3 transition-transform duration-300 group-hover:scale-102"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 text-xs font-semibold text-heading shadow">
                    <ZoomIn className="size-3.5 text-primary" /> View Full Report
                  </span>
                </div>
              </div>
              <figcaption className="p-3 text-center border-t border-border bg-surface">
                <p className="text-xs sm:text-sm font-semibold text-heading">
                  CES (Canada) Evaluation Report
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. Recognized Globally by NASBA UK/USA */}
      <section aria-labelledby="nasba-heading" className="py-12 sm:py-16 bg-surface-alt">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <h2
              id="nasba-heading"
              className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl"
            >
              Recognized Globally by NASBA UK/USA
            </h2>
        
          </div>

          <div className="flex justify-center">
            <figure
              onClick={() =>
                setSelectedImage({
                  src: "/images/UniRazak Accreditation/nasba-report-page-1.png",
                  alt: "NASBA USA Report – Overall Equivalency Statement",
                  title: "NASBA USA Report – Overall Equivalency Statement",
                })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedImage({
                    src: "/images/UniRazak Accreditation/nasba-report-page-1.png",
                    alt: "NASBA USA Report – Overall Equivalency Statement",
                    title: "NASBA USA Report – Overall Equivalency Statement",
                  });
                }
              }}
              tabIndex={0}
              role="button"
              aria-label="View NASBA USA Report Preview"
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-all duration-300 hover:shadow-lg hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary max-w-md w-full"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-dark/5">
                <Image
                  src="/images/UniRazak Accreditation/nasba-report-page-1.png"
                  alt="NASBA USA Report Preview"
                  fill
                  sizes="(max-width: 640px) 100vw, 450px"
                  className="object-contain p-3 transition-transform duration-300 group-hover:scale-102"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 text-xs font-semibold text-heading shadow">
                    <ZoomIn className="size-3.5 text-primary" /> View Report
                  </span>
                </div>
              </div>
              <figcaption className="p-3 text-center border-t border-border bg-surface">
                <p className="text-xs sm:text-sm font-semibold text-heading">
                  NASBA USA Report
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 3. UniRazak Malaysian Qualification Agency (MQA) and Ministry of Foreign Affairs Malaysia (MOHE) and UAE Embassy attested Degrees Copies */}
      <section aria-labelledby="agency-heading" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-12">
            <h2
              id="agency-heading"
              className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl text-balance"
            >
              UniRazak Malaysian Qualification Agency (MQA) and Ministry of Foreign Affairs Malaysia (MOHE) and UAE Embassy attested Degrees Copies
            </h2>

            <div className="mt-4 flex justify-center">
              <a
                href="/images/UniRazak Accreditation/agency/UniRazak Attested Degree from MOHE_MQA_MOFA & UAE Embassy Malaysia.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-xs sm:text-sm font-semibold text-surface shadow-xs hover:bg-primary-hover transition-colors"
              >
                <FileText className="size-4" />
                <span>View Full Attested Degree Document (PDF)</span>
                <Download className="size-3.5" />
              </a>
            </div>
          </div>

          {/* Agency Files Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {AGENCY_PAGES.map((item, idx) => (
              <figure
                key={idx}
                onClick={() =>
                  setSelectedImage({
                    src: item.src,
                    alt: item.alt,
                    title: item.title,
                  })
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedImage({
                      src: item.src,
                      alt: item.alt,
                      title: item.title,
                    });
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View ${item.title}`}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface-alt shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <div className={cn("relative w-full overflow-hidden bg-surface-dark/5", item.aspect)}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain p-2 transition-transform duration-300 group-hover:scale-102"
                  />
                  <div
                    className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-heading shadow">
                      <ZoomIn className="size-3.5 text-primary" /> View
                    </span>
                  </div>
                </div>
                <figcaption className="p-3 border-t border-border bg-surface text-center">
                  <p className="text-xs font-semibold text-heading line-clamp-2">
                    {item.title}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 3A. Ministry of Foreign Affairs Malaysia (MOHE) */}
      {/* <section aria-labelledby="mofa-malaysia-heading" className="py-12 sm:py-16 bg-surface-alt">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-10">
            <h2
              id="mofa-malaysia-heading"
              className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl text-balance"
            >
              Ministry of Foreign Affairs Malaysia (MOHE)
            </h2>
          </div>

          <div className="flex justify-center">
            <figure
              onClick={() =>
                setSelectedImage({
                  src: "/images/UniRazak Accreditation/agency/MQA.jpg",
                  alt: "Ministry of Foreign Affairs Malaysia (MOHE) Endorsement",
                  title: "Ministry of Foreign Affairs Malaysia (MOHE)",
                })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedImage({
                    src: "/images/UniRazak Accreditation/agency/MQA.jpg",
                    alt: "Ministry of Foreign Affairs Malaysia (MOHE) Endorsement",
                    title: "Ministry of Foreign Affairs Malaysia (MOHE)",
                  });
                }
              }}
              tabIndex={0}
              role="button"
              aria-label="View Ministry of Foreign Affairs Malaysia (MOHE) document"
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-all duration-300 hover:shadow-lg hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary max-w-2xl w-full"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-dark/5">
                <Image
                  src="/images/UniRazak Accreditation/agency/MQA.jpg"
                  alt="Ministry of Foreign Affairs Malaysia (MOHE)"
                  fill
                  sizes="(max-width: 640px) 100vw, 700px"
                  className="object-contain p-2 transition-transform duration-300 group-hover:scale-102"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 text-xs font-semibold text-heading shadow">
                    <ZoomIn className="size-3.5 text-primary" /> View Document
                  </span>
                </div>
              </div>
              <figcaption className="p-3 text-center border-t border-border bg-surface">
                <p className="text-xs sm:text-sm font-semibold text-heading">
                  Ministry of Foreign Affairs Malaysia (MOHE) Endorsement
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section> */}

      {/* 3B. UAE Embassy Attested Degrees & Ministry of Higher Education (MOHE) */}
      <section aria-labelledby="uae-embassy-mohe-heading" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-10">
            <h2
              id="uae-embassy-mohe-heading"
              className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl text-balance"
            >
              UAE Embassy Attested Degrees &amp; Ministry of Higher Education (MOHE)
            </h2>
          </div>

          <div className="flex justify-center">
            <figure
              onClick={() =>
                setSelectedImage({
                  src: "/images/UniRazak Accreditation/MOHE.jpg",
                  alt: "UAE Embassy Attested Degrees & Ministry of Higher Education (MOHE)",
                  title: "UAE Embassy Attested Degrees & Ministry of Higher Education (MOHE)",
                })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedImage({
                    src: "/images/UniRazak Accreditation/MOHE.jpg",
                    alt: "UAE Embassy Attested Degrees & Ministry of Higher Education (MOHE)",
                    title: "UAE Embassy Attested Degrees & Ministry of Higher Education (MOHE)",
                  });
                }
              }}
              tabIndex={0}
              role="button"
              aria-label="View UAE Embassy & MOHE document"
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface-alt shadow-xs transition-all duration-300 hover:shadow-lg hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary max-w-xl w-full"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-dark/5">
                <Image
                  src="/images/UniRazak Accreditation/MOHE.jpg"
                  alt="UAE Embassy Attested Degrees & Ministry of Higher Education (MOHE)"
                  fill
                  sizes="(max-width: 640px) 100vw, 600px"
                  className="object-contain p-2 transition-transform duration-300 group-hover:scale-102"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 text-xs font-semibold text-heading shadow">
                    <ZoomIn className="size-3.5 text-primary" /> View Document
                  </span>
                </div>
              </div>
              <figcaption className="p-3 text-center border-t border-border bg-surface">
                <p className="text-xs sm:text-sm font-semibold text-heading">
                  UAE Embassy &amp; Ministry of Higher Education (MOHE) Attestation
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 4. Bachelor/Master/PhD Accreditation letter from Malaysian Qualification Agency (MQA) */}
      <section aria-labelledby="mqa-degrees-heading" className="py-12 sm:py-16 bg-surface-alt">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-12">
            <h2
              id="mqa-degrees-heading"
              className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl text-balance"
            >
              Bachelor/Master/PhD Accreditation letter from Malaysian Qualification Agency (MQA)
            </h2>
          </div>

          {/* Three Cards with First Page Preview & Attached PDF Download */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {MQA_PDF_ATTACHMENTS.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-xs hover:border-primary/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center rounded-full bg-accent/10 border border-accent/20 px-2.5 py-0.5 text-xs font-semibold text-accent">
                      {item.degreeLevel}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold text-heading mb-3 min-h-[2.5rem] line-clamp-2">
                    {item.title}
                  </h3>

                  {/* First page preview image */}
                  <figure
                    onClick={() =>
                      setSelectedImage({
                        src: item.imageSrc,
                        alt: item.alt,
                        title: item.title,
                      })
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedImage({
                          src: item.imageSrc,
                          alt: item.alt,
                          title: item.title,
                        });
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`View ${item.title} first page`}
                    className="group relative cursor-pointer overflow-hidden rounded-xl border border-border bg-surface-alt shadow-xs transition-all duration-300 hover:shadow-md hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-dark/5">
                      <Image
                        src={item.imageSrc}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-contain p-2 transition-transform duration-300 group-hover:scale-102"
                      />
                      <div
                        className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        aria-hidden="true"
                      >
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-heading shadow">
                          <ZoomIn className="size-3.5 text-primary" /> View Page 1
                        </span>
                      </div>
                    </div>
                  </figure>
                </div>

               
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. University Tun Abdul Razak Malaysia Link on UNESCO and World Higher Education Database (WHED) */}
      <section aria-labelledby="unesco-heading" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-10">
            <h2
              id="unesco-heading"
              className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl text-balance"
            >
              University Tun Abdul Razak Malaysia Link on UNESCO and World Higher Education Database (WHED)
            </h2>

            <div className="mt-4 flex justify-center">
              <Link
                href="https://www.whed.net/institutions/IAU-019957"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-xs sm:text-sm font-semibold text-surface shadow-xs hover:bg-primary-hover transition-colors"
              >
                <span>View on UNESCO / WHED Portal</span>
                <ExternalLink className="size-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex justify-center">
            <figure
              onClick={() =>
                setSelectedImage({
                  src: "/images/UniRazak Accreditation/Mqa.jpeg",
                  alt: "University Tun Abdul Razak Malaysia on UNESCO and WHED",
                  title: "University Tun Abdul Razak Malaysia on UNESCO and WHED",
                })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedImage({
                    src: "/images/UniRazak Accreditation/UNESCO.jpg",
                    alt: "University Tun Abdul Razak Malaysia on UNESCO and WHED",
                    title: "University Tun Abdul Razak Malaysia on UNESCO and WHED",
                  });
                }
              }}
              tabIndex={0}
              role="button"
              aria-label="View UNESCO and WHED listing screenshot"
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface-alt shadow-xs transition-all duration-300 hover:shadow-lg hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary max-w-2xl w-full"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface-dark/5">
                <Image
                  src="/images/UniRazak Accreditation/f27b7118-e061-4b0e-b860-4075a753bc00_unseco.jpeg"
                  alt="University Tun Abdul Razak Malaysia on UNESCO and WHED"
                  fill
                  sizes="(max-width: 640px) 100vw, 700px"
                  className="object-contain p-2 transition-transform duration-300 group-hover:scale-102"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 text-xs font-semibold text-heading shadow">
                    <ZoomIn className="size-3.5 text-primary" /> View Screenshot
                  </span>
                </div>
              </div>
              <figcaption className="p-3 text-center border-t border-border bg-surface">
                <p className="text-xs sm:text-sm font-semibold text-heading">
                  UNESCO &amp; World Higher Education Database (WHED) Listing – IAU-019957
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 6. Link of Universiti Tun Abdul Razak (UniRazak) on Malaysian Qualification Agency (MQA) (Malaysian Higher Education Commission) website */}
      <section aria-labelledby="mqa-web-heading" className="py-12 sm:py-16 bg-surface-alt">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-10">
            <h2
              id="mqa-web-heading"
              className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl text-balance"
            >
              Link of Universiti Tun Abdul Razak (UniRazak) on Malaysian Qualification Agency (MQA) (Malaysian Higher Education Commission) website
            </h2>

            <div className="mt-4 flex justify-center">
              <Link
                href="https://www2.mqa.gov.my/mqr/english/eakrKPList.cfm?IDAkrIPTS=444"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-xs sm:text-sm font-semibold text-surface shadow-xs hover:bg-primary-hover transition-colors"
              >
                <span>View on MQA / MQR Portal</span>
                <ExternalLink className="size-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex justify-center">
            <figure
              onClick={() =>
                setSelectedImage({
                  src: "/images/UniRazak Accreditation/MQA.jpg",
                  alt: "Universiti Tun Abdul Razak (UniRazak) on Malaysian Qualification Agency (MQA) website",
                  title: "Universiti Tun Abdul Razak (UniRazak) on Malaysian Qualification Agency (MQA) (Malaysian Higher Education Commission) website",
                })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedImage({
                    src: "/images/UniRazak Accreditation/MQA.jpg",
                    alt: "Universiti Tun Abdul Razak (UniRazak) on Malaysian Qualification Agency (MQA) website",
                    title: "Universiti Tun Abdul Razak (UniRazak) on Malaysian Qualification Agency (MQA) (Malaysian Higher Education Commission) website",
                  });
                }
              }}
              tabIndex={0}
              role="button"
              aria-label="View MQA portal listing screenshot"
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-all duration-300 hover:shadow-lg hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary max-w-2xl w-full"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-dark/5">
                <Image
                  src="/images/UniRazak Accreditation/Mqa.jpeg"
                  alt="Universiti Tun Abdul Razak (UniRazak) on Malaysian Qualification Agency (MQA) website"
                  fill
                  sizes="(max-width: 640px) 100vw, 700px"
                  className="object-contain p-2 transition-transform duration-300 group-hover:scale-102"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 text-xs font-semibold text-heading shadow">
                    <ZoomIn className="size-3.5 text-primary" /> View Screenshot
                  </span>
                </div>
              </div>
              <figcaption className="p-3 text-center border-t border-border bg-surface">
                <p className="text-xs sm:text-sm font-semibold text-heading">
                  Malaysian Qualifications Register (MQR) – Universiti Tun Abdul Razak Listing
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 7. ACCA Recognition (UK International Recognition)/ Bachelor in Accounting (Honours) 2026 - Exemptions Certificate */}
      <section aria-labelledby="acca-heading" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-10">
            <h2
              id="acca-heading"
              className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl text-balance"
            >
              ACCA Recognition (UK International Recognition)/ Bachelor in Accounting (Honours) 2026 - Exemptions Certificate
            </h2>
            <div className="mt-4 flex justify-center">
              <a
                href="/images/UniRazak Accreditation/ACCA.jpeg"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-xs sm:text-sm font-semibold text-surface shadow-xs hover:bg-primary-hover transition-colors"
              >
                <span>View Full Certificate (JPEG)</span>
                <ExternalLink className="size-3.5" />
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <figure
              onClick={() =>
                setSelectedImage({
                  src: "/images/UniRazak Accreditation/ACCA.jpeg",
                  alt: "ACCA Recognition / Bachelor in Accounting (Honours) 2026 - Exemptions Certificate",
                  title: "ACCA Recognition (UK International Recognition)/ Bachelor in Accounting (Honours) 2026 - Exemptions Certificate",
                })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedImage({
                    src: "/images/UniRazak Accreditation/ACCA.jpeg",
                    alt: "ACCA Recognition / Bachelor in Accounting (Honours) 2026 - Exemptions Certificate",
                    title: "ACCA Recognition (UK International Recognition)/ Bachelor in Accounting (Honours) 2026 - Exemptions Certificate",
                  });
                }
              }}
              tabIndex={0}
              role="button"
              aria-label="View ACCA exemptions certificate"
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface-alt shadow-xs transition-all duration-300 hover:shadow-lg hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary max-w-lg w-full"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-dark/5">
                <Image
                  src="/images/UniRazak Accreditation/ACCA.jpeg"
                  alt="ACCA Recognition (UK International Recognition) - Bachelor in Accounting (Honours) 2026 Exemptions Certificate"
                  fill
                  sizes="(max-width: 640px) 100vw, 550px"
                  className="object-contain p-2 transition-transform duration-300 group-hover:scale-102"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 text-xs font-semibold text-heading shadow">
                    <ZoomIn className="size-3.5 text-primary" /> View Full Certificate
                  </span>
                </div>
              </div>
              <figcaption className="p-3 text-center border-t border-border bg-surface">
                <p className="text-xs sm:text-sm font-semibold text-heading">
                  ACCA Exemptions Certificate – Bachelor in Accounting (Honours)
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 8. UNIRAZAK is a lifetime member of Malaysian Higher Education Institutions ASEAN Quality Assurance Network (AQAN)/(MyQAN) */}
      <section aria-labelledby="myqan-heading" className="py-12 sm:py-16 bg-surface-alt">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-10">
            <h2
              id="myqan-heading"
              className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl text-balance"
            >
              UNIRAZAK is a lifetime member of Malaysian Higher Education Institutions ASEAN Quality Assurance Network (AQAN)/(MyQAN)
            </h2>

            <div className="mt-4 flex justify-center">
              <Link
                href="https://www.myqan.org/registered-members/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-xs sm:text-sm font-semibold text-surface shadow-xs hover:bg-primary-hover transition-colors"
              >
                <span>Registered Members – MyQAN</span>
                <ExternalLink className="size-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex justify-center">
            <figure
              onClick={() =>
                setSelectedImage({
                  src: "/images/UniRazak Accreditation/MyQAN.png",
                  alt: "UNIRAZAK is a lifetime member of Malaysian Higher Education Institutions ASEAN Quality Assurance Network (AQAN)/(MyQAN)",
                  title: "UNIRAZAK is a lifetime member of Malaysian Higher Education Institutions ASEAN Quality Assurance Network (AQAN)/(MyQAN)",
                })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedImage({
                    src: "/images/UniRazak Accreditation/MyQAN.png",
                    alt: "UNIRAZAK is a lifetime member of Malaysian Higher Education Institutions ASEAN Quality Assurance Network (AQAN)/(MyQAN)",
                    title: "UNIRAZAK is a lifetime member of Malaysian Higher Education Institutions ASEAN Quality Assurance Network (AQAN)/(MyQAN)",
                  });
                }
              }}
              tabIndex={0}
              role="button"
              aria-label="View MyQAN registered members listing"
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-all duration-300 hover:shadow-lg hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary max-w-2xl w-full"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-dark/5">
                <Image
                  src="/images/UniRazak Accreditation/MyQAN.png"
                  alt="UNIRAZAK is a lifetime member of Malaysian Higher Education Institutions ASEAN Quality Assurance Network (AQAN)/(MyQAN)"
                  fill
                  sizes="(max-width: 640px) 100vw, 700px"
                  className="object-contain p-2 transition-transform duration-300 group-hover:scale-102"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 text-xs font-semibold text-heading shadow">
                    <ZoomIn className="size-3.5 text-primary" /> View Screenshot
                  </span>
                </div>
              </div>
              <figcaption className="p-3 text-center border-t border-border bg-surface">
                <p className="text-xs sm:text-sm font-semibold text-heading">
                  MyQAN Lifetime Member – Universiti Tun Abdul Razak (UNIRAZAK)
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 9. UniRazak Degree Recognition in the United Arab Emirates (UAE) from Ministry of Higher Education (MOHE UAE), in Special Collaboration with TCG Group UAE */}
      <section aria-labelledby="uae-mohe-tcg-heading" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-10">
            <h2
              id="uae-mohe-tcg-heading"
              className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl text-balance"
            >
              UniRazak Degree Recognition in the United Arab Emirates (UAE) from Ministry of Higher Education (MOHE UAE), in Special Collaboration with TCG Group UAE
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* TCG Pic */}
            <figure
              onClick={() =>
                setSelectedImage({
                  src: "/images/UniRazak Accreditation/TCG pic.jpg",
                  alt: "Special Collaboration with TCG Group UAE",
                  title: "Special Collaboration with TCG Group UAE",
                })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedImage({
                    src: "/images/UniRazak Accreditation/TCG pic.jpg",
                    alt: "Special Collaboration with TCG Group UAE",
                    title: "Special Collaboration with TCG Group UAE",
                  });
                }
              }}
              tabIndex={0}
              role="button"
              aria-label="View TCG Group UAE collaboration document"
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface-alt shadow-xs transition-all duration-300 hover:shadow-lg hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-dark/5">
                <Image
                  src="/images/UniRazak Accreditation/TCG pic.jpg"
                  alt="Special Collaboration with TCG Group UAE"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain p-2 transition-transform duration-300 group-hover:scale-102"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 text-xs font-semibold text-heading shadow">
                    <ZoomIn className="size-3.5 text-primary" /> View Image
                  </span>
                </div>
              </div>
              <figcaption className="p-3 text-center border-t border-border bg-surface">
                <p className="text-xs sm:text-sm font-semibold text-heading">
                  TCG Group UAE Special Collaboration
                </p>
              </figcaption>
            </figure>

            {/* UAE MOHE */}
            <figure
              onClick={() =>
                setSelectedImage({
                  src: "/images/UniRazak Accreditation/UAE MOHE.jpg",
                  alt: "UAE Ministry of Higher Education (MOHE UAE) Recognition",
                  title: "UAE Ministry of Higher Education (MOHE UAE) Recognition",
                })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedImage({
                    src: "/images/UniRazak Accreditation/UAE MOHE.jpg",
                    alt: "UAE Ministry of Higher Education (MOHE UAE) Recognition",
                    title: "UAE Ministry of Higher Education (MOHE UAE) Recognition",
                  });
                }
              }}
              tabIndex={0}
              role="button"
              aria-label="View UAE MOHE recognition document"
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface-alt shadow-xs transition-all duration-300 hover:shadow-lg hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-dark/5">
                <Image
                  src="/images/UniRazak Accreditation/UAE MOHE.jpg"
                  alt="UAE Ministry of Higher Education (MOHE UAE) Recognition"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain p-2 transition-transform duration-300 group-hover:scale-102"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 text-xs font-semibold text-heading shadow">
                    <ZoomIn className="size-3.5 text-primary" /> View Image
                  </span>
                </div>
              </div>
              <figcaption className="p-3 text-center border-t border-border bg-surface">
                <p className="text-xs sm:text-sm font-semibold text-heading">
                  Ministry of Higher Education (MOHE UAE) Recognition
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 10. SETARA AWARD (UniRazak Malaysia) – Best Five Star University */}
      <section aria-labelledby="setara-heading" className="py-12 sm:py-16 bg-surface-alt">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-12">
            <h2
              id="setara-heading"
              className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl text-balance"
            >
              SETARA AWARD (UniRazak Malaysia) – Best Five Star University
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Document 1: SETARA 2019 (1).pdf */}
            <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-xs hover:border-primary/40 hover:shadow-md transition-all">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <FileText className="size-6" />
                  </div>
                  <span className="inline-flex items-center rounded-full bg-accent/10 border border-accent/20 px-2.5 py-0.5 text-xs font-semibold text-accent">
                    Official PDF Document
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-heading mb-2">
                  SETARA 2019 (1).pdf
                </h3>
                <p className="text-sm text-body mb-6">
                  Official Malaysian SETARA rating certificate recognizing Universiti Tun Abdul Razak as a 5-Star institution.
                </p>
              </div>

              <div className="pt-4 border-t border-border flex flex-col sm:flex-row gap-3">
                <a
                  href="/images/UniRazak Accreditation/SETARA 2019 (1).pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs sm:text-sm font-semibold text-surface shadow-xs hover:bg-primary-hover transition-colors"
                >
                  <FileText className="size-4" />
                  <span>View PDF</span>
                  <ExternalLink className="size-3.5" />
                </a>
              
              </div>
            </div>

            {/* Document 2: SETARA Award UniRazak.pdf */}
            <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-xs hover:border-primary/40 hover:shadow-md transition-all">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <FileText className="size-6" />
                  </div>
                  <span className="inline-flex items-center rounded-full bg-accent/10 border border-accent/20 px-2.5 py-0.5 text-xs font-semibold text-accent">
                    Official PDF Document
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-heading mb-2">
                  SETARA Award UniRazak.pdf
                </h3>
                <p className="text-sm text-body mb-6">
                  UniRazak 5-Star Best University SETARA award certificate issued by the Ministry of Higher Education Malaysia.
                </p>
              </div>

              <div className="pt-4 border-t border-border flex flex-col sm:flex-row gap-3">
                <a
                  href="/images/UniRazak Accreditation/SETARA Award UniRazak.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs sm:text-sm font-semibold text-surface shadow-xs hover:bg-primary-hover transition-colors"
                >
                  <FileText className="size-4" />
                  <span>View PDF</span>
                  <ExternalLink className="size-3.5" />
                </a>
              
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. UniRazak Online Best E-learning Management System Award */}
      <section aria-labelledby="lms-award-heading" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-10">
            <h2
              id="lms-award-heading"
              className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl text-balance"
            >
              UniRazak Online Best E-learning Management System Award
            </h2>

         
          </div>

          <div className="flex justify-center">
            <figure
              onClick={() =>
                setSelectedImage({
                  src: "/images/UniRazak Accreditation/best-lms-award-1.png",
                  alt: "Best LMS System Award IUEC Certificate 2022",
                  title: "Best LMS System Award IUEC Certificate 2022",
                })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedImage({
                    src: "/images/UniRazak Accreditation/best-lms-award-1.png",
                    alt: "Best LMS System Award IUEC Certificate 2022",
                    title: "Best LMS System Award IUEC Certificate 2022",
                  });
                }
              }}
              tabIndex={0}
              role="button"
              aria-label="View Best LMS System Award IUEC Certificate 2022"
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface-alt shadow-xs transition-all duration-300 hover:shadow-lg hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary max-w-md w-full"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-dark/5">
                <Image
                  src="/images/UniRazak Accreditation/best-lms-award-1.png"
                  alt="Best LMS System Award IUEC Certificate 2022"
                  fill
                  sizes="(max-width: 640px) 100vw, 450px"
                  className="object-contain p-3 transition-transform duration-300 group-hover:scale-102"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 text-xs font-semibold text-heading shadow">
                    <ZoomIn className="size-3.5 text-primary" /> View Certificate
                  </span>
                </div>
              </div>
              <figcaption className="p-3 text-center border-t border-border bg-surface">
                <p className="text-xs sm:text-sm font-semibold text-heading">
                  Best LMS System Award IUEC Certificate 2022
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 12. Several other Recognitions and Awards */}
      <section aria-labelledby="other-awards-heading" className="py-12 sm:py-16 bg-surface-alt">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-10">
            <h2
              id="other-awards-heading"
              className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl text-balance"
            >
              Several other Recognitions and Awards
            </h2>

            <div className="mt-4 flex justify-center">
              <a
                href="/images/UniRazak Accreditation/other awrads.jpg"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-xs sm:text-sm font-semibold text-surface shadow-xs hover:bg-primary-hover transition-colors"
              >
                <span>View Full Image</span>
                <ExternalLink className="size-3.5" />
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <figure
              onClick={() =>
                setSelectedImage({
                  src: "/images/UniRazak Accreditation/other awrads.jpg",
                  alt: "Several other Recognitions and Awards",
                  title: "Several other Recognitions and Awards",
                })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedImage({
                    src: "/images/UniRazak Accreditation/other awrads.jpg",
                    alt: "Several other Recognitions and Awards",
                    title: "Several other Recognitions and Awards",
                  });
                }
              }}
              tabIndex={0}
              role="button"
              aria-label="View Several other Recognitions and Awards"
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-all duration-300 hover:shadow-lg hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary max-w-2xl w-full"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-dark/5">
                <Image
                  src="/images/UniRazak Accreditation/other awrads.jpg"
                  alt="Several other Recognitions and Awards"
                  fill
                  sizes="(max-width: 640px) 100vw, 700px"
                  className="object-contain p-3 transition-transform duration-300 group-hover:scale-102"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 text-xs font-semibold text-heading shadow">
                    <ZoomIn className="size-3.5 text-primary" /> View Image
                  </span>
                </div>
              </div>
              <figcaption className="p-3 text-center border-t border-border bg-surface">
                <p className="text-xs sm:text-sm font-semibold text-heading">
                  UniRazak Institutional Recognitions and Awards
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 13. About UNIRAZAK, Board of Directors (BOD) & Departments/Schools */}
      <section aria-labelledby="about-unirazak-heading" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Ownership Banner */}
          <div className="text-center max-w-4xl mx-auto mb-12">
            <h2
              id="about-unirazak-heading"
              className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl text-balance mb-6"
            >
              About Universiti Tun Abdul Razak (UNIRAZAK)
            </h2>

            <div className="rounded-2xl border border-primary/25 bg-primary/5 p-6 sm:p-8 text-center shadow-xs">
              <p className="text-base sm:text-lg font-medium text-heading leading-relaxed text-balance">
                UNIRAZAK is wholly-owned by the Malaysian State-Owned Investment company{" "}
                <span className="font-bold text-primary">“Permodalan Nasional Berhad (PNB)”</span>, which is the largest Sovereign Fund Management Company of Malaysia.
              </p>
            </div>
          </div>

          {/* Board of Directors Sub-heading */}
          <div className="max-w-5xl mx-auto mb-16">
            <div className="text-center mb-8">
              <h3 className="font-display text-xl font-bold tracking-tight text-heading sm:text-2xl lg:text-3xl">
                UniRazak Board Of Directors (BOD)
              </h3>
            </div>

            {/* Top Leadership Cards (Chairman & Vice Chancellor) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 max-w-3xl mx-auto">
              {/* Chairman and Pro-Chancellor */}
              <div className="flex flex-col items-center rounded-2xl border border-border bg-surface-alt p-6 text-center shadow-xs hover:border-primary/40 transition-colors">
                <figure
                  onClick={() =>
                    setSelectedImage({
                      src: "/images/UniRazak Accreditation/image005.png",
                      alt: "YBhg. Dato’ Mohamed Nizam bin Abdul Razak – Chairman and Pro-Chancellor",
                      title: "YBhg. Dato’ Mohamed Nizam bin Abdul Razak (Chairman and Pro-Chancellor)",
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedImage({
                        src: "/images/UniRazak Accreditation/image005.png",
                        alt: "YBhg. Dato’ Mohamed Nizam bin Abdul Razak – Chairman and Pro-Chancellor",
                        title: "YBhg. Dato’ Mohamed Nizam bin Abdul Razak (Chairman and Pro-Chancellor)",
                      });
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label="View photo of YBhg. Dato’ Mohamed Nizam bin Abdul Razak"
                  className="group relative cursor-pointer size-28 overflow-hidden rounded-full border-2 border-primary/30 bg-surface shadow-xs transition-transform duration-300 hover:scale-105 mb-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Image
                    src="/images/UniRazak Accreditation/image005.png"
                    alt="YBhg. Dato’ Mohamed Nizam bin Abdul Razak"
                    fill
                    sizes="112px"
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <ZoomIn className="size-4 text-white" />
                  </div>
                </figure>
                <h4 className="font-display text-base sm:text-lg font-bold text-heading">
                  YBhg. Dato’ Mohamed Nizam bin Abdul Razak
                </h4>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-primary">
                  Chairman and Pro-Chancellor
                </p>
              </div>

              {/* Vice Chancellor, Professor */}
              <div className="flex flex-col items-center rounded-2xl border border-border bg-surface-alt p-6 text-center shadow-xs hover:border-primary/40 transition-colors">
                <figure
                  onClick={() =>
                    setSelectedImage({
                      src: "/images/UniRazak Accreditation/image004.png",
                      alt: "YBhg. Prof. Datin Paduka Dr. Samsinar Md. Sidin – Vice Chancellor, Professor",
                      title: "YBhg. Prof. Datin Paduka Dr. Samsinar Md. Sidin (Vice Chancellor, Professor)",
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedImage({
                        src: "/images/UniRazak Accreditation/image004.png",
                        alt: "YBhg. Prof. Datin Paduka Dr. Samsinar Md. Sidin – Vice Chancellor, Professor",
                        title: "YBhg. Prof. Datin Paduka Dr. Samsinar Md. Sidin (Vice Chancellor, Professor)",
                      });
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label="View photo of YBhg. Prof. Datin Paduka Dr. Samsinar Md. Sidin"
                  className="group relative cursor-pointer size-28 overflow-hidden rounded-full border-2 border-primary/30 bg-surface shadow-xs transition-transform duration-300 hover:scale-105 mb-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Image
                    src="/images/UniRazak Accreditation/image004.png"
                    alt="YBhg. Prof. Datin Paduka Dr. Samsinar Md. Sidin"
                    fill
                    sizes="112px"
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <ZoomIn className="size-4 text-white" />
                  </div>
                </figure>
                <h4 className="font-display text-base sm:text-lg font-bold text-heading">
                  YBhg. Prof. Datin Paduka Dr. Samsinar Md. Sidin
                </h4>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-primary">
                  Vice Chancellor, Professor
                </p>
              </div>
            </div>

            {/* BOD Members Bulletpointed */}
            <div className="rounded-2xl border border-border bg-surface-alt p-6 sm:p-8 max-w-3xl mx-auto shadow-xs">
              <h4 className="font-display text-base sm:text-lg font-bold text-heading mb-4 pb-3 border-b border-border">
                BOD Members
              </h4>
              <ul className="space-y-3">
                {[
                  "YBhg. Dato’ Seri Ir Dr Zaini bin Ujang",
                  "YBhg. Datuk Ab Latiff bin Abu Bakar",
                  "Ir. Dr. Muhamad Fuad bin Abdullah",
                  "Paisol bin Ahmad",
                  "Amil Izham bin Hamzah",
                ].map((member, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-body">
                    <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span className="font-medium text-heading">{member}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* UniRazak Departments/Schools: */}
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <h3 className="font-display text-xl font-bold tracking-tight text-heading sm:text-2xl lg:text-3xl">
                UniRazak Departments/Schools
              </h3>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {[
                { number: "01", name: "Bank Rakyat School of Business, Innovation, Technology and Entrepreneurship (BRSBITE)" },
                { number: "02", name: "Centre for Foundation Studies (CFS)" },
                { number: "03", name: "Centre for General Studies (CGS)" },
                { number: "04", name: "School of Accounting & Taxation (SAT)" },
                { number: "05", name: "School of Education & Humanities (SEH)" },
                { number: "06", name: "Tun Ahmad Sarji School of Government and Public Services (TASSGPS)" },
                { number: "07", name: "Tun Razak Graduate School (TRGS)" },
                { number: "08", name: "Centre for Continuing Education (CCE)" },
                { number: "09", name: "Centre of Excellence for Professional Accounting & Taxation (CEPAT)" },
              ].map((dept) => (
                <li
                  key={dept.number}
                  className="flex items-start gap-4 rounded-xl border border-border bg-surface-alt p-4 sm:p-5 shadow-xs hover:border-primary/40 transition-colors"
                >
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                    {dept.number}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-heading leading-snug">
                    {dept.name}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 14. UniRazak Main Campus and City Campus pictures */}
      <section aria-labelledby="campuses-heading" className="py-12 sm:py-16 bg-surface-alt">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-10">
            <h2
              id="campuses-heading"
              className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl text-balance"
            >
              UniRazak Main Campus and City Campus
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Campus 1 */}
            <figure
              onClick={() =>
                setSelectedImage({
                  src: "/images/UniRazak Accreditation/campus1.png",
                  alt: "UniRazak Campus View 1",
                  title: "UniRazak Campus – View 1",
                })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedImage({
                    src: "/images/UniRazak Accreditation/campus1.png",
                    alt: "UniRazak Campus View 1",
                    title: "UniRazak Campus – View 1",
                  });
                }
              }}
              tabIndex={0}
              role="button"
              aria-label="View UniRazak Campus image 1"
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-all duration-300 hover:shadow-lg hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <div className="relative aspect-[4/3] sm:aspect-[3/4] w-full overflow-hidden bg-surface-dark/5">
                <Image
                  src="/images/UniRazak Accreditation/campus1.png"
                  alt="UniRazak Campus View 1"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-contain p-3 transition-transform duration-300 group-hover:scale-102"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 text-xs font-semibold text-heading shadow">
                    <ZoomIn className="size-3.5 text-primary" /> View Campus
                  </span>
                </div>
              </div>
              <figcaption className="p-3 text-center border-t border-border bg-surface">
                <p className="text-xs sm:text-sm font-semibold text-heading">
                  UniRazak Campus – Overview 1
                </p>
              </figcaption>
            </figure>

            {/* Campus 2 */}
            <figure
              onClick={() =>
                setSelectedImage({
                  src: "/images/UniRazak Accreditation/campus2.png",
                  alt: "UniRazak Campus View 2",
                  title: "UniRazak Campus – View 2",
                })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedImage({
                    src: "/images/UniRazak Accreditation/campus2.png",
                    alt: "UniRazak Campus View 2",
                    title: "UniRazak Campus – View 2",
                  });
                }
              }}
              tabIndex={0}
              role="button"
              aria-label="View UniRazak Campus image 2"
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-all duration-300 hover:shadow-lg hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <div className="relative aspect-[4/3] sm:aspect-[3/4] w-full overflow-hidden bg-surface-dark/5">
                <Image
                  src="/images/UniRazak Accreditation/campus2.png"
                  alt="UniRazak Campus View 2"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-contain p-3 transition-transform duration-300 group-hover:scale-102"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 text-xs font-semibold text-heading shadow">
                    <ZoomIn className="size-3.5 text-primary" /> View Campus
                  </span>
                </div>
              </div>
              <figcaption className="p-3 text-center border-t border-border bg-surface">
                <p className="text-xs sm:text-sm font-semibold text-heading">
                  UniRazak Campus – Overview 2
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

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
                alt={selectedImage.alt}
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
  );
}
