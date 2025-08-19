import FloatingNav from "@/app//themes/model2/components/layout/floating-nav"
import HeroMinimal from "@/app/themes/model2/components/sections/hero-minimal"
import PhilosophySection from "@/app/themes/model2/components/sections/philosophy-section"
import ServicesLuxury from "@/app/themes/model2/components/sections/services-luxury"
import CraftsmanshipSection from "@/app/themes/model2/components/sections/craftsmanship-section"
import TestimonialsElegant from "@/app/themes/model2/components/sections/testimonials-elegant"
import GalleryGrid from "@/app/themes/model2/components/sections/gallery-grid"
import ReservationSection from "@/app/themes/model2/components/sections/reservation-section"
import FooterMinimal from "@/app/themes/model2/components/layout/footer-minimal"
import type { Metadata } from "next"

export default function Page() {

  return (
    <>
      <FloatingNav  />
      <main className="relative">
        <HeroMinimal  />
        <PhilosophySection  />
        <ServicesLuxury />
        <CraftsmanshipSection />
        <TestimonialsElegant  />
        <GalleryGrid />
        <ReservationSection />
      </main>
      <FooterMinimal  />
    </>
  )
}
