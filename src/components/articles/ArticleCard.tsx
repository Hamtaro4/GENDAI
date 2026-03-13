// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ArticleCard — 記事一覧で使うカードコンポーネント
//
// ホバー演出:
//   - 画像: 拡大（card-image-zoom クラスが CSS で scale アップ）
//   - テキストブロック: 背景色 + 文字色が反転（card-text-invert）
//   - カード全体: 少し浮き上がる（card-lift）
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import Link from 'next/link'
import { ClientImage } from '@/components/common/ClientImage'
import { TagBadge } from '@/components/common/TagBadge'
import { getMemberBySlug } from '@/data/members'
import type { Article } from '@/types'

interface ArticleCardProps {
  article: Article
}

/** 日付文字列を「YYYY年MM月DD日」形式に変換する */
function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' })
}

export function ArticleCard({ article }: ArticleCardProps) {
  const author = getMemberBySlug(article.authorSlug)

  return (
    <Link
      href={`/articles/${article.slug}`}
      // group クラスで子要素のホバー演出を制御
      // card-lift: ホバー時にカード全体が少し浮き上がる（globals.css で定義）
      className="group block bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 card-lift"
    >
      {/* ─── サムネイル画像 ───────────────────────────────────── */}
      <div className="relative aspect-video overflow-hidden bg-teal-50">
        <ClientImage
          src={article.coverImage}
          alt={article.title}
          fill
          // card-image-zoom: hover 時に CSS で scale(1.08) される（globals.css で定義）
          className="object-cover card-image-zoom"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {article.featured && (
          <span className="absolute top-2 left-2 bg-teal-600 text-white text-xs font-bold px-2 py-0.5 rounded">
            特集
          </span>
        )}
      </div>

      {/* ─── テキストエリア（ホバーで色反転） ────────────────────── */}
      {/*
        card-text-invert: group のホバー時に
          background → gray-900（黒）
          text       → white（白）
        へ切り替わる（globals.css で定義）
      */}
      <div className="p-4 card-text-invert rounded-b-xl">
        <div className="flex flex-wrap gap-1 mb-2">
          {article.tags.slice(0, 2).map((tag) => (
            <TagBadge key={tag} tag={tag} />
          ))}
        </div>
        <h3 className="font-bold mb-2 line-clamp-2 text-sm sm:text-base">
          {article.title}
        </h3>
        <p className="text-sm line-clamp-2 mb-3 opacity-60">{article.excerpt}</p>
        <div className="flex items-center justify-between text-xs opacity-50">
          {author && <span>{author.name}</span>}
          <span>{formatDate(article.publishedAt)}</span>
        </div>
      </div>
    </Link>
  )
}
