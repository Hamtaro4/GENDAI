'use client'

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// HeroSlider — トップページの全画面ヒーロースライダー
//
// 【画像の設定】
//   src/data/hero.ts を編集してください
//
// 【スライド間隔の変更】
//   SLIDE_INTERVAL_MS を変更（デフォルト: 5000ms = 5秒）
//
// 【機能一覧】
//   - 複数画像をクロスフェードで自動切り替え
//   - パララックス効果（スクロールで背景がゆっくり動く）
//   - 各スライドに個別タイトル・ボタンを設定可能（hero.ts で設定）
//   - ホバー時にスライド自動切り替えを一時停止
//   - 前へ / 次へ ボタン + ドットインジケーターで手動切り替え
//   - Discord / 各ページへのCTAボタンをスライドごとに設定可能
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { heroSlides } from '@/data/hero'
import { DISCORD_URL } from '@/lib/constants'

// ─── 定数 ────────────────────────────────────────────────────

/** スライドが自動で次へ切り替わる間隔（ミリ秒）*/
const SLIDE_INTERVAL_MS = 5000

/** パララックス強度（0 = なし、0.25 = 25%の速度差） */
const PARALLAX_STRENGTH = 0.25

/** スライドにタイトルが設定されていない場合のデフォルトテキスト */
const DEFAULT_TITLE = '現代建築の魅力を、\n次のビルダーへ。'

/** スライドにサブタイトルが設定されていない場合のデフォルトテキスト */
const DEFAULT_SUBTITLE =
  'Minecraftで現代都市を作る人たちのポータルサイト。\nギャラリー・都市紹介・建築テクニック・コミュニティ情報を発信中。'

// ─── Discord アイコン SVG ──────────────────────────────────
function DiscordIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.042.03.052a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  )
}

// ─── ヘルパー: ctaHref を解決（'discord' → DISCORD_URL） ──
function resolveCta(href: string | undefined): { url: string; isExternal: boolean } {
  if (!href) return { url: '/gallery', isExternal: false }
  if (href === 'discord') return { url: DISCORD_URL, isExternal: true }
  const isExternal = href.startsWith('http')
  return { url: href, isExternal }
}

