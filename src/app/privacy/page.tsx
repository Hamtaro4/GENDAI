import type { Metadata } from 'next'
import { PageHero } from '@/components/common/PageHero'
import { SITE_NAME } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'プライバシーポリシー',
  description: `${SITE_NAME}のプライバシーポリシー`,
}

export default function PrivacyPage() {
  return (
    <div>
      <PageHero title="プライバシーポリシー" titleEn="PRIVACY POLICY" />

      <div className="site-container py-12">
        <div className="max-w-3xl prose prose-teal prose-headings:font-black prose-h2:text-lg prose-p:text-gray-700 prose-p:leading-relaxed">
          <p className="text-sm text-gray-400 mb-8">最終更新日: 2026年3月13日</p>

          <h2>1. 基本方針</h2>
          <p>
            {SITE_NAME}（以下「当サイト」）は、ユーザーの個人情報の保護に努めます。
            本ポリシーは、当サイトにおける個人情報の取り扱いについて説明するものです。
          </p>

          <h2>2. 収集する情報</h2>
          <p>
            当サイトでは、お問い合わせフォーム（Google フォーム）を通じてお名前・メールアドレスなどの
            情報をご提供いただく場合があります。その他、アクセスログ（IPアドレス、ブラウザ情報等）が
            サーバーに記録される場合があります。
          </p>

          <h2>3. 個人情報の利用目的</h2>
          <p>収集した個人情報は、以下の目的にのみ使用します。</p>
          <ul>
            <li>お問い合わせへの対応</li>
            <li>サービス改善のための統計分析（個人を特定しない形で）</li>
          </ul>

          <h2>4. 第三者への提供</h2>
          <p>
            当サイトは、以下の場合を除き、収集した個人情報を第三者に提供することはありません。
          </p>
          <ul>
            <li>ユーザーの同意がある場合</li>
            <li>法令に基づく場合</li>
          </ul>

          <h2>5. Cookieについて</h2>
          <p>
            当サイトではCookieを使用する場合があります。ブラウザの設定によりCookieを無効にすることができますが、
            一部の機能が利用できなくなる場合があります。
          </p>

          <h2>6. 外部サービス</h2>
          <p>当サイトは以下の外部サービスへのリンクを含みます。</p>
          <ul>
            <li>Google フォーム（お問い合わせ）</li>
            <li>X (Twitter)、YouTube、Instagram等のSNSプラットフォーム</li>
            <li>Discord</li>
          </ul>
          <p>
            これらの外部サービスの利用にあたっては、各サービスのプライバシーポリシーが適用されます。
            当サイトはこれらのサービスにおけるデータ取り扱いに関して責任を負いません。
          </p>

          <h2>7. 免責事項</h2>
          <p>
            当サイトに掲載されている情報の正確性・完全性については万全を期していますが、
            その内容を保証するものではありません。当サイトの利用に起因するいかなる損害についても、
            当サイトは責任を負いません。
          </p>
          <p>
            当サイトはMojang Studios・Microsoftとは一切関係のない非公式サイトです。
            Minecraftに関連するコンテンツの権利はMojang Studios・Microsoftに帰属します。
          </p>

          <h2>8. お問い合わせ</h2>
          <p>
            本ポリシーに関するお問い合わせは、<a href="/contact">お問い合わせフォーム</a>よりご連絡ください。
          </p>

          <h2>9. ポリシーの変更</h2>
          <p>
            当サイトは、本ポリシーを予告なく変更することがあります。
            変更後のポリシーは、当ページに掲載した時点から有効になります。
          </p>
        </div>
      </div>
    </div>
  )
}
