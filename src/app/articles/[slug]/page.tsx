import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { TagBadge } from '@/components/common/TagBadge'
import { SnsLinks } from '@/components/common/SnsLinks'
import { ClientImage } from '@/components/common/ClientImage'
import { articles, getArticleBySlug } from '@/data/articles'
import { getMemberBySlug } from '@/data/members'
import { SITE_NAME, SITE_URL } from '@/lib/constants'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) return {}
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: `${article.title} | ${SITE_NAME}`,
      description: article.excerpt,
      type: 'article',
      publishedTime: article.publishedAt,
      images: [{ url: article.coverImage }],
    },
  }
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  const author = getMemberBySlug(article.authorSlug)

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: author ? { '@type': 'Person', name: author.name } : undefined,
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    image: `${SITE_URL}${article.coverImage}`,
  }

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Cover */}
      <div className="relative h-64 sm:h-80 lg:h-[420px] bg-teal-100 overflow-hidden">
        <ClientImage
          src={article.coverImage}
          alt={article.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <Link
            href="/articles"
            className="inline-flex items-center gap-1 text-white/70 text-sm mb-4 hover:text-white transition-colors"
          >
            <ArrowLeft size={14} />
            記事一覧に戻る
          </Link>
          <div className="flex flex-wrap gap-2 mb-3">
            {article.tags.map((tag) => (
              <TagBadge key={tag} tag={tag} />
            ))}
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight max-w-3xl">
            {article.title}
          </h1>
        </div>
      </div>

      <div className="site-container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Article body */}
          <div className="lg:col-span-2">
            {/* Meta */}
            <div className="flex items-center justify-between flex-wrap gap-4 mb-8 pb-8 border-b border-gray-100">
              {author && (
                <Link href={`/members/${author.slug}`} className="flex items-center gap-3 group">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden bg-teal-100 shrink-0">
                    <ClientImage
                      src={author.avatarImage}
                      alt={`${author.name}のアバター`}
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-gray-900 group-hover:text-teal-700 transition-colors">
                      {author.name}
                    </p>
                    <p className="text-xs text-gray-400">{author.role.join(' / ')}</p>
                  </div>
                </Link>
              )}
              <div className="text-sm text-gray-400">
                <span>{formatDate(article.publishedAt)}</span>
                {article.updatedAt && (
                  <span className="ml-3 text-xs">更新: {formatDate(article.updatedAt)}</span>
                )}
              </div>
            </div>

            {/* Content */}
            <div
              className="prose prose-teal max-w-none prose-headings:font-black prose-h2:text-xl prose-p:leading-relaxed prose-p:text-gray-700"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {author && Object.values(author.sns).some(Boolean) && (
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                <h2 className="font-black text-gray-900 mb-1">{author.name}</h2>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2">{author.bio}</p>
                <SnsLinks sns={author.sns} layout="vertical" size="sm" />
                <Link
                  href={`/members/${author.slug}`}
                  className="mt-4 block text-center text-sm text-teal-600 hover:text-teal-800 font-medium"
                >
                  プロフィールを見る →
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
