import type { Metadata } from "next";
import PageHeader from "@/components/shared/page-header";
import UnirazakWesRecognition from "@/components/unirazak/unirazak-wes-recognition";
import UnirazakAdditionalAccreditations from "@/components/unirazak/unirazak-additional-accreditations";
import UnirazakAccreditationGallery from "@/components/unirazak/unirazak-accreditation-gallery";

export const metadata: Metadata = {
  title: "UniRazak Accreditation & Global Recognition | OM International",
  description:
    "Explore UniRazak global recognition by World Education Services (WES), CES Canada, NASBA UK/USA, MQA, MOHE, and UAE embassy attestations.",
};

export default function UnirazakAccreditationPage() {
  return (
    <main className="min-h-full bg-surface">
      <PageHeader
        title="UniRazak Accreditation"
        subtitle="Global academic recognition by World Education Services (WES USA/Canada), CES Canada, NASBA UK/USA, MQA, and UAE embassy attestations."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "UNIRAZAK", href: "/universities/unirazak" },
          { label: "UniRazak Accreditation" },
        ]}
      />

      {/* 1. WES Recognition Section (Header & Reports at the start of the page) */}
      <UnirazakWesRecognition />

      {/* 2. Additional Global Recognitions (CES Canada, NASBA UK/USA, MQA & MOHE Attestations) */}
      <UnirazakAdditionalAccreditations />

      {/* 3. Existing Content (Pushed below, preserved for CEO review) */}
      <div className="pt-8 sm:pt-12 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-b border-border pb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              Governmental &amp; Embassy Records
            </span>
            <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-tight text-heading">
              UAE Embassy Attestations &amp; Sample Degree Scrolls
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-body">
              Archive of official governmental endorsements, consular seals, and sample academic credentials.
            </p>
          </div>
        </div>

        <UnirazakAccreditationGallery />
      </div>
    </main>
  );
}
