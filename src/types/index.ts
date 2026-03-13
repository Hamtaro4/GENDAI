// ============================================================
// SNS Links
// ============================================================
export type SnsLinks = {
  x?: string
  youtube?: string
  instagram?: string
  tiktok?: string
  niconico?: string
  hp?: string
  discord?: string
}

// ============================================================
// Member (ビルダー)
// ============================================================
export type MemberRole = '運営メンバー' | '建築勢' | '都市主' | '協力者'

export type Member = {
  slug: string
  name: string
  nameRomaji?: string
  avatarImage: string
  role: MemberRole[]
  affiliatedCities: string[]
  bio: string
  sns: SnsLinks
  isManagement: boolean
  featured: boolean
}

// ============================================================
// City (都市)
// ============================================================
export type CityScale = '大規模都市' | '地方都市' | '個人都市'
export type CityStatus = '参加者募集中' | '観光可' | '配布中' | '開発中' | '完成'
export type CityType = '架空都市' | '再現都市' | '郊外' | '田舎' | '都市部'
export type CityTag = CityScale | CityStatus | CityType

export type CityImage = {
  src: string
  alt: string
  caption?: string
}

export type City = {
  slug: string
  name: string
  nameRomaji: string
  logoImage: string
  coverImage: string
  catchphrase: string
  description: string
  tags: CityTag[]
  scenes: CityImage[]
  members: string[]
  joinUrl?: string
  startedAt?: string
  sns: SnsLinks
  featured: boolean
}

// ============================================================
// Gallery Item
// ============================================================
export type GalleryCategory =
  | '建物'
  | '風景'
  | '乗り物'
  | '内装'
  | 'インフラ・土木'
  | '都市再現'
  | '現代建築勢'

export type GalleryItem = {
  id: string
  src: string
  alt: string
  title?: string
  memberSlug: string
  citySlug?: string
  category: GalleryCategory
  tags: string[]
  featured: boolean
  uploadedAt: string
}

// ============================================================
// Event
// ============================================================
export type EventCategory = 'イベント' | 'コンテスト' | '交流会' | 'オフ会'

export type Event = {
  id: string
  title: string
  date: string
  endDate?: string
  description: string
  category: EventCategory
  externalUrl: string
  organizer?: string
  imageUrl?: string
  isOnline: boolean
  location?: string
}

// ============================================================
// Article
// ============================================================
export type ArticleTag =
  | '建築テクニック'
  | 'インタビュー'
  | '都市紹介'
  | 'コラム'
  | '初心者向け'
  | '解説'

export type Article = {
  slug: string
  title: string
  excerpt: string
  coverImage: string
  authorSlug: string
  publishedAt: string
  updatedAt?: string
  tags: ArticleTag[]
  featured: boolean
  content: string
}

// ============================================================
// News Item
// ============================================================
export type NewsCategory = 'サイト更新' | '協力募集' | 'イベント' | 'コミュニティ'

export type NewsItem = {
  id: string
  date: string
  category: NewsCategory
  title: string
  excerpt?: string
  link?: string
  isNew: boolean
}
