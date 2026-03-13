'use client'

import Image from 'next/image'
import { useState } from 'react'

interface ClientImageProps {
  src: string
  alt: string
  fill?: boolean
  width?: number
  height?: number
  className?: string
  sizes?: string
  priority?: boolean
  style?: React.CSSProperties
  fallbackClassName?: string
}

export function ClientImage({
  src,
  alt,
  fill,
  width,
  height,
  className,
  sizes,
  priority,
  style,
  fallbackClassName = '',
}: ClientImageProps) {
  const [error, setError] = useState(false)

  if (error) {
    return (
      <div
        className={`bg-teal-50 flex items-center justify-center ${fallbackClassName}`}
        aria-label={alt}
      />
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={width}
      height={height}
      className={className}
      sizes={sizes}
      priority={priority}
      style={style}
      onError={() => setError(true)}
    />
  )
}
