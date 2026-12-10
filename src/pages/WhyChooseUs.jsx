import { Handshake, MapPinned, Rocket, ShieldCheck, Trophy, Users } from 'lucide-react'
import Hero from '../components/Hero.jsx'
import CtaBanner from '../components/CtaBanner.jsx'

const reasons = [
  [Rocket, 'Fast & Reliable Service'],
  [ShieldCheck, 'Expert & Professional Support'],
  [MapPinned, 'Pan India Assistance'],
  [Handshake, 'Transparent Process'],
  [Users, '100% Client Satisfaction'],
]

export default function WhyChooseUs() {
  return (
    <>
      <Hero
        title="Why Choose Us?"
        subtitle="Your Trusted GeM Consultancy Partner"
        image="/img/hero-why.jpg"
        imageAlt="Thumbs up"
      />

      <ul className="mx-auto grid max-w-6xl gap-4 px-4 py-12 sm:grid-cols-2 lg:grid-cols-5">
        {reasons.map(([Icon, label]) => (
          <li key={label} className="rounded-lg border border-primary/15 bg-paper p-6 text-center shadow">
            <Icon className="mx-auto size-11 text-primary" />
            <h2 className="mt-3 font-bold">{label}</h2>
          </li>
        ))}
      </ul>

      <CtaBanner
        icon={Trophy}
        title="Our Commitment"
        text="To deliver the best solutions with integrity, professionalism and dedication."
        button="Get in Touch"
      />
    </>
  )
}
