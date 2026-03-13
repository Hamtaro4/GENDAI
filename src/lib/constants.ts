// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// サイト基本設定ファイル
//
// 【変更手順】
//   このファイルを直接編集して保存すると、
//   サイト全体に変更が反映されます。
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// ─── サイト名・説明 ──────────────────────────────────────────
// タブのタイトルや Google 検索結果に表示される情報
export const SITE_NAME = 'MAC'
export const SITE_NAME_JA = 'MAC'
export const SITE_URL = 'https://minecraft-gendai.hippy.jp'
export const SITE_DESCRIPTION =
  '現代建築の魅力を、次のビルダーへ。Minecraftで現代都市を作る人たちのポータルサイト。ギャラリー・都市紹介・建築テクニック・イベント情報を発信中。'
export const SITE_KEYWORDS = [
  'Minecraft',
  'マインクラフト',
  '現代建築',
  'コミュニティ',
  'ビルダー',
  '都市',
  'ギャラリー',
  '建築テクニック',
  '味噌汁市',
  '舞神県',
  '京慧府',
]

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ★★★★★ Discord サーバーの招待リンク ★★★★★
//
// 【変更方法】
//   ① Discord の「招待リンクを作成」から招待 URL をコピー
//   ② 下の ' ' の中の URL を新しい URL に書き換えて保存
//
// 【変更するとどこに反映されるか】
//   - トップページのヒーロースライダー「Discordで参加」ボタン
//   - トップページの Discord 参加バナーセクション
//   - コミュニティについてページの Discord バナー
//   - フッターの Discord リンク（設定している場合）
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const DISCORD_URL = 'https://discord.gg/Yq4AesUWyA'

// ─── お問い合わせフォーム（Google Forms）───────────────────────
// 【変更方法】
//   ① Google Forms でフォームを作成
//   ② フォームの「送信」→「リンク」タブから URL をコピー
//   ③ GOOGLE_FORM_URL を書き換える
//   ④ フォームの「送信」→「埋め込む」から iframe の src をコピー
//   ⑤ GOOGLE_FORM_EMBED_URL を書き換える
export const GOOGLE_FORM_URL = 'https://forms.gle/mnhVaL7X71iF38Tj7'
export const GOOGLE_FORM_EMBED_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSeMaqNO6lDrz4gNLFqAVVDN_BdoAvMrxaFHv7X0G8i1hJF38Q/viewform?embedded=true'

// ─── ナビゲーションメニュー ──────────────────────────────────
// 【変更方法】
//   - 順番を変えると、ヘッダーとフッターのリンク順が変わります
//   - label: メニューに表示するテキスト
//   - href:  リンク先のURL（/ で始まるとサイト内リンク）
export const NAV_ITEMS = [
  { label: 'ホーム',               href: '/' },
  { label: 'コミュニティについて',  href: '/about' },
  { label: 'ギャラリー',           href: '/gallery' },
  { label: '都市一覧',             href: '/cities' },
  { label: 'イベント',             href: '/events' },
  { label: '記事・コラム',         href: '/articles' },
  { label: 'お知らせ',             href: '/news' },
  { label: 'お問い合わせ',         href: '/contact' },
] as const

// ─── SNS プラットフォーム設定 ──────────────────────────────────
// members.ts / cities.ts の sns フィールドのキーと対応しています
// 通常はここを編集する必要はありません
export const SNS_PLATFORMS = {
  x:        { label: 'X (Twitter)',   color: '#000000' },
  youtube:  { label: 'YouTube',       color: '#FF0000' },
  instagram:{ label: 'Instagram',     color: '#E1306C' },
  tiktok:   { label: 'TikTok',        color: '#000000' },
  niconico: { label: 'ニコニコ動画',  color: '#1B5FBE' },
  hp:       { label: 'ウェブサイト',  color: '#0d9488' },
  discord:  { label: 'Discord',       color: '#5865F2' },
} as const
