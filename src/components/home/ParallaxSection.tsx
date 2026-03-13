'use client'

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ParallaxSection — スクロール量に応じてゆっくり動くラッパー
//
// 【使い方】
//   <ParallaxSection speed={0.1}>
//     <p>スクロールに合わせてゆっくり動く要素</p>
//   </ParallaxSection>
//
// 【speed の目安】
//   0.05 = ほぼ止まっている（大きな背景テキストなど）
//   0.10 = ゆっくり（テキストブロック向け）
//   0.20 = やや速め（前景の画像など）
//   負の値（-0.05）= 逆方向に動く
//
// 【仕組み】
//   window.scrollY にスピードを掛けた値を translateY に適用する。
//   passive: true でスクロールパフォーマンスを最適化している。
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { useEffect, useRef, useState, useCallback } from 'react'

interface ParallaxSectionProps {
  children: React.ReactNode
  /** スクロール速度係数（0.05〜0.25 推奨） */
  speed?: number
  className?: string
}

export function ParallaxSection({
  children,
  speed = 0.1,
  className = '',
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [offsetY, setOffsetY] = useState(0)
  const rafRef = useRef<number | null>(null)

  // スクロールハンドラー（requestAnimationFrame でバッファリングして滑らかに）
  const handleScroll = useCallback(() => {
    if (rafRef.current !== null) return
    rafRef.current = requestAnimationFrame(() => {
      const el = ref.current
      if (!el) { rafRef.current = null; return }

      // 要素のビューポート内での位置を取得
      const rect = el.getBoundingClientRect()
      const centerY = rect.top + rect.height / 2
      const viewportCenter = window.innerHeight / 2

      // スクリーン中央からの距離 × speed でオフセットを計算
      const distance = centerY - viewportCenter
      setOffsetY(distance * speed)

      rafRef.current = null
    })
  }, [speed])

  useEffect(() => {
    // passive: true でスクロールのブロッキングを防止
    window.addEventListener('scroll', handleScroll, { passive: true })
    // マウント時に初回計算
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [handleScroll])

  return (
    <div ref={ref} className={`parallax-layer overflow-hidden ${className}`}>
      <div
        style={{ transform: `translateY(${offsetY}px)` }}
        className="w-full h-full"
      >
        {children}
      </div>
    </div>
  )
}
