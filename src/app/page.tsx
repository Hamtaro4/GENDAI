// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// トップページ (/)
//
// 【視線フローの設計】
//   Hero（全画面）→ 見る / 学ぶ / 参加する → 作品ギャラリー → 都市 →
//   Discord → 記事 → お知らせ + お問い合わせ
//
// 【セクション優先度】
//   主要（primary）: ギャラリー、都市   ← サイトの核心コンテンツ
//   補助（secondary）: 特集記事、最新記事、お知らせ
//
// 【コンテンツ変更方法】
//   フィーチャーカード: このファイル末尾の FEATURES 定数
//   その他コンテンツ:   src/data/ 配下の各 .ts ファイル
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

import { SectionTitle } from '@/components/common/SectionTitle'
import { CityCard } from '@/components/cities/CityCard'
import { ArticleCard } from '@/components/articles/ArticleCard'
import { TagBadge } from '@/components/common/TagBadge'
import { HeroSlider } from '@/components/home/HeroSlider'
import { ScrollReveal } from '@/components/home/ScrollReveal'
import { DiscordCta } from '@/components/home/DiscordCta'
import { RandomGalleryGrid } from '@/components/home/RandomGalleryGrid'

import { getFeaturedCities } from '@/data/cities'
import { getFeaturedArticles, getLatestArticles } from '@/data/articles'
import { getLatestNews } from '@/data/news'
import { galleryItems } from '@/data/gallery'

