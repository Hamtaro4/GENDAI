// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CityCard — 都市一覧で使うカードコンポーネント
//
// ホバー演出:
//   - 画像: 拡大（card-image-zoom クラスが CSS で scale アップ）
//   - テキストブロック: 背景色 + 文字色が反転（card-text-invert）
//   - カード全体: 少し浮き上がる（card-lift）
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import Link from 'next/link'
import { ClientImage } from '@/components/common/ClientImage'
import { TagBadge } from '@/components/common/TagBadge'
import type { City } from '@/types'

interface CityCardProps {
  city: City
}

export function CityCard({ city }: CityCardProps) {
  return (
    <Link
      href={`/cities/${city.slug}`}
      // card-lift: ホバー時にカード全体が少し浮き上がる（globals.css で定義）
      className="group block bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 card-lift"
    >
      {/* ─── サムネイル画像 ───────────────────────────────────── */}
      <div className="relative aspect-video overflow-hidden bg-teal-50">
        <ClientImage
          src={city.coverImage}
          alt={`${city.name}のカバー画像`}
          fill
          // card-image-zoom: hover 時に CSS で scale(1.08) される（globals.css で定義）
          className="object-cover card-image-zoom"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      {/* ─── テキストエリア（ホバーで色反転） ────────────────────── */}
      {/*
        card-text-invert: group のホバー時に
          background → gray-900（黒）
          text       → white（白）
        へ切り替わる（globals.css で定義）
      */}
      <div className="p-4 card-text-invert rounded-b-xl">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <h3 className="font-black text-lg mb-0.5">
              {city.name}
            </h3>
            <p className="text-sm opacity-50 font-medium">{city.nameRomaji}</p>
          </div>
        </div>
        <p className="text-sm line-clamp-2 mb-3 opacity-60">{city.catchphrase}</p>
        <div className="flex flex-wrap gap-1">
          {city.tags.slice(0, 3).map((tag) => (
            <TagBadge key={tag} tag={tag} />
          ))}
        </div>
      </div>
    </Link>
  )
}
