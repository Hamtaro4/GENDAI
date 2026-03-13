import type { NewsItem } from '@/types'

export const newsItems: NewsItem[] = [
  {
    id: 'news-2026-03-13',
    date: '2026-03-13',
    category: 'サイト更新',
    title: 'サイトを公開しました',
    excerpt: 'マインクラフト現代建築コミュニティのポータルサイトを正式公開しました。ギャラリー、都市紹介、記事コンテンツをご覧ください。',
    isNew: true,
  },
  {
    id: 'news-2026-03-10',
    date: '2026-03-10',
    category: 'コミュニティ',
    title: '春のコンテスト2026の開催を告知しました',
    excerpt: '4月1日〜30日の期間で、春をテーマとした建築コンテストを開催します。詳細はイベントページをご確認ください。',
    link: '/events',
    isNew: true,
  },
  {
    id: 'news-2026-02-28',
    date: '2026-02-28',
    category: 'コミュニティ',
    title: '京慧府（ingram）が都市一覧に追加されました',
    excerpt: 'ingramさんが制作する近未来都市・京慧府の紹介ページを追加しました。',
    link: '/cities/kyokei',
    isNew: false,
  },
  {
    id: 'news-2026-02-15',
    date: '2026-02-15',
    category: 'サイト更新',
    title: '記事・コラムセクションを追加しました',
    excerpt: '建築テクニック解説やインタビュー記事を掲載する記事ページを追加しました。',
    link: '/articles',
    isNew: false,
  },
  {
    id: 'news-2026-01-10',
    date: '2026-01-10',
    category: 'コミュニティ',
    title: '味噌汁市のDiscordサーバーを開設しました',
    excerpt: '味噌汁市への参加希望者向けのDiscordサーバーを開設しました。参加希望の方はリンクよりご参加ください。',
    link: 'https://discord.gg/Yq4AesUWyA',
    isNew: false,
  },
]

export function getLatestNews(count = 3): NewsItem[] {
  return [...newsItems]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, count)
}
