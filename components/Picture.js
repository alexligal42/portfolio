// Shows an image from the admin panel, or a grey placeholder box when there's none yet.
import Image from 'next/image'
import { createImageUrlBuilder } from '@sanity/image-url'
import { projectId, dataset } from '@/sanity/env'

const builder = projectId ? createImageUrlBuilder({ projectId, dataset }) : null

export function imageUrl(source, width = 1600) {
  if (!builder || !source?.asset) return null
  return builder.image(source).width(width).auto('format').url()
}

export default function Picture({ image, alt, label = 'Image', ratio = '4 / 3', sizes = '100vw', priority = false, className = '' }) {
  const src = imageUrl(image, 2000)
  if (!src) {
    return (
      <div className={`placeholder ${className}`} style={{ aspectRatio: ratio }} aria-hidden="true">
        <span>{label}</span>
      </div>
    )
  }
  const dims = image.asset?._ref?.split('-')[2]?.split('x') || []
  const w = Number(dims[0]) || 1600
  const h = Number(dims[1]) || 1200
  return (
    <Image
      src={src}
      alt={alt ?? image.alt ?? ''}
      width={w}
      height={h}
      sizes={sizes}
      priority={priority}
      className={`picture ${className}`}
    />
  )
}
