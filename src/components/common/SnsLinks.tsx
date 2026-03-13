import { ExternalLink, Globe, Youtube, Twitter, Instagram } from 'lucide-react'
import type { SnsLinks as SnsLinksType } from '@/types'

interface SnsLinksProps {
  sns: SnsLinksType
  layout?: 'horizontal' | 'vertical'
  size?: 'sm' | 'md'
}

interface SnsConfig {
  label: string
  icon: React.ComponentType<{ size?: number; className?: string }>
  bgClass: string
}

const SNS_CONFIG: Record<keyof SnsLinksType, SnsConfig> = {
  x: {
    label: 'X',
    icon: Twitter,
    bgClass: 'bg-black text-white hover:bg-gray-800',
  },
  youtube: {
    label: 'YouTube',
    icon: Youtube,
    bgClass: 'bg-red-600 text-white hover:bg-red-700',
  },
  instagram: {
    label: 'Instagram',
    icon: Instagram,
    bgClass: 'bg-pink-600 text-white hover:bg-pink-700',
  },
  tiktok: {
    label: 'TikTok',
    icon: ExternalLink,
    bgClass: 'bg-black text-white hover:bg-gray-800',
  },
  niconico: {
    label: 'ニコニコ動画',
    icon: ExternalLink,
    bgClass: 'bg-blue-600 text-white hover:bg-blue-700',
  },
  hp: {
    label: 'ウェブサイト',
    icon: Globe,
    bgClass: 'bg-teal-600 text-white hover:bg-teal-700',
  },
  discord: {
    label: 'Discord',
    icon: ExternalLink,
    bgClass: 'bg-indigo-600 text-white hover:bg-indigo-700',
  },
}

export function SnsLinks({ sns, layout = 'horizontal', size = 'md' }: SnsLinksProps) {
  const links = (Object.entries(SNS_CONFIG) as [keyof SnsLinksType, SnsConfig][])
    .filter(([key]) => sns[key])
    .map(([key, config]) => ({ ...config, href: sns[key]! }))

  if (links.length === 0) return null

  const sizeClass = size === 'sm' ? 'px-2.5 py-1 text-xs gap-1' : 'px-3 py-1.5 text-sm gap-1.5'
  const iconSize = size === 'sm' ? 12 : 14

  return (
    <div
      className={`flex flex-wrap gap-2 ${layout === 'vertical' ? 'flex-col items-start' : 'flex-row'}`}
    >
      {links.map(({ label, href, icon: Icon, bgClass }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center rounded-full font-medium transition-colors ${sizeClass} ${bgClass}`}
          aria-label={`${label}へのリンク（新しいタブで開きます）`}
        >
          <Icon size={iconSize} />
          <span>{label}</span>
        </a>
      ))}
    </div>
  )
}
