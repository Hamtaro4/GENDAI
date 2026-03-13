import type { Event } from '@/types'

export const events: Event[] = [
  {
    id: 'event-2026-spring',
    title: '春の建築コンテスト2026',
    date: '2026-04-01',
    endDate: '2026-04-30',
    description:
      '春をテーマにした建築作品を募集するコンテスト。現代建築スタイルで「春らしさ」を表現した建築物を投稿してください。応募はXのハッシュタグにて受け付けます。',
    category: 'コンテスト',
    externalUrl: 'https://x.com/search?q=%23現代建築コンテスト2026',
    organizer: 'hamster',
    isOnline: true,
  },
  {
    id: 'event-discord-2026-03',
    title: '3月 現代建築勢 月次交流会',
    date: '2026-03-22',
    description:
      'Discordボイスチャンネルで行うカジュアルな交流会。作品紹介、テクニック共有、最近の活動報告など。参加自由・途中参加退出OK。',
    category: '交流会',
    externalUrl: 'https://discord.gg/Yq4AesUWyA',
    isOnline: true,
    location: 'Discord',
  },
  {
    id: 'event-offkai-2026-spring',
    title: '現代建築勢 春のオフ会（東京）',
    date: '2026-05-03',
    description:
      '年に一度の大型オフ会。東京都内某所にて開催予定。詳細はDiscordにて案内します。参加希望者はDiscordのオフ会チャンネルにて事前登録をお願いします。',
    category: 'オフ会',
    externalUrl: 'https://discord.gg/Yq4AesUWyA',
    isOnline: false,
    location: '東京都内（詳細はDiscordにて）',
  },
  {
    id: 'event-workshop-2026-04',
    title: '初心者向け現代建築ワークショップ',
    date: '2026-04-12',
    description:
      '現代建築を始めたい方向けのオンラインワークショップ。基本的なブロックの選び方から、窓・外壁の作り方まで丁寧に解説します。',
    category: 'イベント',
    externalUrl: 'https://discord.gg/Yq4AesUWyA',
    isOnline: true,
    location: 'Discord',
  },
]

export function getUpcomingEvents(): Event[] {
  const today = new Date().toISOString().split('T')[0]
  return events
    .filter((e) => e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
}
