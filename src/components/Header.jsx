import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, Phone, X } from 'lucide-react'
import { company, navLinks } from '../config.js'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-20 bg-paper shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src="/img/logo.jpg" alt="" className="h-12 w-auto sm:h-14" />
          <span>
            <span className="block text-base font-extrabold sm:text-2xl">{company.name}</span>
            <span className="block text-xs font-semibold italic text-primary sm:text-sm">{company.tagline}</span>
          </span>
        </Link>
        <a href={company.phoneHref} className="hidden items-center gap-2 font-bold sm:flex">
          <Phone className="size-4 text-primary" /> {company.phone}
        </a>
        <button
          type="button"
          className="rounded p-2 text-primary md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav className={`bg-primary text-paper ${open ? 'block' : 'hidden'} md:block`}>
        <ul className="mx-auto flex max-w-6xl flex-col px-4 py-2 md:flex-row md:justify-end md:gap-2">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block rounded px-4 py-2 text-sm font-semibold ${isActive ? 'bg-accent' : 'hover:bg-accent/60'}`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
