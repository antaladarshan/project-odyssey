import type { Metadata } from "next";
import Faq from "@/components/sections/Faq";
import { faqs } from "@/config/property";
import { faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "FAQ: Girls PG, Food, Rent & Check-in in Ahmedabad",
  description:
    "Answers about our girls PG and hostel in Satellite, Ahmedabad: monthly rent, food and tiffin add-on, self-cooking kitchen, visitor timings, check-in and cancellation.",
  keywords: [
    "girls PG Ahmedabad FAQ",
    "girls PG with food or without food",
    "PG rent per month Ahmedabad",
    "PG near ISRO Ahmedabad",
  ],
  alternates: { canonical: "/faq/" },
};

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-abyss pt-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <Faq />
    </div>
  );
}
