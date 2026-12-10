import { BadgeCheck, ClipboardCheck, FileCheck2, Handshake, Scale, Settings } from 'lucide-react'
import Hero from '../components/Hero.jsx'
import CtaBanner from '../components/CtaBanner.jsx'

const highlights = [
  [BadgeCheck, 'GeM Registration'],
  [ClipboardCheck, 'Tender Bidding Support'],
  [FileCheck2, 'Product Listing'],
  [Settings, 'OEM Support'],
  [Scale, 'L1 Comparison'],
]

const glance = [
  ['card-gem', 'GeM Consultancy'],
  ['card-tender', 'Tender Support'],
  ['card-oem', 'OEM Authorization'],
  ['card-msme', 'MSME & GST'],
]

export default function Home() {
  return (
    <>
      <Hero
        title="Perfect Tender Consultancy"
        subtitle="Complete GeM Portal Consultancy Services Across India"
        image="/img/hero-home.jpg"
        imageAlt="Laptop showing Government e-Marketplace with the Indian flag"
      >
        <p className="mt-5 inline-block rounded-full bg-accent px-5 py-2 text-sm font-semibold text-paper">
          Fast Service | Professional Support | Pan India
        </p>
      </Hero>

      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 sm:grid-cols-5">
        {highlights.map(([Icon, label]) => (
          <li key={label} className="text-center">
            <span className="mx-auto grid size-20 place-items-center rounded-full border-2 border-primary/30 text-primary">
              <Icon className="size-9" />
            </span>
            <span className="mt-3 block text-sm font-bold">{label}</span>
          </li>
        ))}
      </ul>

      <section className="mx-auto max-w-6xl px-4 pb-12">
        <h2 className="text-center text-3xl font-extrabold">Our Services at a Glance</h2>
        <p className="mt-1 text-center font-semibold">End-to-End Support for Your Business</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {glance.map(([img, label]) => (
            <figure key={img} className="overflow-hidden rounded-lg shadow">
              <img src={`/img/${img}.jpg`} alt="" className="h-40 w-full object-cover" />
              <figcaption className="bg-accent py-3 text-center font-bold text-paper">{label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <CtaBanner
        icon={Handshake}
        title="Let's Grow Together"
        text="Get Expert Support for All Your GeM & Tender Needs"
        button="Contact Us"
      />
    </>
  )
}
