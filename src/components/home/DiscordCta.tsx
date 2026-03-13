// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// DiscordCta — Discord サーバーへの参加を促すバナーセクション
//
// 使い方:
//   <DiscordCta />                        ← デフォルトテキスト
//   <DiscordCta variant="compact" />      ← コンパクト版（Aboutページ用）
//   <DiscordCta title="..." description="..." />   ← テキスト上書き
//
// Discord URL の変更: src/lib/constants.ts の DISCORD_URL を変更
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { DISCORD_URL } from '@/lib/constants'

interface DiscordCtaProps {
  title?: string
  description?: string
  /** 'full' = フルセクション（トップページ用）, 'compact' = コンパクト（Aboutページ用） */
  variant?: 'full' | 'compact'
}

// Discord のロゴ SVG
function DiscordIcon({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.042.03.052a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  )
}

export function DiscordCta({
  title = 'Discordで現代建築コミュニティに参加しよう',
  description = '建築のヒントを共有したり、一緒にイベントに参加したり。現代建築ビルダーたちが集まるコミュニティで、Minecraftをもっと楽しもう。',
  variant = 'full',
}: DiscordCtaProps) {
  // ─── コンパクト版（Aboutページ内に埋め込む小さいバナー） ───
  if (variant === 'compact') {
    return (
      <div className="rounded-2xl bg-[#5865F2] text-white p-8 flex flex-col sm:flex-row items-center gap-6">
        <DiscordIcon className="w-12 h-12 shrink-0 opacity-90" />
        <div className="flex-1 text-center sm:text-left">
          <h3 className="text-lg font-black mb-1">{title}</h3>
          <p className="text-indigo-200 text-sm leading-relaxed">{description}</p>
        </div>
        <a
          href={DISCORD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-2 bg-white text-[#5865F2] font-bold px-6 py-3 rounded-full hover:bg-indigo-50 transition-colors"
        >
          参加する
          <DiscordIcon className="w-4 h-4" />
        </a>
      </div>
    )
  }

  // ─── フル版（トップページのセクション） ──────────────────────
  return (
    <section className="py-20 bg-[#404EED] text-white relative overflow-hidden">
      {/* 背景装飾: 薄いマーキーテキスト */}
      <div className="absolute inset-0 flex items-center overflow-hidden pointer-events-none select-none opacity-[0.06]" aria-hidden="true">
        <div className="marquee-track" style={{ animationDuration: '40s' }}>
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className="text-white font-black whitespace-nowrap px-8 text-[8rem]">
              DISCORD
            </span>
          ))}
        </div>
      </div>

      <div className="relative site-container">
        <div className="max-w-2xl mx-auto text-center">
          {/* Discord アイコン */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-3xl bg-white/15 flex items-center justify-center">
              <DiscordIcon className="w-11 h-11 text-white" />
            </div>
          </div>

          {/* テキスト */}
          <h2 className="text-3xl sm:text-4xl font-black mb-4 leading-tight">{title}</h2>
          <p className="text-indigo-200 text-base sm:text-lg leading-relaxed mb-10 max-w-lg mx-auto">
            {description}
          </p>

          {/* ボタン */}
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white text-[#5865F2] font-black text-lg px-10 py-4 rounded-full hover:bg-indigo-50 transition-all hover:scale-105 shadow-xl"
          >
            <DiscordIcon className="w-5 h-5" />
            Discordサーバーに参加する
          </a>

          <p className="mt-5 text-indigo-300 text-sm">無料で参加できます</p>
        </div>
      </div>
    </section>
  )
}
