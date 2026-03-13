# CLAUDE.md — Minecraft Gendai Community

## Project Overview
マインクラフト現代建築コミュニティのポータルサイト。
界隈を超えてマインクラフトをプレイする人全てに関心を持ってもらい、現代建築の都市や技術をこのサイトで全てわかるようにする。

**Tech Stack:** Next.js 15 (App Router) + TypeScript (strict) + Tailwind CSS v4 + shadcn/ui
**UI Reference:** yourcityisgood.com/nagoya/ — editorial magazine スタイル

## Commands
```bash
npm run dev        # 開発サーバー起動
npm run build      # 本番ビルド
npm run lint       # ESLint
npx tsc --noEmit   # 型チェック
```

## Content Management (コンテンツ編集方法)
全コンテンツは `/src/data/` 内のTypeScriptファイルで管理。

| ファイル | 内容 |
|---------|------|
| `src/data/members.ts` | メンバー（ビルダー）情報 |
| `src/data/cities.ts` | 都市情報 |
| `src/data/gallery.ts` | ギャラリー作品 |
| `src/data/articles.ts` | 記事・コラム |
| `src/data/events.ts` | イベント情報 |
| `src/data/news.ts` | お知らせ |

## Photos (写真の変更方法)
**変更方法:** 同じパス・同じファイル名で画像を上書きするだけ。コード変更不要。

```
/public/images/
├── ogp/          # OGP画像 (1200×630px)
├── hero/         # ヒーロー画像
├── members/      # メンバーアバター: {slug}.jpg
├── cities/       # 都市画像:
│   └── {slug}/
│       ├── logo.jpg    # 都市ロゴ
│       ├── cover.jpg   # カバー画像
│       └── scene-01.jpg ... # スライダー画像
├── gallery/      # ギャラリー: {memberSlug}/ken-NN.jpg
└── articles/     # 記事カバー: {slug}/cover.jpg
```

**新しい都市を追加する場合:**
1. `/src/data/cities.ts` にオブジェクトを追加
2. `/public/images/cities/{slug}/` に画像を配置
3. ビルドするだけ — ページ自動生成

## SNS Links (SNSリンクの表示・非表示)
`/src/data/` の各エントリの `sns` フィールドで管理。
`undefined` のフィールド = **非表示**。URLを設定すると自動的に表示される。

```typescript
sns: {
  x: 'https://x.com/...',        // 設定 → 表示
  youtube: undefined,              // 未設定 → 非表示
  instagram: 'https://...',       // 設定 → 表示
}
```

対応プラットフォーム: X, YouTube, Instagram, TikTok, ニコニコ動画, HP, Discord

## Security
- セキュリティヘッダー: `next.config.ts`
- CSP: Google Forms iframe 許可済み (`frame-src https://docs.google.com`)
- 全外部リンク: `target="_blank" rel="noopener noreferrer"`
- XSS, clickjacking 対策済み

## Contact Form
Google Forms URL を `/src/lib/constants.ts` の `GOOGLE_FORM_URL` に設定。

## Iteration Protocol
完成後に問題点を洗い出し、ファイル削除→作り直しを3回繰り返す。
各イテレーション後に `npm run build` が通ることを必ず確認。

## Pages
| ルート | ページ |
|--------|--------|
| `/` | トップ（ヒーロー、特集、ギャラリープレビュー、都市、お知らせ） |
| `/about` | コミュニティについて（理念、運営メンバー） |
| `/gallery` | 作品ギャラリー（タグフィルター付き） |
| `/cities` | 都市一覧 |
| `/cities/[slug]` | 都市詳細 |
| `/members/[slug]` | メンバー詳細 |
| `/events` | イベント一覧（外部リンク登録） |
| `/articles` | 記事・コラム一覧 |
| `/articles/[slug]` | 記事詳細 |
| `/news` | お知らせ |
| `/privacy` | プライバシーポリシー |
| `/contact` | お問い合わせ（Google Form） |
