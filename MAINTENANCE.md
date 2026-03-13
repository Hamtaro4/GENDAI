# MAC サイト 運用・保守マニュアル

> **対象読者:** サイトを管理・更新する運営メンバー
> **最終更新:** 2026-03-14

---

## 目次

1. [開発環境の起動方法](#1-開発環境の起動方法)
2. [コンテンツの更新方法](#2-コンテンツの更新方法)
3. [写真・画像の差し替え方法](#3-写真画像の差し替え方法)
4. [メンバーの追加・削除](#4-メンバーの追加削除)
5. [都市の追加・削除](#5-都市の追加削除)
6. [SNS リンクの管理](#6-sns-リンクの管理)
7. [Discord URL の変更](#7-discord-url-の変更)
8. [ビルド・デプロイ手順](#8-ビルドデプロイ手順)
9. [トラブルシューティング](#9-トラブルシューティング)
10. [ファイル構成マップ](#10-ファイル構成マップ)

---

## 1. 開発環境の起動方法

```bash
# プロジェクトフォルダに移動
cd /Users/kotaro/Desktop/GENDAI

# 依存パッケージをインストール（初回のみ）
npm install

# 開発サーバー起動（ http://localhost:3000 で確認できる）
npm run dev
```

変更内容は保存するたびにブラウザへ自動反映されます。

---

## 2. コンテンツの更新方法

すべてのコンテンツは `/src/data/` 内の TypeScript ファイルで管理しています。
**プログラムの知識は不要です。** ファイルを開いてテキストを書き換えるだけです。

| ファイル | 内容 |
|---------|------|
| `src/data/members.ts` | 運営メンバー情報 |
| `src/data/cities.ts` | 都市情報 |
| `src/data/gallery.ts` | ギャラリー作品一覧 |
| `src/data/articles.ts` | 記事・コラム |
| `src/data/events.ts` | イベント情報 |
| `src/data/news.ts` | お知らせ |
| `src/data/hero.ts` | トップページのヒーロースライダー |
| `src/lib/constants.ts` | Discord URL など全体設定 |

### テキストの書き換え例（お知らせ）

`src/data/news.ts` を開いて、以下のように追加します：

```typescript
{
  id: 'news-006',             // 重複しない ID（連番推奨）
  date: '2026-03-14',         // YYYY-MM-DD 形式
  category: 'お知らせ',
  title: 'Discord サーバーを開設しました',
  isNew: true,                // NEW バッジを付けるか（古くなったら false に）
  link: 'https://discord.gg/...', // リンク（任意）
},
```

---

## 3. 写真・画像の差し替え方法

**コードを一切触らずに写真を差し替えられます。**
同じパス・同じファイル名で上書きするだけです。

```
/public/images/
├── hero/
│   ├── hero-01.jpg     ← トップページスライダー 1枚目
│   ├── hero-02.jpg     ← 2枚目
│   └── hero-03.jpg     ← 3枚目
├── members/
│   └── {slug}.jpg      ← メンバーのアバター（例: hakka.jpg）
├── cities/
│   └── {slug}/
│       ├── cover.jpg   ← 都市カバー画像
│       ├── logo.jpg    ← 都市ロゴ
│       └── scene-01.jpg ← 都市詳細ページのスライド画像
├── gallery/
│   └── {memberSlug}/
│       └── ken-NN.jpg  ← ギャラリー作品（例: hakka/ken-01.jpg）
└── articles/
    └── {slug}/
        └── cover.jpg   ← 記事カバー画像
```

### 推奨画像サイズ

| 用途 | サイズ | 形式 |
|------|--------|------|
| ヒーロー画像 | 1920×1080px 以上 | JPG |
| 都市カバー | 1280×720px 以上 | JPG |
| メンバーアバター | 400×400px（正方形） | JPG |
| ギャラリー作品 | 800×600px 以上 | JPG |
| OGP 画像 | 1200×630px | JPG |

---

## 4. メンバーの追加・削除

`src/data/members.ts` を編集します。

### メンバーを追加する

ファイル末尾のサンプルコメントをコピーして使ってください：

```typescript
{
  slug: 'newmember',                           // 英数字・ハイフンのみ（URL になる）
  name: '新メンバー名',
  nameRomaji: 'New Member',
  avatarImage: '/images/members/newmember.jpg', // 同名の画像を /public/images/members/ に置く
  role: ['建築勢'],
  affiliatedCities: [],
  bio: '紹介文',
  sns: {
    x: 'https://x.com/...',
    youtube: undefined,  // undefined = 非表示
  },
  isManagement: true,   // true → Aboutページの「運営メンバー」欄に表示
  featured: true,
},
```

### メンバーを削除する

該当するオブジェクト `{ ... },` をまるごと削除するだけです。
そのメンバーのプロフィールページ（`/members/{slug}`）も自動的に消えます。

> ⚠️ ギャラリー（`gallery.ts`）にそのメンバーの作品が残っていても表示上の問題はありませんが、
> 整合性のためにギャラリーデータも一緒に確認・削除することを推奨します。

---

## 5. 都市の追加・削除

`src/data/cities.ts` を編集します。

### 都市を追加する手順

1. `cities.ts` に都市オブジェクトを追加
2. `/public/images/cities/{slug}/` フォルダを作成
3. 以下の画像を配置：
   - `cover.jpg`（カバー画像）
   - `logo.jpg`（ロゴ）
   - `scene-01.jpg`（詳細ページのスライド画像、複数可）
4. 開発サーバーを再起動 → `/cities/{slug}` のページが自動生成される

### 都市を削除する

`cities.ts` から該当オブジェクトを削除するだけです。
ページは自動的に消えます（404 になります）。

---

## 6. SNS リンクの管理

各データファイルの `sns` フィールドで管理しています。

```typescript
sns: {
  x: 'https://x.com/...',        // URL を書く → ボタンが表示される
  youtube: undefined,             // undefined → ボタンが非表示になる
  instagram: 'https://...',
  tiktok: undefined,
  niconico: undefined,
  hp: undefined,
  discord: undefined,
},
```

**対応プラットフォーム:** X / YouTube / Instagram / TikTok / ニコニコ動画 / HP / Discord

---

## 7. Discord URL の変更

`src/lib/constants.ts` を開いて `DISCORD_URL` を変更するだけです。
サイト全体（ヒーロー、About、フッターなど）に自動で反映されます。

```typescript
export const DISCORD_URL = 'https://discord.gg/XXXXXXXXX'  // ← ここを変更
```

---

## 8. ビルド・デプロイ手順

### 本番ビルドの確認

```bash
npm run build   # ビルド実行（エラーがないか確認）
npm run start   # 本番モードで起動して最終確認（http://localhost:3000）
```

### チェックリスト（更新後に必ず確認）

- [ ] `npm run build` がエラーなしで完了する
- [ ] トップページが正常に表示される
- [ ] 追加・変更した内容が正しく反映されている
- [ ] スマートフォン表示が崩れていない（ブラウザの開発者ツールで確認）
- [ ] 外部リンク（Discord、SNS など）が正しく開く

### TypeScript の型チェック（任意）

```bash
npx tsc --noEmit  # 型エラーがないか確認
```

---

## 9. トラブルシューティング

### ページが 404 になる

- `cities.ts` / `members.ts` の `slug` と、画像ファイルのパスが一致しているか確認
- 都市・メンバーを追加した後、開発サーバーを再起動する

### 画像が表示されない

- ファイル名が完全に一致しているか確認（大文字・小文字も区別されます）
- 拡張子が `.jpg`（小文字）になっているか確認
- ファイルサイズが大きすぎる場合は圧縮する（目安: 1MB 以下）

### ビルドエラーが出る

エラーメッセージに表示されたファイル名と行番号を確認してください。
よくある原因:
- `{` や `}` の閉じ忘れ
- `,` の付け忘れ（オブジェクト末尾）
- `slug` の重複（同じ slug が複数存在する）

### 開発サーバーが起動しない

```bash
# node_modules を削除して再インストール
rm -rf node_modules .next
npm install
npm run dev
```

---

## 10. ファイル構成マップ

```
/
├── public/
│   └── images/                 ← 写真・画像ファイル置き場
│       ├── hero/               ← ヒーロースライダー画像
│       ├── members/            ← メンバーアバター
│       ├── cities/             ← 都市画像
│       ├── gallery/            ← ギャラリー作品
│       └── articles/           ← 記事カバー画像
│
└── src/
    ├── data/                   ← ★コンテンツ編集はここ
    │   ├── members.ts          ← 運営メンバー
    │   ├── cities.ts           ← 都市
    │   ├── gallery.ts          ← ギャラリー作品
    │   ├── articles.ts         ← 記事・コラム
    │   ├── events.ts           ← イベント
    │   ├── news.ts             ← お知らせ
    │   └── hero.ts             ← ヒーロースライダー設定
    │
    ├── lib/
    │   └── constants.ts        ← Discord URL・サイト名などの全体設定
    │
    ├── app/                    ← ページファイル
    │   ├── page.tsx            ← トップページ (/)
    │   ├── about/              ← コミュニティについて (/about)
    │   ├── gallery/            ← ギャラリー (/gallery)
    │   ├── cities/             ← 都市一覧・詳細 (/cities, /cities/[slug])
    │   ├── members/            ← メンバー詳細 (/members/[slug])
    │   ├── articles/           ← 記事一覧・詳細 (/articles, /articles/[slug])
    │   ├── events/             ← イベント (/events)
    │   ├── news/               ← お知らせ (/news)
    │   └── contact/            ← お問い合わせ (/contact)
    │
    └── components/             ← UI パーツ（基本的に変更不要）
```

---

> 不明な点は Discord でご相談ください。
