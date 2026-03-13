// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// MarqueeStrip — 水平方向にテキストがループするデコレーションバー
//
// 使い方:
//   <MarqueeStrip />
//   <MarqueeStrip text="BUILD YOUR CITY" direction="right" />
//   <MarqueeStrip speed="fast" className="bg-white text-teal-800" />
//
// ホバー時に一時停止します（globals.css の .marquee-container で制御）
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

interface MarqueeStripProps {
  /** ループさせるテキスト（デフォルト: "YOUR CITY IS GOOD?"） */
  text?: string
  /** スクロール方向（デフォルト: 左へ） */
  direction?: 'left' | 'right'
  /** 速度プリセット */
  speed?: 'slow' | 'normal' | 'fast'
  className?: string
  textClassName?: string
}

// 速度とアニメーション時間のマッピング
const SPEED_MAP = {
  slow: '45s',
  normal: '30s',
  fast: '18s',
} satisfies Record<string, string>

export function MarqueeStrip({
  text = 'YOUR CITY IS GOOD?',
  direction = 'left',
  speed = 'normal',
  className = '',
  textClassName = '',
}: MarqueeStripProps) {
  // テキストを6回繰り返して seamless ループを作る（前半50%+後半50%）
  const repeated = Array.from({ length: 12 }, () => text).join('\u00A0\u00A0\u00A0\u00A0\u25C6\u00A0\u00A0\u00A0\u00A0')
  const animationDuration = SPEED_MAP[speed]
  const trackClass = direction === 'right' ? 'marquee-track-reverse' : 'marquee-track'

  return (
    // aria-hidden: スクリーンリーダーには読み上げ不要なデコレーション
    <div
      className={`marquee-container overflow-hidden py-3 select-none ${className}`}
      aria-hidden="true"
    >
      <div
        className={`${trackClass} ${textClassName}`}
        style={{ animationDuration }}
      >
        <span className="text-xl sm:text-2xl font-black tracking-[0.15em] uppercase">
          {repeated}
        </span>
        {/* seamless ループのためテキストを2セット用意 */}
        <span className="text-xl sm:text-2xl font-black tracking-[0.15em] uppercase" aria-hidden="true">
          {repeated}
        </span>
      </div>
    </div>
  )
}
