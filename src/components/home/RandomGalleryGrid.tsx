'use client'

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// RandomGalleryGrid — ページ表示のたびにランダムで並び替えるギャラリー
//
// 【仕組み】
//   サーバー側からすべてのギャラリーアイテムを受け取り、
//   クライアント側の初回レンダリング時にシャッフルして表示する。
//   ページをリロードするたびに順序が変わる。
//
// 【使い方】
//   <RandomGalleryGrid items={galleryItems} count={6} />
//
// 【count】
//   表示する枚数（デフォルト: 6）
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { TagBadge } from '@/components/common/TagBadge'
import { ClientImage } from '@/components/common/ClientImage'
import { ScrollReveal } from '@/components/home/ScrollReveal'
import { ParallaxSection } from '@/components/home/ParallaxSection'
import type { GalleryItem } from '@/types'

interface Props {
  /** シャッフル対象の全ギャラリーアイテム */
  items: GalleryItem[]
  /** 表示する枚数（デフォルト: 6） */
  count?: number
}

/** Fisher–Yates アルゴリズムで配列をシャッフルして返す */
function shuffle<T>(array: T[]): T[] {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function RandomGalleryGrid({ items, count = 6 }: Props) {
  // SSR/SSG ではサーバーと同じ順序（先頭から count 枚）を使い、
  // クライアント初回マウント後にシャッフルしてハイドレーションミスマッチを回避
  const [displayItems, setDisplayItems] = useState<GalleryItem[]>(
    items.slice(0, count)
  )

  useEffect(() => {
    // マウント後にシャッフル → リロードのたびにランダムな順序になる
    setDisplayItems(shuffle(items).slice(0, count))
  }, [items, count])

  return (
    <div className="gallery-editorial-grid">
      {displayItems.map((item, index) => (
        <ParallaxSection
          key={item.id}
          speed={0.04 + (index % 3) * 0.03}
          className="h-full"
        >
          <ScrollReveal delay={index * 60} className="h-full">
            <Link
              href="/gallery"
              className="group relative block h-full w-full overflow-hidden rounded-lg bg-teal-950"
            >
              <ClientImage
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover card-image-zoom"
                sizes="(max-width: 640px) 50vw, 33vw"
              />
              {/* ホバー: 暗転オーバーレイ */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300" />
              {/* ホバー: タイトルが下からスライドアップ */}
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-sm font-bold truncate">{item.title ?? item.alt}</p>
                <TagBadge
                  tag={item.category}
                  className="mt-1 text-white/80 border-white/20 bg-white/10 text-xs"
                />
              </div>
            </Link>
          </ScrollReveal>
        </ParallaxSection>
      ))}
    </div>
  )
}
