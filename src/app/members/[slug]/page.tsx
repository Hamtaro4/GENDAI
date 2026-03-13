import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { SnsLinks } from '@/components/common/SnsLinks'
import { SectionTitle } from '@/components/common/SectionTitle'
import { TagBadge } from '@/components/common/TagBadge'
import { ClientImage } from '@/components/common/ClientImage'
import { members, getMemberBySlug } from '@/data/members'
import { getCityBySlug } from '@/data/cities'
import { getGalleryItemsByMember } from '@/data/gallery'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return members.map((m) => ({ slug: m.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const member = getMemberBySlug(slug)
  if (!member) return {}
  return {
    title: `${member.name}`,
    description: member.bio.slice(0, 150),
    openGraph: {
      title: `${member.name} | Minecraft Gendai Community`,
      description: member.bio.slice(0, 150),
      images: [{ url: member.avatarImage }],
    },
  }
}

export default async function MemberDetailPage({ params }: Props) {
  const { slug } = await params
  const member = getMemberBySlug(slug)
  if (!member) notFound()

  const works = getGalleryItemsByMember(slug)
  const affiliatedCities = member.affiliatedCities
    .map((s) => getCityBySlug(s))
    .filter(Boolean) as NonNullable<ReturnType<typeof getCityBySlug>>[]

  return (
    <div>
      {/* Header */}
      <div className="bg-teal-700 text-white py-12">
        <div className="site-container">
          <Link
            href="/about"
            className="inline-flex items-center gap-1 text-teal-200 text-sm mb-6 hover:text-white transition-colors"
          >
            <ArrowLeft size={14} />
            メンバー一覧に戻る
          </Link>
          <div className="flex items-center gap-6">
            <div className="relative w-24 h-24 rounded-full overflow-hidden bg-teal-600 shrink-0 border-4 border-teal-400">
              <ClientImage
                src={member.avatarImage}
                alt={`${member.name}のアバター`}
                fill
                className="object-cover"
                priority
                sizes="96px"
              />
            </div>
            <div>
              <h1 className="text-3xl font-black mb-1">{member.name}</h1>
              {member.nameRomaji && (
                <p className="text-teal-300 text-sm mb-2">{member.nameRomaji}</p>
              )}
              <div className="flex flex-wrap gap-1">
                {member.role.map((r) => (
                  <Badge key={r} className="bg-teal-500 text-white text-xs">
                    {r}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="site-container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <SectionTitle title="プロフィール" titleEn="PROFILE" />
              <p className="text-gray-700 leading-relaxed">{member.bio}</p>
            </div>

            {works.length > 0 && (
              <div>
                <SectionTitle title="作品" titleEn="WORKS" />
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {works.map((item) => (
                    <div
                      key={item.id}
                      className="relative aspect-gallery rounded-lg overflow-hidden bg-teal-50"
                    >
                      <ClientImage
                        src={item.src}
                        alt={item.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 50vw, 33vw"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                        <TagBadge tag={item.category} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* SNS */}
            {Object.values(member.sns).some(Boolean) && (
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                <h2 className="font-black text-gray-900 mb-4">SNS・リンク</h2>
                <SnsLinks sns={member.sns} layout="vertical" />
              </div>
            )}

            {/* Cities */}
            {affiliatedCities.length > 0 && (
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                <h2 className="font-black text-gray-900 mb-4">参加都市</h2>
                <div className="flex flex-col gap-3">
                  {affiliatedCities.map((city) => (
                    <Link
                      key={city.slug}
                      href={`/cities/${city.slug}`}
                      className="flex items-center gap-3 group"
                    >
                      <div className="relative w-10 h-10 rounded bg-teal-100 overflow-hidden shrink-0">
                        <ClientImage
                          src={city.logoImage}
                          alt={`${city.name}のロゴ`}
                          fill
                          className="object-contain p-1"
                          sizes="40px"
                        />
                      </div>
                      <div>
                        <p className="font-bold text-sm text-gray-900 group-hover:text-teal-700 transition-colors">
                          {city.name}
                        </p>
                        <p className="text-xs text-gray-400">{city.nameRomaji}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
