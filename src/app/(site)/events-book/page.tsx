import type { Metadata } from "next";
import PageHeader from "@/components/shared/page-header";
import EventBookSections from "@/components/events/event-book-sections";
import EventGallery from "@/components/events/event-gallery";
import { EVENT_BOOK_PHOTOS } from "@/data/event-book-images";

export const metadata: Metadata = {
  title: "OM International Event Gallery | Events Book",
  description:
    "Explore our event gallery showcasing collaboration ceremonies, diplomatic meetings, facilitation center inaugurations, and pathway sessions.",
};

export default function EventsBookPage() {
  return (
    <main className="min-h-full bg-surface">
      <PageHeader
        title="OM International Event Gallery"
        subtitle="A visual journey of collaboration ceremonies, diplomatic meetings, facilitation center inaugurations, and professional pathway sessions."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Event Gallery" },
        ]}
      />

      {/* Featured Event Milestones */}
      <EventBookSections showMainHeader={false} showViewAllCta={false} />

      {/* Complete Visual Photo Archive */}
      <div className="border-t border-border">
        <EventGallery photos={EVENT_BOOK_PHOTOS} />
      </div>
    </main>
  );
}
