import type { Metadata } from 'next'
import { PageHero } from '@/components/common/PageHero'
import { GalleryClient } from '@/components/gallery/GalleryClient'

export const metadata: Metadata = {
  title: '作品ギャラリー',
  description:
    'Minecraft現代建築コミュニティのメンバーが制作した作品ギャラリー。建物・風景・インフラ・都市再現など様々なカテゴリーで閲覧できます。',
}

export default function GalleryPage() {
  return (
    <div>
      <PageHero
        title="作品ギャラリー"
        titleEn="GALLERY"
        subtitle="コミュニティに集まった現代建築の作品をカテゴリー別に閲覧できます"
      />
      <GalleryClient />
    </div>
  )
}
