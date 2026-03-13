import type { Metadata } from 'next'
import { ExternalLink, MapPin, Monitor, Calendar } from 'lucide-react'
import { PageHero } from '@/components/common/PageHero'
import { TagBadge } from '@/components/common/TagBadge'
import { events } from '@/data/events'

export const metadata: Metadata = {
  title: 'イベント',
  description:
    'Minecraft現代建築コミュニティのイベント情報。コンテスト・交流会・オフ会などの開催情報を掲載しています。',
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function EventsPage() {
  const today = new Date().toISOString().split('T')[0]
  const upcoming = events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date))
  const past = events.filter((e) => e.date < today).sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div>
      <PageHero
        title="イベント"
        titleEn="EVENTS"
        subtitle="コミュニティのイベント・コンテスト・交流会の情報をまとめています"
      />

      <div className="site-container py-12 space-y-12">
        {/* Upcoming */}
        {upcoming.length > 0 && (
          <section>
            <h2 className="text-xl font-black text-gray-900 mb-6 border-l-4 border-teal-600 pl-4">
              開催予定
            </h2>
            <div className="flex flex-col gap-4">
              {upcoming.map((event) => (
                <div
                  key={event.id}
                  className="bg-white rounded-xl border border-gray-100 shadow-sm p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <TagBadge tag={event.category} />
                        <span className="flex items-center gap-1 text-xs text-gray-500">
                          {event.isOnline ? (
                            <Monitor size={12} />
                          ) : (
                            <MapPin size={12} />
                          )}
                          {event.isOnline ? 'オンライン' : event.location}
                        </span>
                      </div>
                      <h3 className="text-lg font-black text-gray-900 mb-1">{event.title}</h3>
                      <div className="flex items-center gap-1 text-sm text-teal-600 font-medium mb-3">
                        <Calendar size={14} />
                        {formatDate(event.date)}
                        {event.endDate && ` 〜 ${formatDate(event.endDate)}`}
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{event.description}</p>
                    </div>
                    <a
                      href={event.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-teal-600 text-white font-bold px-5 py-2.5 rounded-lg hover:bg-teal-700 transition-colors text-sm shrink-0"
                    >
                      詳細・参加
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Past */}
        {past.length > 0 && (
          <section>
            <h2 className="text-xl font-black text-gray-500 mb-6 border-l-4 border-gray-300 pl-4">
              過去のイベント
            </h2>
            <div className="flex flex-col gap-3">
              {past.map((event) => (
                <div
                  key={event.id}
                  className="bg-gray-50 rounded-xl border border-gray-100 p-4 opacity-60"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-sm text-gray-500 whitespace-nowrap">
                      {formatDate(event.date)}
                    </span>
                    <TagBadge tag={event.category} />
                    <p className="text-sm font-medium text-gray-700">{event.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {upcoming.length === 0 && past.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg font-medium">現在予定されているイベントはありません</p>
          </div>
        )}
      </div>
    </div>
  )
}
