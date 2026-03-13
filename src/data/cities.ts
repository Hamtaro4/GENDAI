// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 都市データ
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//
// 【都市を追加するには】
//   1. この cities 配列に新しいオブジェクトを追加する
//   2. /public/images/cities/{slug}/ に画像を配置する
//      - logo.jpg   ← 都市ロゴ（正方形）
//      - cover.jpg  ← カバー画像（16:9）
//      - scene-01.jpg, scene-02.jpg, ... ← スライダー用
//   → ページは自動生成されます（コード変更不要）
//
// 【画像の差し替え方法】
//   同じパス・同じファイル名で上書き保存するだけです。
//
// 【scenes（スライダー画像）】
//   配列に追加した順番にスライダーに表示されます。
//   alt（代替テキスト）はSEOのために必ず書いてください。
//
// 【タグの選択肢】
//   規模: '大規模都市' | '地方都市' | '個人都市'
//   状態: '参加者募集中' | '観光可' | '配布中' | '開発中' | '完成'
//   種別: '架空都市' | '再現都市' | '郊外' | '田舎' | '都市部'
//
// 【ファイル末尾にサンプルコードがあります】
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import type { City } from '@/types'

export const cities: City[] = [
  // ──────────────────────────────────────────────────────────
  // 味噌汁市 — 大規模コミュニティ都市（参加者募集中）
  // ──────────────────────────────────────────────────────────
  {
    slug: 'misosiru',                              // URL になる（変更しないこと）
    name: '味噌汁市',
    nameRomaji: 'Misosiru City',
    logoImage: '/images/cities/misosiru/logo.jpg', // /public/images/cities/ に配置
    coverImage: '/images/cities/misosiru/cover.jpg',
    catchphrase: 'マインクラフトで「郊外」をコンセプトに、リアルな現代都市を絶賛開発中',
    description:
      'Java版・統合版ともに参加可能な大規模コミュニティ都市。郊外の住宅地から商業施設、工業地帯まで、リアルな日本の都市景観を丁寧に再現している。多くのビルダーが参加しており、常に進化し続ける生きた都市として成長中。参加者も随時募集中。',
    tags: ['大規模都市', '参加者募集中', '架空都市'],
    scenes: [
      { src: '/images/cities/misosiru/scene-01.jpg', alt: '味噌汁市の住宅街' },
      { src: '/images/cities/misosiru/scene-02.jpg', alt: '味噌汁市の商業エリア' },
      { src: '/images/cities/misosiru/scene-03.jpg', alt: '味噌汁市の駅周辺' },
      { src: '/images/cities/misosiru/scene-04.jpg', alt: '味噌汁市の夜景' },
    ],
    members: ['torobo', 'hamster'],               // members.ts の slug と一致させる
    joinUrl: 'https://discord.gg/Yq4AesUWyA',     // 参加ページのURL（任意）
    sns: {
      x: 'https://x.com/Misosiru_City',
      youtube: 'https://www.youtube.com/@Misosiru_City',
      discord: 'https://discord.gg/Yq4AesUWyA',
    },
    featured: true,                               // true = トップページに表示
  },

  // ──────────────────────────────────────────────────────────
  // 舞神県 — 個人制作の架空田舎県（薄荷 制作）
  // ──────────────────────────────────────────────────────────
  {
    slug: 'maikami',
    name: '舞神県',
    nameRomaji: 'Maikami Prefecture',
    logoImage: '/images/cities/maikami/logo.jpg',
    coverImage: '/images/cities/maikami/cover.jpg',
    catchphrase: 'どこかで見たことあるようなその辺の田舎 — 2021年7月より制作中',
    description:
      '「どこかで見たことあるようなその辺の田舎」をコンセプトとした架空の県。薄荷が単独で制作する個人プロジェクトで、2021年7月30日からスタート。田舎の小学校、農地、古い商店街、山間の集落など、日本の原風景が丁寧に再現されている。観光も歓迎。',
    tags: ['個人都市', '観光可', '架空都市', '田舎'],
    scenes: [
      { src: '/images/cities/maikami/scene-01.jpg', alt: '舞神県の田舎風景' },
      { src: '/images/cities/maikami/scene-02.jpg', alt: '舞神県の農村地帯' },
      { src: '/images/cities/maikami/scene-03.jpg', alt: '舞神県の商店街' },
      { src: '/images/cities/maikami/scene-04.jpg', alt: '舞神県の山間集落' },
      { src: '/images/cities/maikami/scene-05.jpg', alt: '舞神県の川沿い' },
    ],
    members: ['hakka'],
    startedAt: '2021-07-30',                      // 制作開始日（任意）
    sns: {
      x: 'https://x.com/hakkahakka0518',
      youtube: 'https://youtube.com/@hakkahakka0518',
    },
    featured: true,
  },

  // ──────────────────────────────────────────────────────────
  // 京慧府 — 近未来東アジア都市（ingram 制作）
  // ──────────────────────────────────────────────────────────
  {
    slug: 'kyokei',
    name: '京慧府',
    nameRomaji: 'Kyokei City',
    logoImage: '/images/cities/kyokei/logo.jpg',
    coverImage: '/images/cities/kyokei/cover.jpg',
    catchphrase: '東アジアの都市美学とSF的近未来感が融合した架空都市',
    description:
      '近未来的な都市景観と現代建築を融合させた架空都市。東アジアの都市美学をベースに、ingramが独自の世界観で構築している。高層ビル群から細路地まで、密度の高い都市空間が魅力。',
    tags: ['個人都市', '架空都市', '都市部'],
    scenes: [
      { src: '/images/cities/kyokei/scene-01.jpg', alt: '京慧府の高層ビル街' },
      { src: '/images/cities/kyokei/scene-02.jpg', alt: '京慧府の夜景' },
      { src: '/images/cities/kyokei/scene-03.jpg', alt: '京慧府の路地裏' },
      { src: '/images/cities/kyokei/scene-04.jpg', alt: '京慧府の港エリア' },
    ],
    members: ['ingram'],
    sns: {
      x: 'https://x.com/ingram_mc',
    },
    featured: true,
  },

  // ──────────────────────────────────────────────────────────
  // 【サンプル】新しい都市を追加するときはここをコピーして使ってください
  // ──────────────────────────────────────────────────────────
  // {
  //   slug: 'mycity',                                  // 英数字・ハイフンのみ（URL になる）
  //   name: '新しい都市名',
  //   nameRomaji: 'My City',
  //   logoImage: '/images/cities/mycity/logo.jpg',      // /public/images/cities/mycity/ に画像を置く
  //   coverImage: '/images/cities/mycity/cover.jpg',
  //   catchphrase: '都市のキャッチコピーをここに書きます（1行）',
  //   description: '都市の説明文。制作背景・コンセプト・参加方法など自由に書いてください。',
  //   tags: ['個人都市', '架空都市'],                   // 上記の選択肢から選ぶ
  //   scenes: [
  //     { src: '/images/cities/mycity/scene-01.jpg', alt: '画像の説明（SEO用）' },
  //     { src: '/images/cities/mycity/scene-02.jpg', alt: '画像の説明' },
  //   ],
  //   members: ['memberslug'],                          // 所属メンバーの slug
  //   joinUrl: 'https://discord.gg/...',                // 参加URLがあれば（任意）
  //   startedAt: '2026-01-01',                          // 制作開始日（任意）
  //   sns: {
  //     x: 'https://x.com/...',
  //     discord: undefined,
  //   },
  //   featured: true,                                   // true = トップページに表示
  // },
]

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ユーティリティ関数（基本的に変更不要）
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function getCityBySlug(slug: string): City | undefined {
  return cities.find((c) => c.slug === slug)
}

export function getFeaturedCities(): City[] {
  return cities.filter((c) => c.featured)
}
