export default function Hero({ title, subtitle, image, imageAlt, children }) {
  return (
    <section className="bg-tint">
      <div className="mx-auto grid max-w-6xl items-center md:grid-cols-2">
        <div className="px-4 py-10">
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">{title}</h1>
          <p className="mt-3 max-w-md text-lg font-bold sm:text-xl">{subtitle}</p>
          {children}
        </div>
        <img src={image} alt={imageAlt} className="h-64 w-full object-cover md:h-[28rem]" />
      </div>
    </section>
  )
}
