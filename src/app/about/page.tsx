import type { Metadata } from 'next'
import { PageHero } from '@/components/common/PageHero'
import { SectionTitle } from '@/components/common/SectionTitle'
import { MemberCard } from '@/components/members/MemberCard'
import { DiscordCta } from '@/components/home/DiscordCta'
import { getManagementMembers } from '@/data/members'

export const metadata: Metadata = {
  title: 'コミュニティについて',
  description:
    'Minecraft現代建築コミュニティの理念・目標・運営メンバーについて。現代建築の魅力を広め、次のビルダーへ繋ぐコミュニティです。',
}

export default function AboutPage() {
  const managementMembers = getManagementMembers()

  return (
    <div>
      <PageHero
        title="コミュニティについて"
        titleEn="ABOUT"
        subtitle="Minecraft現代建築コミュニティの理念・目標・運営メンバーについて"
      />

      <div className="site-container py-16">

        {/* ─── 理念 ──────────────────────────────────────────── */}
        <section className="max-w-3xl mx-auto mb-16">
          <SectionTitle title="私たちの理念" titleEn="PHILOSOPHY" />
          <div className="prose prose-teal max-w-none space-y-6 text-gray-700 leading-relaxed">
            <p className="text-lg">
              <strong>「現代建築の魅力を、次のビルダーへ。」</strong>
            </p>
            <p>
              Minecraftで現代建築を楽しむビルダーたちが集まり、作品を見せ合い、技術を共有し、
              互いに刺激し合えるコミュニティを目指しています。
            </p>
            <p>
              現代建築というジャンルは、他のビルドスタイルと比べてまだ情報が少なく、
              「どこから始めればいいか分からない」という声を多く聞きます。
              このサイトは、そんな初心者ビルダーが現代建築の入口を見つけられる場所であり、
              ベテランビルダーが作品を発信できる場所でもあります。
            </p>
            <p>
              界隈を超えて、Minecraftをプレイするすべての人に現代建築の面白さを知ってほしい。
              そんな思いで運営しています。
            </p>
          </div>
        </section>

        {/* ─── ビジョン ─────────────────────────────────────── */}
        <section className="mb-16">
          <SectionTitle title="目標・ビジョン" titleEn="VISION" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {VISION_ITEMS.map((item) => (
              <div key={item.title} className="bg-teal-50 rounded-2xl p-6 hover:bg-teal-100/60 transition-colors">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-black text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Discord 参加バナー（コンパクト版） ──────────────── */}
        <section className="mb-16">
          <DiscordCta
            variant="compact"
            title="Discord でコミュニティに参加しよう"
            description="現代建築ビルダーが集まる Discord サーバーで、作品を共有したりイベントに参加したりしよう。初心者歓迎！"
          />
        </section>

        {/* ─── 運営メンバー ─────────────────────────────────── */}
        {managementMembers.length > 0 && (
          <section className="mb-16">
            <SectionTitle title="運営メンバー" titleEn="MANAGEMENT" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {managementMembers.map((member) => (
                <MemberCard key={member.slug} member={member} />
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  )
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ビジョンカードのデータ
// テキスト・アイコンをここで変更できます
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const VISION_ITEMS = [
  {
    icon: '🌐',
    title: '情報発信',
    description: '現代建築の都市・技術・文化をこのサイトで全てわかるように。日本最大の現代建築情報サイトを目指します。',
  },
  {
    icon: '🤝',
    title: 'コミュニティ形成',
    description: '界隈を超えた交流の場を提供。初心者からベテランまで、全てのビルダーが活躍できるコミュニティを。',
  },
  {
    icon: '🏗️',
    title: '技術継承',
    description: '建築テクニック・都市設計のノウハウを記事・コラムで共有。次世代のビルダーを育てます。',
  },
] as const
