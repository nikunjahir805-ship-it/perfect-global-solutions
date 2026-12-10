import { CircleCheck, Eye, Target, Trophy } from 'lucide-react'
import Hero from '../components/Hero.jsx'
import CtaBanner from '../components/CtaBanner.jsx'

const strengths = ['Expert Team', 'Pan India Support', 'Transparent Process', 'Client Satisfaction']

export default function About() {
  return (
    <>
      <Hero
        title="About Us"
        subtitle="Trusted Partner for GeM & Tender Consultancy"
        image="/img/hero-about.jpg"
        imageAlt="Business team shaking hands in an office"
      />

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[3fr_2fr]">
        <section>
          <h2 className="text-2xl font-extrabold">Who We Are?</h2>
          <p className="mt-3 leading-7">
            Perfect Global Solutions is a leading consultancy firm, specializing in GeM Portal services, tender
            support and business compliance. We help businesses, MSMEs and suppliers to grow on Government
            e-Marketplace (GeM) with ease and confidence.
          </p>
        </section>

        <section className="rounded-lg bg-accent p-6 text-center text-paper">
          <Trophy className="mx-auto size-12" />
          <h2 className="mt-3 text-xl font-bold">Our Mission</h2>
          <p className="mt-2 text-sm leading-6">
            To simplify GeM and tender processes for our clients with professional support.
          </p>
        </section>

        <section className="flex gap-4 rounded-lg bg-tint p-6">
          <Eye className="size-10 shrink-0 text-primary" />
          <div>
            <h2 className="text-xl font-bold">Our Vision</h2>
            <p className="mt-2 text-sm leading-6">
              To be the most trusted and preferred GeM consultancy partner in India.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-extrabold">Our Strength</h2>
          <ul className="mt-4 space-y-3">
            {strengths.map((item) => (
              <li key={item} className="flex items-center gap-3 font-semibold">
                <CircleCheck className="size-5 text-primary" /> {item}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <CtaBanner
        icon={Target}
        title="Your Success is Our Goal"
        text="Partner with us for reliable, result-oriented and professional services."
      />
    </>
  )
}
