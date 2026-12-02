import { WaterproofingHero } from "@/components/waterproofing-hero"
import { ServicesSection } from "@/components/waterproofing-services"
import { ImageGallery } from "@/components/image-gallery"
import { VadodaraAreasSection } from "@/components/vadodara-areas-section"
import { ServiceAreasSection } from "@/components/service-areas-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { WaterproofingFAQ } from "@/components/waterproofing-faq"
import { WaterproofingContactForm } from "@/components/waterproofing-contact-form"
import { WaterproofingCTA } from "@/components/waterproofing-cta"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"
import { WhatsAppFloat } from "@/components/whatsapp-float"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <WaterproofingHero />
      <ServicesSection />
      <section aria-labelledby="leak-guide" className="mx-auto max-w-5xl px-6 py-12">
        <h2 id="leak-guide" className="mb-4 text-2xl font-semibold sm:text-3xl">
          Where is the water coming from?
        </h2>
        <p className="mb-6 max-w-3xl leading-relaxed">
          Before requesting a waterproofing inspection in Vadodara, note where the damp patch appears and when it gets worse. A stain after a downpour suggests a different inspection from a stain that appears every time someone uses the shower upstairs.
        </p>
        <dl className="grid gap-6 sm:grid-cols-3">
          <div>
            <dt className="mb-2 font-semibold">Terrace or roof leaks</dt>
            <dd>Take photos of standing water, outlets, and cracks near parapet walls after rain. Note how long water remains on the terrace.</dd>
          </div>
          <div>
            <dt className="mb-2 font-semibold">Bathroom seepage</dt>
            <dd>Note whether dampness follows shower use, drain use, or continues when the bathroom is dry. This helps narrow down plumbing and surface causes.</dd>
          </div>
          <div>
            <dt className="mb-2 font-semibold">Basement or wall dampness</dt>
            <dd>Mark the height of the wet area and whether it spreads after rain. Check if the moisture is concentrated at a wall joint, near the floor, or around a window.</dd>
          </div>
        </dl>
      </section>
      <ImageGallery />
      <VadodaraAreasSection />
      <ServiceAreasSection />
      <TestimonialsSection />
      <WaterproofingCTA />
      <WaterproofingFAQ />
      <WaterproofingContactForm />
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}
