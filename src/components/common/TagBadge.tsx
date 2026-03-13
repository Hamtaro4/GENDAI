// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// TagBadge — タグ表示コンポーネント
//
// 【色の役割設計】
//   旧: タグごとに色がバラバラ（青・紫・緑・赤・オレンジ…）
//   → 色が意味を持たず、カード上で視覚ノイズになる。
//
//   新: ステータスタグのみ意味のある色。それ以外は全て slate ニュートラル。
//   - ステータスタグ  → 色で「今どういう状態か」を素早く伝える
//   - カテゴリ・スケール・タイプ → 区別できれば十分。色は不要。
//
//   未定義タグは自動的に slate（ニュートラル）扱い。
//   タグ追加のたびに色を決める必要がなく、運用コストが下がる。
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { Badge } from '@/components/ui/badge'

interface TagBadgeProps {
  tag: string
  className?: string
}

// ─── ステータスタグのみ意味のある色 ──────────────────────────
// 「今どういう状態か」= 色で素早く伝えるべき情報
const STATUS_COLORS: Record<string, string> = {
  参加者募集中: 'bg-green-50 text-green-700 border-green-200',  // 行動可能
  観光可:       'bg-sky-50   text-sky-700   border-sky-200',    // 来訪可能
  配布中:       'bg-sky-50   text-sky-700   border-sky-200',    // 入手可能
  開発中:       'bg-amber-50 text-amber-700 border-amber-200',  // 進行中
  完成:         'bg-slate-50 text-slate-400 border-slate-200',  // 終了（控えめ）
}

// ─── 全カテゴリ・スケール・タイプのデフォルト ────────────────
const NEUTRAL = 'bg-slate-50 text-slate-600 border-slate-200'

export function TagBadge({ tag, className = '' }: TagBadgeProps) {
  const colorClass = STATUS_COLORS[tag] ?? NEUTRAL
  return (
    <Badge
      variant="outline"
      className={`text-xs font-medium border ${colorClass} ${className}`}
    >
      {tag}
    </Badge>
  )
}
