'use client'

import { useState } from 'react'
import { ArticleCard } from '@/components/articles/ArticleCard'
import { articles } from '@/data/articles'
import type { ArticleTag } from '@/types'

const ALL_TAGS: ArticleTag[] = [
  '建築テクニック',
  'インタビュー',
  '都市紹介',
  'コラム',
  '初心者向け',
  '解説',
]

export function ArticlesClient() {
  const [activeTag, setActiveTag] = useState<string>('すべて')

  const sorted = [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
  const filtered =
    activeTag === 'すべて'
      ? sorted
      : sorted.filter((a) => a.tags.includes(activeTag as ArticleTag))

  return (
    <div className="site-container py-12">
      {/* Tag filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {['すべて', ...ALL_TAGS].map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
              activeTag === tag
                ? 'bg-teal-600 text-white border-teal-600'
                : 'bg-white text-gray-600 border-gray-200 hover:border-teal-300 hover:text-teal-600'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <p className="text-lg font-medium">このタグの記事はまだありません</p>
        </div>
      )}
    </div>
  )
}
