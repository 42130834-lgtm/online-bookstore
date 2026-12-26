import { useState } from 'react'
import api from '../api.js'

const palette = [
  ['#7c2d12', '#9a3412'],
  ['#14532d', '#064e3b'],
  ['#1e3a8a', '#172554'],
  ['#581c87', '#3b0764'],
]

// Shows the photo uploaded by the admin, or /public/covers/<id>.jpg. If the picture is missing, it draws a coloured cover instead.
export default function BookCover({ book, size = 'md' }) {
  const [failed, setFailed] = useState(false)
  const src = book.image
    ? `${api.defaults.baseURL}/images/${book.image}`
    : `/online-bookstore/covers/${book.id}.jpg`
  const [from, to] = palette[book.id % palette.length]
  const label = `Cover of ${book.title} by ${book.author}`

  if (!failed) {
    return (
      <img
        src={src}
        alt={label}
        className={`cover cover-${size}`}
        onError={() => setFailed(true)}
      />
    )
  }

  return (
    <div
      className={`cover cover-${size} cover-drawn`}
      style={{ background: `linear-gradient(145deg, ${from}, ${to})` }}
      role="img"
      aria-label={label}
    >
      <span className="cover-title">{book.title}</span>
      <span className="cover-author">{book.author}</span>
    </div>
  )
}
