import type { Metadata } from 'next'
import Link from 'next/link'
import { ExternalLink } from 'lucide-react'
import { PageHero } from '@/components/common/PageHero'
import { TagBadge } from '@/components/common/TagBadge'
import { newsItems } from '@/data/news'

export const metadata: Metadata = {
  title: 'お知らせ',
  description: 'Minecraft現代建築コミュニティのお知らせ・更新情報をまとめています。',
}

export default function NewsPage() {
  const sorted = [...newsItems].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div>
      <PageHero
        title="お知らせ"
        titleEn="NEWS"
        subtitle="サイトの更新情報・コミュニティからのお知らせ"
      />

      <div className="site-container py-12">
        <div className="max-w-3xl">
          <div className="flex flex-col divide-y divide-gray-100 border border-gray-100 rounded-xl overflow-hidden bg-white">
            {sorted.map((item) => (
              <div key={item.id} className="p-5 flex items-start gap-4">
                <div className="shrink-0 w-28 text-xs text-gray-400 pt-1">{item.date}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <TagBadge tag={item.category} />
                    {item.isNew && (
                      <span className="text-xs font-bold text-white bg-red-500 px-1.5 py-0.5 rounded">
                        NEW
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-gray-800">
                    {item.link ? (
                      item.link.startsWith('http') ? (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-teal-700 inline-flex items-center gap-1"
                        >
                          {item.title}
                          <ExternalLink size={12} />
                        </a>
                      ) : (
                        <Link href={item.link} className="hover:text-teal-700">
                          {item.title}
                        </Link>
                      )
                    ) : (
                      item.title
                    )}
                  </p>
                  {item.excerpt && (
                    <p className="text-sm text-gray-500 mt-1 leading-relaxed">{item.excerpt}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
