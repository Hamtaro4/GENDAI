'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { X } from 'lucide-react'
import { TagBadge } from '@/components/common/TagBadge'
import { getMemberBySlug } from '@/data/members'
import { galleryItems, GALLERY_CATEGORIES } from '@/data/gallery'
import type { GalleryItem } from '@/types'

export function GalleryClient() {
  const [activeCategory, setActiveCategory] = useState<string>('すべて')
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null)

  const filtered =
    activeCategory === 'すべて'
      ? galleryItems
      : galleryItems.filter((g) => g.category === activeCategory)

  return (
    <div className="site-container py-12">
      {/* Tag filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {['すべて', ...GALLERY_CATEGORIES].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
              activeCategory === cat
                ? 'bg-teal-600 text-white border-teal-600'
                : 'bg-white text-gray-600 border-gray-200 hover:border-teal-300 hover:text-teal-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {filtered.map((item) => {
          const member = getMemberBySlug(item.memberSlug)
          return (
            <div key={item.id} className="group relative aspect-gallery rounded-lg overflow-hidden bg-teal-50">
              {/* 画像クリック → ライトボックス */}
              <button
                className="absolute inset-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-teal-500"
                onClick={() => setLightboxItem(item)}
                aria-label={item.alt}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors" />
              </button>
              {/* ホバー時オーバーレイ：タイトル + メンバーリンク */}
              <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-2 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity">
                {item.title && (
                  <p className="text-white text-xs font-bold line-clamp-1">{item.title}</p>
                )}
                {/* プロフィールが存在するメンバーのみリンク表示 */}
                {member && (
                  <Link
                    href={`/members/${member.slug}`}
                    className="text-teal-200 text-xs hover:text-white hover:underline transition-colors w-fit"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {member.name}
                  </Link>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <p className="text-lg font-medium">このカテゴリーの作品はまだありません</p>
        </div>
      )}

      {/* Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label="画像拡大表示"
        >
          <button
            className="absolute top-4 right-4 text-white p-2 hover:text-teal-300 transition-colors"
            onClick={() => setLightboxItem(null)}
            aria-label="閉じる"
          >
            <X size={28} />
          </button>
          <div
            className="relative max-w-5xl w-full max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightboxItem.src}
              alt={lightboxItem.alt}
              width={1200}
              height={800}
              className="object-contain w-full h-full rounded-lg"
              style={{ maxHeight: '80vh' }}
            />
            <div className="mt-3 text-white">
              {lightboxItem.title && (
                <p className="font-bold text-lg">{lightboxItem.title}</p>
              )}
              <div className="flex items-center gap-3 mt-1">
                {/* メンバー名 → プロフィールページへのリンク（プロフが存在する場合のみ） */}
                {(() => {
                  const member = getMemberBySlug(lightboxItem.memberSlug)
                  return member ? (
                    <Link
                      href={`/members/${member.slug}`}
                      className="text-teal-300 text-sm hover:text-teal-100 underline underline-offset-2 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {member.name}
                    </Link>
                  ) : null
                })()}
                <TagBadge tag={lightboxItem.category} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
