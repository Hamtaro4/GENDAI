import type { Metadata } from 'next'
import { PageHero } from '@/components/common/PageHero'
import { ArticlesClient } from '@/components/articles/ArticlesClient'

export const metadata: Metadata = {
  title: '記事・コラム',
  description:
    'Minecraft現代建築の建築テクニック解説・都市紹介・インタビューなどの記事・コラムを掲載しています。',
}

export default function ArticlesPage() {
  return (
    <div>
      <PageHero
        title="記事・コラム"
        titleEn="ARTICLES"
        subtitle="建築テクニック・都市紹介・インタビューなどの記事を掲載しています"
      />
      <ArticlesClient />
    </div>
  )
}
