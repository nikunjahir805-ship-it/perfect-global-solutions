import { Link } from 'react-router-dom'
import { ArrowRight, FileCheck2, FileText, Gavel, Headphones, Headset, Landmark, Scale, Settings, UserCheck } from 'lucide-react'
import Hero from '../components/Hero.jsx'

const services = [
  [UserCheck, 'GeM Registration & Product Listing'],
  [Gavel, 'Tender Bidding Support'],
  [Scale, 'L1 Comparison & Authorization Code'],
  [Settings, 'BOQ Preparation & Bid Support'],
  [FileCheck2, 'OEM Authorization & Brand Registration'],
  [Landmark, 'MSME, GST & ISO Assistance'],
  [Headphones, 'Order & Invoice Support'],
  [FileText, 'Compliance & Documentation'],
  [Headset, 'Dedicated Support Pan India'],
]

export default function Services() {
  return (
    <>
      <Hero
        title="Our Services"
        subtitle="Complete GeM Consultancy & Tender Support"
        image="/img/hero-services.jpg"
        imageAlt="Hand presenting connected GeM services"
      />

      <ul className="mx-auto grid max-w-6xl gap-4 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(([Icon, label]) => (
          <li key={label} className="rounded-lg border border-primary/15 bg-paper p-6 text-center shadow">
            <Icon className="mx-auto size-11 text-primary" />
            <h2 className="mx-auto mt-3 max-w-52 font-bold">{label}</h2>
          </li>
        ))}
      </ul>

      <section className="bg-primary text-paper">
        <div className="mx-auto grid max-w-6xl items-center md:grid-cols-[3fr_2fr]">
          <div className="flex items-center justify-between gap-4 px-4 py-8">
            <div>
              <h2 className="text-2xl font-bold">One Stop Solution</h2>
              <p className="font-semibold">for All Your GeM & Tender Needs</p>
            </div>
            <Link to="/contact" aria-label="Contact us" className="rounded-full bg-paper p-3 text-primary hover:bg-tint">
              <ArrowRight />
            </Link>
          </div>
          <img src="/img/cta-handshake.jpg" alt="" className="hidden h-36 w-full object-cover md:block" />
        </div>
      </section>
    </>
  )
}
