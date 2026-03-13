interface PageHeroProps {
  title: string
  titleEn?: string
  subtitle?: string
  className?: string
}

export function PageHero({ title, titleEn, subtitle, className = '' }: PageHeroProps) {
  return (
    <div className={`bg-teal-700 text-white py-16 ${className}`}>
      <div className="site-container">
        {titleEn && (
          <p className="text-teal-300 text-sm font-medium tracking-widest uppercase mb-2">
            {titleEn}
          </p>
        )}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">{title}</h1>
        {subtitle && (
          <p className="mt-4 text-teal-100 text-base sm:text-lg max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  )
}