// ─── メインコンポーネント ──────────────────────────────────
export function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  // ─── スライド切り替えロジック ─────────────────────────────
  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % heroSlides.length)
  }, [])

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }, [])

  // 自動切り替えタイマー（ホバー中は一時停止）
  useEffect(() => {
    if (isPaused || heroSlides.length <= 1) return
    const timer = setInterval(goToNext, SLIDE_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [isPaused, goToNext])

  // ─── パララックス: スクロール量を取得 ─────────────────────
  useEffect(() => {
    // passive: true によりスクロールのブロッキングを防止
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // スクロール量 × 強度 = 背景画像の移動オフセット
  const parallaxOffset = scrollY * PARALLAX_STRENGTH

  // 現在のスライドのテキスト（設定がなければデフォルト値を使用）
  const slide = heroSlides[currentIndex]
  const titleText   = slide.title    ?? DEFAULT_TITLE
  const subtitleText = slide.subtitle ?? DEFAULT_SUBTITLE
  const ctaLabel    = slide.ctaLabel  ?? 'ギャラリーを見る'
  const { url: ctaUrl, isExternal } = resolveCta(slide.ctaHref)

  return (
    <section
      className="relative h-screen min-h-[600px] overflow-hidden bg-teal-900"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="ヒーロースライダー"
    >

      {/* ─── 背景スライド画像（クロスフェード） ─────────────────── */}
      {heroSlides.map((s, index) => (
        <div
          key={s.src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden={index !== currentIndex}
        >
          {/* パララックス: 画像を少し大きくして上下にオフセット */}
          <div
            className="absolute inset-0 parallax-layer"
            style={{
              transform: `translateY(${parallaxOffset}px) scale(1.12)`,
              transformOrigin: 'center top',
            }}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              className="object-cover"
              priority={index === 0}
              sizes="100vw"
            />
          </div>

          {/* グラデーションオーバーレイ（テキスト可読性のため） */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/75" />

          {/* 画像キャプション（右下） */}
          {s.caption && (
            <div className="absolute bottom-16 right-6 text-white/50 text-xs font-medium tracking-wider">
              {s.caption}
            </div>
          )}
        </div>
      ))}

      {/* ─── 背景マーキーテキスト（巨大タイポグラフィ） ────────── */}
      <div
        className="marquee-container absolute inset-0 flex items-center overflow-hidden pointer-events-none select-none"
        aria-hidden="true"
      >
        <div className="marquee-track opacity-[0.06]" style={{ animationDuration: '35s' }}>
          {Array.from({ length: 8 }, (_, i) => (
            <span
              key={i}
              className="text-white font-black whitespace-nowrap px-8"
              style={{ fontSize: 'clamp(80px, 15vw, 180px)' }}
            >
              BEYOND THE BLOCKS.
            </span>
          ))}
        </div>
      </div>

      {/* ─── コンテンツ（タイトル・ボタン）────────────────────── */}
      <div className="relative h-full flex flex-col justify-end pb-20 sm:pb-24">
        <div className="site-container">

          {/* サブタイトル — コミュニティ名表示 */}
          <p className="text-teal-300 text-xs font-bold tracking-[0.3em] uppercase mb-5 opacity-90">
            MAC — Minecraft 現代建築コミュニティ
          </p>

          {/* メインタイトル（\n を <br /> に変換） */}
          <h1
            className="font-black text-white leading-none mb-6"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}
          >
            {titleText.split('\n').map((line, i, arr) => (
              <span key={i}>
                {i === 1 ? <span className="text-teal-400">{line}</span> : line}
                {i < arr.length - 1 && <br />}
              </span>
            ))}
          </h1>

          {/* サブタイトル */}
          <p className="text-white/75 text-base sm:text-lg max-w-xl mb-10 leading-relaxed">
            {subtitleText.split('\n').map((line, i) => (
              <span key={i}>{line}{i === 0 && <br />}</span>
            ))}
          </p>

          {/* CTA ボタン群 */}
          <div className="flex flex-wrap gap-3">

            {/* スライドごとのメイン CTA */}
            {isExternal ? (
              <a
                href={ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#5865F2] text-white font-bold px-6 py-3 rounded-full hover:bg-[#4752c4] transition-colors shadow-lg"
              >
                <DiscordIcon />
                {ctaLabel}
              </a>
            ) : (
              <Link
                href={ctaUrl}
                className="inline-flex items-center gap-2 bg-white text-teal-800 font-bold px-6 py-3 rounded-full hover:bg-teal-50 transition-colors shadow-lg"
              >
                {ctaLabel}
                <ArrowRight size={16} />
              </Link>
            )}

            {/* Discord 参加ボタン（常に表示） */}
            {ctaUrl !== DISCORD_URL && (
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#5865F2] text-white font-bold px-6 py-3 rounded-full hover:bg-[#4752c4] transition-colors shadow-lg"
              >
                <DiscordIcon />
                Discordで参加
              </a>
            )}

            {/* コミュニティについてボタン（常に表示） */}
            <Link
              href="/about"
              className="inline-flex items-center gap-2 border-2 border-white/50 text-white font-bold px-6 py-3 rounded-full hover:bg-white/10 hover:border-white transition-colors"
            >
              コミュニティについて
            </Link>
          </div>
        </div>
      </div>

      {/* ─── 前へ / 次へ ボタン ──────────────────────────────── */}
      {heroSlides.length > 1 && (
        <>
          <button
            onClick={goToPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-black/30 text-white hover:bg-black/60 transition-colors backdrop-blur-sm"
            aria-label="前のスライドへ"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-black/30 text-white hover:bg-black/60 transition-colors backdrop-blur-sm"
            aria-label="次のスライドへ"
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}

      {/* ─── ドットインジケーター ────────────────────────────── */}
      {heroSlides.length > 1 && (
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2"
          role="tablist"
          aria-label="スライドナビゲーション"
        >
          {heroSlides.map((s, index) => (
            <button
              key={index}
              role="tab"
              aria-selected={index === currentIndex}
              aria-label={`スライド ${index + 1}: ${s.alt}`}
              onClick={() => setCurrentIndex(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'w-8 bg-white'
                  : 'w-1.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      )}

      {/* ─── スクロールを促す矢印 ────────────────────────────── */}
      <div
        className="absolute bottom-8 right-8 flex flex-col items-center gap-1 text-white/40 animate-bounce"
        aria-hidden="true"
      >
        <span className="text-[10px] font-medium tracking-widest uppercase rotate-90 origin-center">
          Scroll
        </span>
      </div>

    </section>
  )
}
