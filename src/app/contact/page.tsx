import type { Metadata } from 'next'
import { ExternalLink } from 'lucide-react'
import { PageHero } from '@/components/common/PageHero'
import { GOOGLE_FORM_URL, GOOGLE_FORM_EMBED_URL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'お問い合わせ',
  description:
    'Minecraft現代建築コミュニティへのお問い合わせはこちら。参加希望・掲載依頼・その他ご連絡はGoogleフォームよりお願いします。',
}

export default function ContactPage() {
  return (
    <div>
      <PageHero
        title="お問い合わせ"
        titleEn="CONTACT"
        subtitle="参加希望・掲載依頼・その他ご連絡はGoogleフォームよりお願いします"
      />

      <div className="site-container py-12">
        <div className="max-w-2xl mx-auto">
          {/* Info */}
          <div className="bg-teal-50 rounded-xl p-6 mb-8">
            <h2 className="font-black text-gray-900 mb-3">お問い合わせ内容の例</h2>
            <ul className="space-y-2 text-sm text-gray-600">
              {[
                '都市・作品の掲載依頼',
                'コミュニティへの参加希望',
                'サイト掲載内容の修正・削除依頼',
                '取材・コラボレーションのご相談',
                'その他ご意見・ご感想',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="text-teal-500">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Direct link button */}
          <div className="text-center mb-8">
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-teal-600 text-white font-bold px-8 py-4 rounded-xl text-lg hover:bg-teal-700 transition-colors shadow-sm"
            >
              お問い合わせフォームを開く
              <ExternalLink size={18} />
            </a>
            <p className="text-sm text-gray-400 mt-3">
              ※ フォームはGoogleフォームを使用しています（新しいタブで開きます）
            </p>
          </div>

          {/* Embedded form */}
          <div className="border border-gray-200 rounded-xl overflow-hidden">
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
              <p className="text-sm font-medium text-gray-600">
                フォームが表示されない場合は上のボタンからアクセスしてください
              </p>
            </div>
            <iframe
              src={GOOGLE_FORM_EMBED_URL}
              width="100%"
              height="800"
              frameBorder="0"
              marginHeight={0}
              marginWidth={0}
              title="お問い合わせフォーム"
              className="block"
              loading="lazy"
            >
              読み込んでいます…
            </iframe>
          </div>
        </div>
      </div>
    </div>
  )
}
