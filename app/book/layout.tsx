import BookNav from '@/components/book/BookNav'
import './book.css'

export default function BookLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="book-shell">
      <BookNav />
      {children}
    </div>
  )
}
