import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function CtaBanner({ icon: Icon, title, text, button }) {
  return (
    <section className="bg-primary text-paper">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-5 px-4 py-8 sm:flex-row sm:items-center">
        {Icon && <Icon className="size-12 shrink-0" />}
        <div className="flex-1">
          <h2 className="text-2xl font-bold">{title}</h2>
          <p className="mt-1 text-sm">{text}</p>
        </div>
        {button && (
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 font-bold text-primary hover:bg-tint">
            {button} <ArrowRight className="size-4" />
          </Link>
        )}
      </div>
    </section>
  )
}
