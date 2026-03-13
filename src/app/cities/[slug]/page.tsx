import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { TagBadge } from '@/components/common/TagBadge'
import { SnsLinks } from '@/components/common/SnsLinks'
import { SectionTitle } from '@/components/common/SectionTitle'
import { ClientImage } from '@/components/common/ClientImage'
import { cities, getCityBySlug } from '@/data/cities'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return cities.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const city = getCityBySlug(slug)
  if (!city) return {}
  return {
    title: `${city.name} (${city.nameRomaji})`,
    description: city.catchphrase,
    openGraph: {
      title: `${city.name} | Minecraft Gendai Community`,
      description: city.description,
      images: [{ url: city.coverImage }],
    },
  }
}

export default async function CityDetailPage({ params }: Props) {
  const { slug } = await params
  const city = getCityBySlug(slug)
  if (!city) notFound()

  return (
    <div>
      {/* Cover image */}
      <div className="relative h-64 sm:h-80 lg:h-96 bg-teal-200 overflow-hidden">
        <ClientImage
          src={city.coverImage}
          alt={`${city.name}のカバー画像`}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
          <Link
            href="/cities"
            className="inline-flex items-center gap-1 text-white/80 text-sm mb-3 hover:text-white transition-colors"
          >
            <ArrowLeft size={14} />
            都市一覧に戻る
          </Link>
          <div className="flex items-end gap-4">
            {/* Logo */}
            <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-white shadow shrink-0">
              <ClientImage
                src={city.logoImage}
                alt={`${city.name}のロゴ`}
                fill
                className="object-contain p-1"
                sizes="64px"
              />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">
                {city.name}
              </h1>
              <p className="text-teal-200 text-sm font-medium">{city.nameRomaji}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="site-container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {city.tags.map((tag) => (
                <TagBadge key={tag} tag={tag} />
              ))}
            </div>

            {/* Description */}
            <div>
              <p className="text-xl font-bold text-teal-700 mb-3">{city.catchphrase}</p>
              <p className="text-gray-700 leading-relaxed">{city.description}</p>
            </div>

            {/* Scene gallery */}
            {city.scenes.length > 0 && (
              <div>
                <SectionTitle title="フォトギャラリー" titleEn="GALLERY" />
                <div className="grid grid-cols-2 gap-3">
                  {city.scenes.map((scene, i) => (
                    <div
                      key={i}
                      className={`relative rounded-lg overflow-hidden bg-teal-50 ${
                        i === 0 ? 'col-span-2 aspect-video' : 'aspect-gallery'
                      }`}
                    >
                      <ClientImage
                        src={scene.src}
                        alt={scene.alt}
                        fill
                        className="object-cover"
                        sizes={i === 0 ? '100vw' : '50vw'}
                      />
                      {scene.caption && (
                        <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-2">
                          {scene.caption}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Info card */}
            <div className="bg-teal-50 rounded-xl p-6 space-y-4">
              <h2 className="font-black text-gray-900">都市情報</h2>
              {city.startedAt && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="font-medium w-20 shrink-0">制作開始</span>
                  <span>{city.startedAt}</span>
                </div>
              )}
            </div>

            {/* Join */}
            {city.joinUrl && (
              <div className="bg-white rounded-xl border border-teal-200 p-6">
                <h2 className="font-black text-gray-900 mb-3">参加する</h2>
                <p className="text-sm text-gray-600 mb-4">
                  この都市への参加希望はリンク先よりご確認ください。
                </p>
                <a
                  href={city.joinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-teal-600 text-white font-bold px-5 py-2.5 rounded-lg hover:bg-teal-700 transition-colors text-sm w-full justify-center"
                >
                  参加詳細を見る
                  <ExternalLink size={14} />
                </a>
              </div>
            )}

            {/* SNS */}
            {Object.values(city.sns).some(Boolean) && (
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                <h2 className="font-black text-gray-900 mb-4">SNS・リンク</h2>
                <SnsLinks sns={city.sns} layout="vertical" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
