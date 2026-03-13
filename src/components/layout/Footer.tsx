import Link from 'next/link'
import { SITE_NAME, NAV_ITEMS } from '@/lib/constants'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-teal-900 text-teal-100 mt-16">
      <div className="site-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center justify-center w-8 h-8 bg-teal-400 text-teal-900 text-xs font-black rounded">
                MAC
              </span>
              <div>
                <p className="text-sm font-bold text-white leading-none">MAC</p>
                <p className="text-xs text-teal-300 leading-none mt-0.5">Minecraft 現代建築コミュニティ</p>
              </div>
            </div>
            <p className="text-sm text-teal-200 leading-relaxed">
              現代建築の魅力を、次のビルダーへ。
              <br />
              Minecraftで現代都市を作る人たちの
              <br />
              ポータルサイトです。
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Navigation</h3>
            <nav className="flex flex-col gap-2">
              {NAV_ITEMS.slice(0, 6).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-teal-300 hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Links</h3>
            <div className="flex flex-col gap-2">
              <Link href="/news" className="text-sm text-teal-300 hover:text-white transition-colors">
                お知らせ
              </Link>
              <Link href="/contact" className="text-sm text-teal-300 hover:text-white transition-colors">
                お問い合わせ
              </Link>
              <Link href="/privacy" className="text-sm text-teal-300 hover:text-white transition-colors">
                プライバシーポリシー
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-teal-800 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-teal-400">
            © {year} {SITE_NAME}. All rights reserved.
          </p>
          <p className="text-xs text-teal-500">
            This site is not affiliated with Mojang Studios or Microsoft.
          </p>
        </div>
      </div>
    </footer>
  )
}
