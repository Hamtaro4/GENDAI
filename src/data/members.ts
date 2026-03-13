// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// メンバー（ビルダー）データ
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//
// 【メンバーを追加するには】
//   この members 配列に新しいオブジェクトを追加するだけです。
//   アバター画像: /public/images/members/{slug}.jpg に配置してください。
//
// 【SNS リンクの表示・非表示】
//   URL を設定すると表示、undefined にすると非表示になります。
//
// 【役割（role）の選択肢】
//   '運営メンバー' | '建築勢' | '都市主' | '協力者'
//
// 【isManagement】
//   true  → Aboutページの「運営メンバー」欄に表示されます
//   false → 「参加ビルダー」欄のみに表示されます
//
// 【ファイル末尾にサンプルコードがあります】
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import type { Member } from '@/types'

export const members: Member[] = [
  // ──────────────────────────────────────────────────────────
  // 薄荷 — 舞神県（架空の田舎県）制作者・運営メンバー
  // ──────────────────────────────────────────────────────────
  {
    slug: 'hakka',
    name: '薄荷',
    nameRomaji: 'Hakka',
    avatarImage: '/images/members/hakka.jpg',
    role: ['建築勢', '都市主'],
    affiliatedCities: ['maikami'],
    bio: '「どこかで見たことあるようなその辺の田舎」をコンセプトに、2021年7月30日から架空の県・舞神県を制作中。細部にまでこだわったリアルな日本の風景を表現し、見る人を懐かしさと新鮮さが混在する空間へと誘う。',
    sns: {
      x: 'https://x.com/hakkahakka0518',
      youtube: 'https://youtube.com/@hakkahakka0518',
      instagram: 'https://www.instagram.com/hakkahakka0518',
      tiktok: 'https://www.tiktok.com/@hakkahakka0518',
      niconico: 'https://www.nicovideo.jp/user/130807140',
    },
    isManagement: true,
    featured: true,
  },

  // ──────────────────────────────────────────────────────────
  // ingram — 京慧府（近未来東アジア都市）制作者・運営メンバー
  // ──────────────────────────────────────────────────────────
  {
    slug: 'ingram',
    name: 'ingram',
    nameRomaji: 'Ingram',
    avatarImage: '/images/members/ingram.jpg',
    role: ['建築勢', '都市主'],
    affiliatedCities: ['kyokei'],
    bio: '近未来的な都市景観と現代建築を融合させた独自のスタイルを持つビルダー。京慧府を拠点に、東アジアの都市美学をMinecraftで表現することに取り組んでいる。',
    sns: {
      x: 'https://x.com/ingram_mc',
      youtube: 'https://youtube.com/@ingram_minecraft',
    },
    isManagement: true,
    featured: true,
  },

  // ──────────────────────────────────────────────────────────
  // hamster — インフラ・土木担当・運営メンバー
  // ──────────────────────────────────────────────────────────
  {
    slug: 'hamster',
    name: 'hamster',
    nameRomaji: 'Hamster',
    avatarImage: '/images/members/hamster.jpg',
    role: ['建築勢', '運営メンバー'],
    affiliatedCities: ['misosiru'],
    bio: 'インフラ・土木を得意とし、都市の骨格となる道路・鉄道・橋梁などの構造物を手掛ける。現代建築コミュニティの運営にも積極的に関わり、コミュニティの発展に貢献している。',
    sns: {
      x: 'https://x.com/hamster_mc_build',
      youtube: 'https://youtube.com/@hamster_build',
    },
    isManagement: true,
    featured: false,
  },

  // ──────────────────────────────────────────────────────────
  // 【サンプル】新メンバーを追加するときはここをコピーして使ってください
  // ──────────────────────────────────────────────────────────
  // {
  //   slug: 'newmember',                           // 英数字・ハイフンのみ（URL になる）
  //   name: '新メンバー名',
  //   nameRomaji: 'New Member',
  //   avatarImage: '/images/members/newmember.jpg', // /public/images/members/ に画像を置く
  //   role: ['建築勢'],
  //   affiliatedCities: [],                         // 所属都市の slug（なければ空配列）
  //   bio: 'メンバーの紹介文。活動内容・スタイル・得意分野など自由に書いてください。',
  //   sns: {
  //     x: 'https://x.com/...',   // URL を書くと表示、削除すると非表示
  //     youtube: undefined,        // undefined = 非表示
  //     instagram: undefined,
  //     tiktok: undefined,
  //     niconico: undefined,
  //     hp: undefined,
  //     discord: undefined,
  //   },
  //   isManagement: false,  // true にすると About ページ「運営メンバー」欄に表示
  //   featured: false,      // true にするとトップページで優先表示
  // },
]

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ユーティリティ関数（ページから呼び出す用、基本的に変更不要）
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function getMemberBySlug(slug: string): Member | undefined {
  return members.find((m) => m.slug === slug)
}

export function getFeaturedMembers(): Member[] {
  return members.filter((m) => m.featured)
}

export function getManagementMembers(): Member[] {
  return members.filter((m) => m.isManagement)
}

export function getMembersByCitySlug(citySlug: string): Member[] {
  return members.filter((m) => m.affiliatedCities.includes(citySlug))
}
