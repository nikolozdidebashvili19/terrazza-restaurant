'use client'

// Unsplash serves resized, auto-formatted (AVIF/WebP) images through URL params,
// so next/image gets a full responsive srcset without extra infrastructure.
export default function unsplashLoader({ src, width, quality }) {
  if (src.startsWith('https://images.unsplash.com/')) {
    const url = new URL(src)
    url.searchParams.set('w', String(width))
    url.searchParams.set('q', String(quality || 72))
    url.searchParams.set('auto', 'format')
    url.searchParams.set('fit', 'max')
    return url.toString()
  }
  return src
}
