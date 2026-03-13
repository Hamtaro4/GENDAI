import { Badge } from '@/components/ui/badge'

interface TagBadgeProps {
  tag: string
  className?: string
}

const TAG_COLORS: Record<string, string> = {
  // City scale
  大規模都市: 'bg-blue-100 text-blue-800 border-blue-200',
  地方都市: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  個人都市: 'bg-purple-100 text-purple-800 border-purple-200',
  // Status
  参加者募集中: 'bg-green-100 text-green-800 border-green-200',
  観光可: 'bg-teal-100 text-teal-800 border-teal-200',
  配布中: 'bg-orange-100 text-orange-800 border-orange-200',
  開発中: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  完成: 'bg-gray-100 text-gray-800 border-gray-200',
  // Type
  架空都市: 'bg-pink-100 text-pink-800 border-pink-200',
  再現都市: 'bg-red-100 text-red-800 border-red-200',
  郊外: 'bg-lime-100 text-lime-800 border-lime-200',
  田舎: 'bg-amber-100 text-amber-800 border-amber-200',
  都市部: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  // Gallery
  建物: 'bg-teal-100 text-teal-800 border-teal-200',
  風景: 'bg-green-100 text-green-800 border-green-200',
  乗り物: 'bg-blue-100 text-blue-800 border-blue-200',
  内装: 'bg-purple-100 text-purple-800 border-purple-200',
  'インフラ・土木': 'bg-gray-100 text-gray-800 border-gray-200',
  都市再現: 'bg-red-100 text-red-800 border-red-200',
  現代建築勢: 'bg-orange-100 text-orange-800 border-orange-200',
}

export function TagBadge({ tag, className = '' }: TagBadgeProps) {
  const colorClass = TAG_COLORS[tag] || 'bg-gray-100 text-gray-700 border-gray-200'
  return (
    <Badge
      variant="outline"
      className={`text-xs font-medium border ${colorClass} ${className}`}
    >
      {tag}
    </Badge>
  )
}
