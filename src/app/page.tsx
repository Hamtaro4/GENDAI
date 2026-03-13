// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// トップページ (/)
//
// セクション構成:
//   1. HeroSlider          — 全画面スライダー（複数画像 + パララックス）
//   2. Features            — 見る / 学ぶ / 参加する
//   3. Featured Articles   — 特集記事（エディトリアルグリッド）
//   4. Gallery             — 作品プレビュー（不均等グリッド）
//   5. Cities              — 都市一覧
//   6. DiscordCta          — Discord 参加バナー
//   7. Latest Articles     — 最新記事
//   8. News + Contact      — お知らせ & お問い合わせ（2カラム）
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
  // ─── データ取得（全て static generation） ─────────────────
  const featuredCities   = getFeaturedCities()
  const featuredArticles = getFeaturedArticles()
  const latestArticles   = getLatestArticles(3)
  const latestNews       = getLatestNews(3)
  // ギャラリーは全件渡してクライアント側でランダムに6枚表示（RandomGalleryGrid）
  const allGalleryItems  = galleryItems

  return (
    <div className="overflow-x-hidden">

      {/* ════════════════════════════════════════════════════
          1. ヒーロースライダー
          画像設定: src/data/hero.ts を編集
          Discord URL: src/lib/constants.ts の DISCORD_URL を編集
          ════════════════════════════════════════════════════ */}
      <HeroSlider />



      {/* ════════════════════════════════════════════════════
          2. フィーチャーカード — 見る / 学ぶ / 参加する
          カードのテキスト・アイコン・リンク先:
          このファイル下部の FEATURES 定数を編集
          ════════════════════════════════════════════════════ */}
      <section className="bg-teal-50 py-10">
        <div className="site-container">
          {/* items-stretch でカードの高さをグリッド行に揃える */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
            {FEATURES.map((feature, index) => (
              // h-full でカード自体もフル高さに伸ばす
              <ScrollReveal key={feature.href} delay={index * 100} className="h-full">
                <Link
                  href={feature.href}
                  // h-full: 縦幅を全カード同じにする / card-text-invert: ホバーで色反転
                  className="group flex items-center gap-4 bg-white p-5 rounded-2xl shadow-sm card-lift card-text-invert h-full"
                >
                  <span className="text-3xl shrink-0">{feature.icon}</span>
                  <div className="min-w-0">
                    <p className="font-black">{feature.title}</p>
                    <p className="text-sm mt-0.5 opacity-60">{feature.description}</p>
                  </div>
                  <ChevronRight
                    size={16}
                    className="ml-auto shrink-0 opacity-30 group-hover:opacity-80 group-hover:translate-x-1 transition-all"
                  />
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          4. 特集記事 — 雑誌風エディトリアルグリッド
             1枚目が縦長 (2行分)、2枚目以降が横並び
          ════════════════════════════════════════════════════ */}
      {featuredArticles.length > 0 && (
        <section className="py-20">
          <div className="site-container">
            <ScrollReveal>
              <div className="flex items-end justify-between mb-10">
                <SectionTitle title="特集記事" titleEn="FEATURE" />
                <Link
                  href="/articles"
                  className="text-sm text-teal-600 font-medium flex items-center gap-1 hover:text-teal-800 transition-colors pb-1"
                >
                  すべて見る <ChevronRight size={14} />
                </Link>
              </div>
            </ScrollReveal>

            {/* feature-editorial-grid: globals.css で定義した雑誌風グリッド */}
            <div className="feature-editorial-grid">
              {featuredArticles.slice(0, 3).map((article, index) => (
                <ScrollReveal key={article.slug} delay={index * 120}>
                  <ArticleCard article={article} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════
          5. ギャラリープレビュー — 不均等エディトリアルグリッド
             最初の画像が 2×2 の大きなサイズ、残り4枚は均等
             パララックス: 各画像がスクロール速度差で動く
          ════════════════════════════════════════════════════ */}
      {allGalleryItems.length > 0 && (
        <section className="py-20 bg-gray-950 text-white">
          <div className="site-container">
            <ScrollReveal>
              <div className="flex items-end justify-between mb-10">
                <SectionTitle
                  title="作品ギャラリー"
                  titleEn="GALLERY"
                  className="[&_h2]:text-white [&_p]:text-teal-400"
                />
                <Link
                  href="/gallery"
                  className="text-sm text-teal-400 font-medium flex items-center gap-1 hover:text-teal-300 transition-colors pb-1"
                >
                  すべて見る <ChevronRight size={14} />
                </Link>
              </div>
            </ScrollReveal>

            {/* ページ表示のたびにランダムで6枚を選んで表示（RandomGalleryGrid） */}
            <RandomGalleryGrid items={allGalleryItems} count={6} />
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════
          6. 都市一覧
          パララックス: カードがスクロールに合わせてずれて登場
          ════════════════════════════════════════════════════ */}
      <section className="py-20">
        <div className="site-container">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-10">
              <SectionTitle title="都市一覧" titleEn="CITIES" />
              <Link
                href="/cities"
                className="text-sm text-teal-600 font-medium flex items-center gap-1 hover:text-teal-800 transition-colors pb-1"
              >
                すべて見る <ChevronRight size={14} />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCities.map((city, index) => (
              // 奇数番 / 偶数番で direction を変えてエディトリアル感を出す
              <ScrollReveal
                key={city.slug}
                direction={index % 2 === 0 ? 'left' : 'right'}
                delay={index * 80}
              >
                <CityCard city={city} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          7. Discord 参加バナー
          URL 変更: src/lib/constants.ts の DISCORD_URL を編集
          ════════════════════════════════════════════════════ */}
      <DiscordCta />

      {/* ════════════════════════════════════════════════════
          8. 最新記事
          ════════════════════════════════════════════════════ */}
      <section className="py-20 bg-gray-50">
        <div className="site-container">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-10">
              <SectionTitle title="最新記事" titleEn="ARTICLES" />
              <Link
                href="/articles"
                className="text-sm text-teal-600 font-medium flex items-center gap-1 hover:text-teal-800 transition-colors pb-1"
              >
                すべて見る <ChevronRight size={14} />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestArticles.map((article, index) => (
              <ScrollReveal key={article.slug} delay={index * 100}>
                <ArticleCard article={article} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          9. お知らせ + お問い合わせ CTA（2カラム）
          ════════════════════════════════════════════════════ */}
      <section className="py-20">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* お知らせ（2/3 幅） */}
            <div className="lg:col-span-2">
              <ScrollReveal>
                <div className="flex items-end justify-between mb-8">
                  <SectionTitle title="お知らせ" titleEn="NEWS" />
                  <Link
                    href="/news"
                    className="text-sm text-teal-600 font-medium flex items-center gap-1 hover:text-teal-800 transition-colors pb-1"
                  >
                    すべて見る <ChevronRight size={14} />
                  </Link>
                </div>
              </ScrollReveal>

              <div className="divide-y divide-gray-100 border border-gray-100 rounded-2xl overflow-hidden bg-white">
                {latestNews.map((item, index) => (
                  <ScrollReveal key={item.id} delay={index * 80}>
                    <div className="flex items-start gap-4 px-5 py-4 hover:bg-teal-50/50 transition-colors">
                      <span className="text-xs text-gray-400 whitespace-nowrap pt-0.5 w-24 shrink-0">
                        {item.date}
                      </span>
                      <div className="min-w-0 flex-1">
                        <TagBadge tag={item.category} className="mb-1" />
                        <p className="text-sm font-medium text-gray-800 truncate">
                          {item.link ? (
                            item.link.startsWith('http') ? (
                              <a
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-teal-700 transition-colors"
                              >
                                {item.title}
                              </a>
                            ) : (
                              <Link href={item.link} className="hover:text-teal-700 transition-colors">
                                {item.title}
                              </Link>
                            )
                          ) : (
                            item.title
                          )}
                        </p>
                      </div>
                      {item.isNew && (
                        <span className="text-xs font-bold text-white bg-red-500 px-1.5 py-0.5 rounded shrink-0">
                          NEW
                        </span>
                      )}
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            {/* お問い合わせ CTA（1/3 幅） */}
            <ScrollReveal delay={200} direction="right">
              <div className="bg-teal-800 text-white rounded-2xl p-8 flex flex-col h-full min-h-[280px]">
                <p className="text-teal-300 text-xs font-bold tracking-widest uppercase mb-3">
                  Contact
                </p>
                <h3 className="text-xl font-black mb-3 leading-tight">
                  あなたの都市・作品を
                  <br />
                  紹介しませんか？
                </h3>
                <p className="text-teal-200 text-sm leading-relaxed flex-1">
                  コミュニティへの参加・掲載申請はお問い合わせフォームより受け付けています。
                </p>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center justify-center gap-2 bg-white text-teal-800 font-bold px-6 py-3 rounded-full hover:bg-teal-50 transition-colors text-sm"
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
