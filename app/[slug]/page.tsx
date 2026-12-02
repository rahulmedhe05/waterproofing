import type { Metadata } from "next"
import { notFound, permanentRedirect } from "next/navigation"
import { Footer } from "@/components/footer"
import { AutoInternalLinks } from "@/components/internal-links"
import { Navigation } from "@/components/navigation"
import { PageTemplate } from "@/components/page-template"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { getPageBySlug } from "@/lib/page-data"
import { BUSINESS_INFO } from "@/lib/waterproofing-data"

type Props = { params: Promise<{ slug: string }> }

const legacySections = new Map([
  ["about", "/"],
  ["contact", "/#contact"],
  ["services", "/#services"],
])

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = getPageBySlug(slug)
  if (!page) return {}

  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: new URL("/" + page.slug, BUSINESS_INFO.domain) },
  }
}

export default async function LegacyWaterproofingPage({ params }: Props) {
  const { slug } = await params
  const section = legacySections.get(slug)
  if (section) permanentRedirect(section)

  const page = getPageBySlug(slug)
  if (!page) notFound()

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
