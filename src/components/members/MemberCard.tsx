import Link from 'next/link'
import { ClientImage } from '@/components/common/ClientImage'
import { SnsLinks } from '@/components/common/SnsLinks'
import { Badge } from '@/components/ui/badge'
import type { Member } from '@/types'

interface MemberCardProps {
  member: Member
}

export function MemberCard({ member }: MemberCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <Link href={`/members/${member.slug}`} className="shrink-0">
          <div className="relative w-16 h-16 rounded-full overflow-hidden bg-teal-100">
            <ClientImage
              src={member.avatarImage}
              alt={`${member.name}のアバター`}
              fill
              className="object-cover"
              sizes="64px"
            />
          </div>
        </Link>
        <div className="min-w-0">
          <Link href={`/members/${member.slug}`}>
            <h3 className="font-black text-gray-900 hover:text-teal-700 transition-colors truncate">
              {member.name}
            </h3>
          </Link>
          {member.nameRomaji && (
            <p className="text-xs text-gray-400 truncate">{member.nameRomaji}</p>
          )}
          <div className="flex flex-wrap gap-1 mt-1">
            {member.role.map((r) => (
              <Badge
                key={r}
                variant="secondary"
                className="text-xs py-0 px-1.5 bg-teal-50 text-teal-700"
              >
                {r}
              </Badge>
            ))}
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">{member.bio}</p>
      <SnsLinks sns={member.sns} size="sm" />
    </div>
  )
}
