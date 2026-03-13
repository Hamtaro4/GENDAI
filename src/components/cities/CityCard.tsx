// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CityCard — 都市一覧カード
//
// 【ホバー設計の方針】
//   旧: 背景が黒・文字が白に反転（card-text-invert）
//   → 劇的すぎる。情報も増えない。
//
//   新: カードが微上昇（card-lift）+「詳しく見る →」が出現
//   → 「クリックすると詳細が見える」を自然に伝える。
//
// 【情報の読み順（視線フロー）】
//   画像 → 都市名 → キャッチコピー → タグ → 詳しく見る（hover）
//
// 【堅牢性】
//   - truncate: 長い都市名でも崩れない
//   - catchphrase 欠損時はスペースを確保しない
//   - タグ 4件以上は +N で表示（過密を防ぐ）
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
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
      className="group block bg-white rounded-xl overflow-hidden border border-slate-200 card-lift"
    >
      {/* ─── サムネイル画像 ─────────────────────────────── */}
      <div className="relative aspect-video overflow-hidden bg-slate-100">
        <ClientImage
          src={city.coverImage}
          alt={`${city.name}のカバー画像`}
          fill
          className="object-cover card-image-zoom"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      {/* ─── テキストエリア ──────────────────────────────── */}
      <div className="p-4">

        {/* 都市名（truncate で長名対応） */}
        <div className="mb-2">
          <h3 className="font-black text-lg text-gray-900 leading-tight truncate">
            {city.name}
          </h3>
          <p className="text-xs text-slate-400 font-medium truncate">{city.nameRomaji}</p>
        </div>

        {/* キャッチコピー（欠損時は何も表示しない） */}
        {city.catchphrase && (
          <p className="text-sm text-slate-600 line-clamp-2 mb-3 leading-relaxed">
            {city.catchphrase}
          </p>
        )}

        {/* タグ（最大3件 + 超過時は +N 表示） */}
        <div className="flex flex-wrap gap-1 mb-3">
          {city.tags.slice(0, 3).map((tag) => (
            <TagBadge key={tag} tag={tag} />
          ))}
          {city.tags.length > 3 && (
            <span className="text-xs text-slate-400 self-center">
              +{city.tags.length - 3}
            </span>
          )}
        </div>

        {/* ホバー時にのみ現れるアクションテキスト（action color = sky） */}
        <div className="card-reveal-layer flex items-center gap-1 text-sky-600 text-xs font-semibold">
          詳しく見る <ArrowRight size={12} />
        </div>
      </div>
    </Link>
  )
}
