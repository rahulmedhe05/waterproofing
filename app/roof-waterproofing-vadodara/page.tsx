import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Footer } from "@/components/footer"
import { AutoInternalLinks } from "@/components/internal-links"
import { Navigation } from "@/components/navigation"
import { PageTemplate } from "@/components/page-template"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { getPageBySlug } from "@/lib/page-data"
import { BUSINESS_INFO } from "@/lib/waterproofing-data"

const slug = "roof-waterproofing-vadodara"
const title = "Roof Waterproofing in Vadodara | India Waterproofing"
const description = "Get a roof leak inspection in Vadodara. Learn what to check around terrace drains, parapet joints, and roof penetrations before choosing a repair."

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: new URL(slug, BUSINESS_INFO.domain + "/") },
}

export default function RoofWaterproofingPage() {
  const original = getPageBySlug(slug)
  if (!original) notFound()

  const page = {
    ...original,
    title,
    metaTitle: title,
    metaDescription: description,
    introText: "A damp ceiling can be far from the place where rain enters. Start with the timing of the leak, the roof slope, and nearby drains, parapets and pipe openings. Share photos from before and after rain when you book an inspection in Vadodara.",
    detailSections: [
      {
        title: "Check drainage and roof joints first",
        text: "Standing water calls for a check of the outlets and slope. Dampness along the edge of a ceiling can point to a parapet joint or flashing. Check whether stains appear only after wind-driven rain, and photograph any cracks or previous repairs from a safe position.",
      },
      {
        title: "Match the repair to the roof surface",
        text: "An inspection should establish whether the waterproofing layer, the joints or the drainage has failed. Ask the contractor to specify surface preparation, how outlets and penetrations will be sealed, and when the roof can be used again.",
      },
      {
        title: "What to include in a roof repair quote",
        text: "Ask for the area to be treated, the condition of the existing coating, the repair method, and any separate work on drains or parapets. Confirm how the completed work will be checked and what the written warranty covers.",
      },
    ],
  }

  return (
    <main className="min-h-screen">
      <Navigation />
      <PageTemplate data={page} />
      <AutoInternalLinks currentSlug={slug} currentPage={page} />
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
