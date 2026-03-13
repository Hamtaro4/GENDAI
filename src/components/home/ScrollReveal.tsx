'use client'

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ScrollReveal — スクロールに連動してフェードイン表示するラッパー
//
// 【使い方】
//   <ScrollReveal>
//     <p>スクロールで見えたときにふわっと下から表示</p>
//   </ScrollReveal>
//
//   <ScrollReveal direction="left" delay={200}>
//     <p>左から遅れてフェードイン（スタッガーアニメーション）</p>
//   </ScrollReveal>
//
// 【direction の選択肢】
//   'up'    = 下から上へ（デフォルト）
//   'left'  = 左から右へ
//   'right' = 右から左へ
//
// 【delay について】
//   複数の要素を順番にずらして表示したいときに使う。
//   例: delay={0}, delay={100}, delay={200} と増やしていくと
//       左から順番にふわっと表示される。
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { useEffect, useRef } from 'react'

interface ScrollRevealProps {
  children: React.ReactNode
  /** フェードインの方向: 'up'（下から）/ 'left'（左から）/ 'right'（右から） */
  direction?: 'up' | 'left' | 'right'
  /** アニメーション開始までの遅延（ミリ秒）。スタッガー効果に使用 */
  delay?: number
  className?: string
}

// direction に対応する CSS クラスのマップ
const DIRECTION_CLASS: Record<NonNullable<ScrollRevealProps['direction']>, string> = {
  up:    'scroll-reveal',
  left:  'scroll-reveal-left',
  right: 'scroll-reveal-right',
}

export function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // IntersectionObserver: 要素が画面の 10% 以上見えたらアニメーション開始
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        // 指定遅延後に is-visible クラスを付けてフェードイン
        setTimeout(() => {
          el.classList.add('is-visible')
        }, delay)
        // 一度表示したら監視を解除（ページ外に出ても再アニメーションしない）
        observer.unobserve(el)
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  const baseClass = DIRECTION_CLASS[direction]

  return (
    <div ref={ref} className={`${baseClass} ${className}`}>
      {children}
    </div>
  )
}
