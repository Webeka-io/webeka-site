// app/secteur/barber/[slug]/model1/page.tsx
import Navigation from "@/app/themes/model1/components/layout/navigation"
import HeroSection from "@/app/themes/model1/components/sections/hero-section"
import AboutSection from "@/app/themes/model1/components/sections/about-section"
import ServicesGrid from "@/app/themes/model1/components/sections/services-grid"
import ExperienceSection from "@/app/themes/model1/components/sections/experience-section"
import TestimonialsCarousel from "@/app/themes/model1/components/sections/testimonials-carousel"
import GalleryMasonry from "@/app/themes/model1/components/sections/gallery-masonry"
import ContactSection from "@/app/themes/model1/components/sections/contact-section"
 {/*  import BookingModal from "@/app/secteur/barber/[slug]/model1/components/modals/booking-modal"  */}
import { Oswald, Lora } from "next/font/google"
import type { Metadata } from "next"

const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald" })
const lora   = Lora({ subsets: ["latin"],  variable: "--font-lora" })

export default function Page() {
  return (
    <div className={`theme-model1 ${oswald.variable} ${lora.variable}`}>
      <Navigation  />
      <main>
        <HeroSection />
        <AboutSection  />
        <ServicesGrid />
        <ExperienceSection />
        <TestimonialsCarousel />
        <GalleryMasonry />
        <ContactSection   />
      </main>
       {/* <BookingModal />*/}
    </div>
  )
}

