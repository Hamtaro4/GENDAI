interface SectionTitleProps {
  title: string
  titleEn?: string
  className?: string
}

export function SectionTitle({ title, titleEn, className = '' }: SectionTitleProps) {
  return (
    <div className={`mb-8 ${className}`}>
      {titleEn && (
        <p className="text-teal-600 text-xs font-bold tracking-widest uppercase mb-1">
          {titleEn}
        </p>
      )}
      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 border-l-4 border-teal-600 pl-4">
        {title}
      </h2>
    </div>
  )
}
