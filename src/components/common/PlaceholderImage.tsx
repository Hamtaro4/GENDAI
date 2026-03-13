// Placeholder used when actual images haven't been added yet
interface PlaceholderImageProps {
  className?: string
  label?: string
}

export function PlaceholderImage({ className = '', label = '画像' }: PlaceholderImageProps) {
  return (
    <div
      className={`bg-teal-50 border-2 border-dashed border-teal-200 flex items-center justify-center ${className}`}
    >
      <span className="text-teal-400 text-sm font-medium">{label}</span>
    </div>
  )
}
