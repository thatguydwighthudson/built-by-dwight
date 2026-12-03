'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function BookNav() {
  const pathname = usePathname()

  const showBack =
    pathname !== '/book' &&
    pathname !== '/book/confirm' &&
    !pathname.startsWith('/admin')

  let backHref = '/book'
  if (pathname.startsWith('/book/') && pathname !== '/book') {
    const segments = pathname.split('/').filter(Boolean)
    if (segments[0] === 'book' && segments[1] && segments[1] !== 'confirm' && segments[1] !== 'manage') {
      backHref = '/book'
    } else if (pathname.startsWith('/book/manage')) {
      backHref = '/'
    }
  }

  return (
    <nav className="book-nav">
      <div className="book-nav-inner">
        <Link href="/" className="book-wordmark">
          Dwight Hudson
        </Link>
        {showBack && (
          <Link href={backHref} className="book-back">
            ← Back
          </Link>
        )}
      </div>
    </nav>
  )
}
