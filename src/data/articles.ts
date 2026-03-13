import type { Article } from '@/types'

export const articles: Article[] = [
  {
    slug: 'modern-window-technique',
    title: '現代建築の窓 — リアルに見せるための5つのコツ',
    excerpt:
      'マインクラフトで現代建築らしい窓を作るためのテクニックを解説。ガラスブロックの選び方から、奥行きの出し方まで。',
    coverImage: '/images/articles/modern-window-technique/cover.jpg',
    authorSlug: 'torobo',
    publishedAt: '2026-03-01',
    tags: ['建築テクニック', '初心者向け'],
    featured: true,
    content: `
<h2>はじめに</h2>
<p>現代建築において「窓」はもっとも重要な要素のひとつです。リアルな窓を作れるかどうかが、建物の完成度を大きく左右します。</p>

<h2>1. ガラスの種類を使い分ける</h2>
<p>透明ガラスブロック、着色ガラス、ガラスパネルを用途によって使い分けましょう。一般的な窓にはガラスパネル、大きなガラス壁には透明ガラスブロックが向いています。</p>

<h2>2. 窓枠を必ず作る</h2>
<p>ただガラスをはめるだけでは現実感が出ません。木材やコンクリートで窓枠を作ることで、一気にリアリティが増します。</p>

<h2>3. 奥行きを出す</h2>
<p>窓を壁面から1ブロック奥に設置することで、影ができ立体感が生まれます。</p>

<h2>4. 反射を意識する</h2>
<p>着色ガラスを薄い色で使うと、ガラスの反射をある程度表現できます。</p>

<h2>5. バリエーションをつける</h2>
<p>同じ窓を並べるより、大きさや形を少し変えるとリアルな外観になります。</p>
    `,
  },
  {
    slug: 'interview-hakka-maikami',
    title: '舞神県を作る薄荷さんに聞く — 「田舎らしさ」の作り方',
    excerpt:
      '架空の県・舞神県を制作する薄荷さんへのインタビュー。日本の田舎風景をMinecraftで再現する上でのこだわりと哲学を語る。',
    coverImage: '/images/articles/interview-hakka-maikami/cover.jpg',
    authorSlug: 'ingram',
    publishedAt: '2026-02-15',
    tags: ['インタビュー', '都市紹介'],
    featured: true,
    content: `
<h2>舞神県との出会い</h2>
<p>「どこかで見たことあるようなその辺の田舎」——そのコンセプトを聞いたとき、思わず膝を打った。誰もが持っているはずの、あの懐かしい風景。それをMinecraftで表現しているのが薄荷さんだ。</p>

<h2>こだわりのポイント</h2>
<p>「田んぼの畦道の細さとか、農家の軒先の感じとか、そういう細部に気を使っています。あとは電柱。田舎の電柱って、ちょっと傾いてたりするじゃないですか」</p>

<h2>制作の苦労</h2>
<p>一人で広大な県を作ることの苦労も語ってくれた。「モチベーション管理が一番難しい。でも、誰かが訪問してくれて感想を送ってくれると、また頑張れるんですよね」</p>

<h2>これからの展開</h2>
<p>来年は山間部の集落を充実させる予定とのこと。「温泉街も作りたいんですよね。山奥の小さな温泉街」——想像するだけで胸が躍る。</p>
    `,
  },
  {
    slug: 'gendai-city-infrastructure',
    title: '現代都市のインフラ設計 — 道路・鉄道・電気をどう配置するか',
    excerpt:
      '大規模な現代都市を作る際のインフラ設計の考え方。リアルな都市機能を持たせるためのレイアウト術をhamsterが解説。',
    coverImage: '/images/articles/gendai-city-infrastructure/cover.jpg',
    authorSlug: 'hamster',
    publishedAt: '2026-01-20',
    tags: ['建築テクニック', '解説'],
    featured: false,
    content: `
<h2>インフラが都市を生かす</h2>
<p>どんなに美しい建物を作っても、インフラが整っていない都市はリアルに見えません。道路のレイアウト、鉄道の路線計画、電柱の配置——これらが都市に「生活感」をもたらします。</p>

<h2>道路設計の基本</h2>
<p>まず幹線道路と生活道路を区別しましょう。幹線は4〜6ブロック幅、生活道路は2〜3ブロック幅が目安です。交差点には信号機（模倣）や横断歩道を設置します。</p>

<h2>鉄道の通し方</h2>
<p>鉄道は都市の「背骨」です。駅の場所を先に決め、そこから路線を引いていく方法が効率的です。高架か地下かで都市の表情が大きく変わります。</p>
    `,
  },
  {
    slug: 'color-scheme-modern-building',
    title: '現代建築の配色術 — グレー・白・ガラスだけじゃない',
    excerpt:
      '「現代建築 = 無彩色」というイメージを覆す、豊かな色彩表現の方法。アクセントカラーの使い方から素材感の出し方まで。',
    coverImage: '/images/articles/color-scheme-modern-building/cover.jpg',
    authorSlug: 'ingram',
    publishedAt: '2025-12-10',
    tags: ['建築テクニック', 'コラム'],
    featured: false,
    content: `
<h2>現代建築と色</h2>
<p>現代建築というと、白やグレーのシンプルな外観をイメージする人が多いでしょう。しかし実際の現代建築は、素材の質感や微妙な色の組み合わせで非常に豊かな表情を持っています。</p>

<h2>素材の質感を活かす</h2>
<p>コンクリートには鉄鉱石ブロックや深スレートを組み合わせる、木材にはタルを活用するなど、素材感を意識したブロック選びが重要です。</p>
    `,
  },
]

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug)
}

export function getFeaturedArticles(): Article[] {
  return articles.filter((a) => a.featured)
}

export function getLatestArticles(count = 3): Article[] {
  return [...articles]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, count)
}
