// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ArticleCard — 記事一覧カード
//
// 【ホバー設計の方針】
//   旧: 背景が黒・文字が白に反転（card-text-invert）
//   → 劇的すぎる。情報も増えない。
//
//   新: カードが微上昇（card-lift）+ タイトル下線で読める感を出す
//   → 「読める記事がある」を自然に伝える。
//
// 【情報の読み順（視線フロー）】
//   画像 → タグ → タイトル（大） → 抜粋 → 著者 + 日付
//
// 【堅牢性】
//   - author が null でもレイアウト崩れない（authorSlug が未登録メンバーでも安全）
//   - 日付は whitespace-nowrap で折り返さない
//   - featured バッジは teal（ブランド色）ではなく amber で意味的に区別
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import Link from 'next/link'
import { ClientImage } from '@/components/common/ClientImage'
import { TagBadge } from '@/components/common/TagBadge'
import { getMemberBySlug } from '@/data/members'
import type { Article } from '@/types'

interface ArticleCardProps {
  article: Article
}

/** 日付を「YYYY年M月」形式に変換（日まで表示すると長くなりすぎる） */
function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) return ''
  return d.toLocaleDateString('ja-JP', { year: 'numeric', month: 'short' })
}

export function ArticleCard({ article }: ArticleCardProps) {
  const author = getMemberBySlug(article.authorSlug)

  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group block bg-white rounded-xl overflow-hidden border border-slate-200 card-lift"
    >
      {/* ─── サムネイル画像 ─────────────────────────────── */}
      <div className="relative aspect-video overflow-hidden bg-slate-100">
        <ClientImage
          src={article.coverImage}
          alt={article.title}
          fill
          className="object-cover card-image-zoom"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* 特集バッジ: amber = 「注目コンテンツ」の意味色。teal（ブランド色）は使わない */}
        {article.featured && (
          <span className="absolute top-2 left-2 bg-amber-500 text-white text-xs font-bold px-2 py-0.5 rounded">
            特集
          </span>
        )}
      </div>

      {/* ─── テキストエリア ──────────────────────────────── */}
      <div className="p-4">

        {/* タグ（最大2件） */}
        {article.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {article.tags.slice(0, 2).map((tag) => (
              <TagBadge key={tag} tag={tag} />
            ))}
          </div>
        )}

        {/* タイトル — 主役。ホバーで下線が現れ「読める」感を出す */}
        <h3 className="font-bold text-gray-900 line-clamp-2 text-sm sm:text-base leading-snug mb-2
                        group-hover:underline group-hover:decoration-sky-500 group-hover:underline-offset-2
                        transition-all duration-200">
          {article.title}
        </h3>

        {/* 抜粋（欠損時は表示しない） */}
        {article.excerpt && (
          <p className="text-sm text-slate-500 line-clamp-2 mb-3 leading-relaxed">
            {article.excerpt}
          </p>
        )}

        {/* メタ情報: 著者 + 日付（最後に読む。低コントラストだが読めるレベルを維持） */}
        <div className="flex items-center justify-between text-xs text-slate-400 gap-2">
          {/* 著者名（存在しない場合は空欄。justify-between で日付が右寄りになる） */}
          <span className="truncate">{author?.name ?? ''}</span>
          <span className="whitespace-nowrap shrink-0">{formatDate(article.publishedAt)}</span>
        </div>
      </div>
    </Link>
  )
}
