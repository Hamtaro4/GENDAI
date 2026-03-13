// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SectionTitle — セクション見出しコンポーネント
//
// 【size の役割】
//   'primary'   → 主要コンテンツ（ギャラリー、特集記事など）
//                 大きく、重みがある
//   'secondary' → 補助コンテンツ（最新記事、お知らせなど）
//                 コンパクトで整った
//
// 全セクションが同じ見た目だと「どこが主役か」が伝わらない。
// 重要度に応じて size を使い分けることで視線の優先順位を作る。
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

interface SectionTitleProps {
  title: string
  titleEn?: string
  /** 'primary' = 主要セクション（大）, 'secondary' = 補助セクション（小） */
  size?: 'primary' | 'secondary'
  className?: string
}

export function SectionTitle({
  title,
  titleEn,
  size = 'secondary',
  className = '',
}: SectionTitleProps) {
  if (size === 'primary') {
    // 主要セクション: eyebrow + 大きい見出し
    return (
      <div className={`mb-8 ${className}`}>
        {titleEn && (
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-slate-400 mb-2">
            {titleEn}
          </p>
        )}
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight">
          {title}
        </h2>
      </div>
    )
  }

  // 補助セクション: eyebrow + コンパクトな見出し（装飾ボーダーなし）
  return (
    <div className={`mb-8 ${className}`}>
      {titleEn && (
        <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-slate-400 mb-1.5">
          {titleEn}
        </p>
      )}
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
        {title}
      </h2>
    </div>
  )
}
