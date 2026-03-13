import type { Metadata } from 'next'
import { PageHero } from '@/components/common/PageHero'
import { CityCard } from '@/components/cities/CityCard'
import { cities } from '@/data/cities'

export const metadata: Metadata = {
  title: '都市一覧',
  description:
    'Minecraft現代建築コミュニティの都市一覧。味噌汁市・舞神県・京慧府など、個性豊かな現代建築都市を紹介します。',
}

export default function CitiesPage() {
  return (
    <div>
      <PageHero
        title="都市一覧"
        titleEn="CITIES"
        subtitle="コミュニティメンバーが作る個性豊かな現代都市を紹介します"
      />

      <div className="site-container py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cities.map((city) => (
            <CityCard key={city.slug} city={city} />
          ))}
        </div>
      </div>
    </div>
  )
}