export default function Home() {
  const featuredCities   = getFeaturedCities()
  const featuredArticles = getFeaturedArticles()
  const latestArticles   = getLatestArticles(3)
  const latestNews       = getLatestNews(3)
  const allGalleryItems  = galleryItems

  return (
    <div className="overflow-x-hidden">

      {/* ════════════════════════════════════════════════════
          1. ヒーロースライダー
          設定: src/data/hero.ts / src/lib/constants.ts
          ════════════════════════════════════════════════════ */}
      <HeroSlider />

      {/* ════════════════════════════════════════════════════
          2. フィーチャーカード — 見る / 学ぶ / 参加する
          ──────────────────────────────────────────────────
          「見る」(gallery) はこのコミュニティの最大の魅力。
          縦長で主役化し、「学ぶ」「参加する」は横に添える。
          3等分の横並びから → 2カラムの非対称レイアウトへ。
          ════════════════════════════════════════════════════ */}
      <section className="bg-slate-50 py-8 border-b border-slate-100">
        <div className="site-container">
          {/* grid-cols-2 で固定: 「見る」が左列の縦2行、「学ぶ」「参加する」が右列に縦積み */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

            {/* 「見る」— 主役カード: sm以上で縦2行を占有 */}
            <ScrollReveal className="sm:row-span-2 h-full">
              <Link
                href="/gallery"
                className="group relative flex flex-col justify-end bg-gray-900 rounded-xl overflow-hidden h-full min-h-[160px] sm:min-h-[220px] card-lift"
              >
                {/* 背景: テキストのみ（画像がなくても成立するレイアウト） */}
                <div className="absolute inset-0 bg-gradient-to-br from-teal-900 to-gray-900 opacity-90" />
                <div className="relative p-6">
                  <span className="text-4xl mb-3 block">🏙️</span>
                  <p className="font-black text-white text-xl leading-tight mb-1">見る</p>
                  <p className="text-sm text-white/60 leading-relaxed">
                    圧倒的なスケールの現代都市をギャラリーで
                  </p>
                  <div className="card-reveal-layer mt-3 flex items-center gap-1 text-teal-300 text-xs font-semibold">
                    ギャラリーへ <ChevronRight size={12} />
                  </div>
                </div>
              </Link>
            </ScrollReveal>

            {/* 「学ぶ」「参加する」— 補助カード: 白背景でシンプルに */}
            {FEATURES.slice(1).map((feature, index) => (
              <ScrollReveal key={feature.href} delay={(index + 1) * 80} className="h-full">
                <Link
                  href={feature.href}
                  className="group flex items-center gap-4 bg-white p-5 rounded-xl border border-slate-200 card-lift h-full"
                >
                  <span className="text-2xl shrink-0">{feature.icon}</span>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-gray-900">{feature.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{feature.description}</p>
                  </div>
                  <ChevronRight
                    size={14}
                    className="ml-auto shrink-0 text-slate-300 group-hover:text-sky-500 group-hover:translate-x-0.5 transition-all duration-200"
                  />
                </Link>
              </ScrollReveal>
            ))}

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          3. 作品ギャラリー（主要 = primary サイズ）
          ページ表示のたびランダムで 6 枚を選んで表示
          ════════════════════════════════════════════════════ */}
      {allGalleryItems.length > 0 && (
        <section className="py-16 bg-gray-950 text-white">
          <div className="site-container">
            <ScrollReveal>
              <div className="flex items-end justify-between mb-8">
                <SectionTitle
                  title="作品ギャラリー"
                  titleEn="GALLERY"
                  size="primary"
                  className="[&_h2]:text-white [&_p]:text-slate-400"
                />
                <Link
                  href="/gallery"
                  className="text-sm text-slate-400 font-medium flex items-center gap-1 hover:text-white transition-colors pb-1 shrink-0"
                >
                  すべて見る <ChevronRight size={14} />
                </Link>
              </div>
            </ScrollReveal>
            <RandomGalleryGrid items={allGalleryItems} count={6} />
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════
          4. 特集記事（補助 = secondary サイズ）
          ════════════════════════════════════════════════════ */}
      {featuredArticles.length > 0 && (
        <section className="py-14">
          <div className="site-container">
            <ScrollReveal>
              <div className="flex items-end justify-between mb-8">
                <SectionTitle title="特集記事" titleEn="FEATURE" size="secondary" />
                <Link
                  href="/articles"
                  className="text-sm text-slate-400 font-medium flex items-center gap-1 hover:text-gray-900 transition-colors pb-1 shrink-0"
                >
                  すべて見る <ChevronRight size={14} />
                </Link>
              </div>
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredArticles.slice(0, 3).map((article, index) => (
                <ScrollReveal key={article.slug} delay={index * 100}>
                  <ArticleCard article={article} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════
          5. 都市一覧（主要 = primary サイズ）
          ════════════════════════════════════════════════════ */}
      <section className="py-16 bg-slate-50">
        <div className="site-container">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-8">
              <SectionTitle title="都市一覧" titleEn="CITIES" size="primary" />
              <Link
                href="/cities"
                className="text-sm text-slate-400 font-medium flex items-center gap-1 hover:text-gray-900 transition-colors pb-1 shrink-0"
              >
                すべて見る <ChevronRight size={14} />
              </Link>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredCities.map((city, index) => (
              <ScrollReveal
                key={city.slug}
                direction={index % 2 === 0 ? 'left' : 'right'}
                delay={index * 70}
              >
                <CityCard city={city} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          6. Discord 参加バナー
          ════════════════════════════════════════════════════ */}
      <DiscordCta />

      {/* ════════════════════════════════════════════════════
          7. 最新記事（補助 = secondary サイズ）
          ════════════════════════════════════════════════════ */}
      <section className="py-14">
        <div className="site-container">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-8">
              <SectionTitle title="最新記事" titleEn="ARTICLES" size="secondary" />
              <Link
                href="/articles"
                className="text-sm text-slate-400 font-medium flex items-center gap-1 hover:text-gray-900 transition-colors pb-1 shrink-0"
              >
                すべて見る <ChevronRight size={14} />
              </Link>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {latestArticles.map((article, index) => (
              <ScrollReveal key={article.slug} delay={index * 90}>
                <ArticleCard article={article} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          8. お知らせ + お問い合わせ（2カラム）
          ════════════════════════════════════════════════════ */}
      <section className="py-14 border-t border-slate-100">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* お知らせ（2/3 幅） */}
            <div className="lg:col-span-2">
              <ScrollReveal>
                <div className="flex items-end justify-between mb-6">
                  <SectionTitle title="お知らせ" titleEn="NEWS" size="secondary" />
                  <Link
                    href="/news"
                    className="text-sm text-slate-400 font-medium flex items-center gap-1 hover:text-gray-900 transition-colors pb-1 shrink-0"
                  >
                    すべて見る <ChevronRight size={14} />
                  </Link>
                </div>
              </ScrollReveal>

              {latestNews.length > 0 ? (
                <div className="divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden bg-white">
                  {latestNews.map((item, index) => (
                    <ScrollReveal key={item.id} delay={index * 60}>
                      <div className="flex items-start gap-4 px-5 py-4 hover:bg-slate-50 transition-colors">
                        {/* 日付（固定幅なし → whitespace-nowrap で折り返し防止のみ） */}
                        <span className="text-xs text-slate-400 whitespace-nowrap pt-0.5 shrink-0">
                          {item.date}
                        </span>
                        <div className="min-w-0 flex-1">
                          <TagBadge tag={item.category} className="mb-1.5" />
                          <p className="text-sm font-medium text-gray-800 truncate">
                            {item.link ? (
                              item.link.startsWith('http') ? (
                                <a
                                  href={item.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="hover:text-sky-600 transition-colors"
                                >
                                  {item.title}
                                </a>
                              ) : (
                                <Link href={item.link} className="hover:text-sky-600 transition-colors">
                                  {item.title}
                                </Link>
                              )
                            ) : (
                              item.title
                            )}
                          </p>
                        </div>
                        {/* NEWバッジ: notice 色（red）は警告の唯一の色 */}
                        {item.isNew && (
                          <span className="text-[10px] font-bold text-white bg-red-500 px-1.5 py-0.5 rounded shrink-0">
                            NEW
                          </span>
                        )}
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-400 py-6">お知らせはありません</p>
              )}
            </div>

            {/* お問い合わせ CTA（1/3 幅） */}
            <ScrollReveal delay={150} direction="right">
              {/* action color（sky）でなく teal を使うのは「ブランドCTA」の文脈のため */}
              <div className="bg-teal-800 text-white rounded-xl p-7 flex flex-col h-full min-h-[240px]">
                <p className="text-teal-300/70 text-[11px] font-semibold tracking-[0.18em] uppercase mb-3">
                  Contact
                </p>
                <h3 className="text-lg font-black mb-3 leading-snug">
                  あなたの都市・作品を<br />紹介しませんか？
                </h3>
                <p className="text-teal-200 text-sm leading-relaxed flex-1">
                  コミュニティへの参加・掲載申請はお問い合わせフォームより受け付けています。
                </p>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center justify-center gap-2 bg-white text-teal-800 font-bold px-5 py-2.5 rounded-lg hover:bg-teal-50 transition-colors text-sm"
                >
                  お問い合わせ
                  <ChevronRight size={14} />
                </Link>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

    </div>
  )
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// フィーチャーカードのデータ
// アイコン・テキスト・リンク先をここで変更できます
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const FEATURES = [
  {
    icon: '🏙️',
    title: '見る',
    description: '圧倒的なスケールの現代都市をギャラリーで',
    href: '/gallery',
  },
  {
    icon: '📖',
    title: '学ぶ',
    description: '建築テクニック・都市設計をコラムで解説',
    href: '/articles',
  },
  {
    icon: '🛠️',
    title: '参加する',
    description: 'コミュニティに参加して一緒に作ろう',
    href: '/cities',
  },
] as const
