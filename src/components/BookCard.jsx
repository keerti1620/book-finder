import React from 'react'

export default function BookCard({ book, onToggleFav, isFav }) {
  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : null

  return (
    <article className="border rounded-lg p-3 flex gap-3 bg-white shadow-sm">
      {/* Book Cover */}
      <div className="w-20 h-28 bg-gray-100 flex-shrink-0 rounded overflow-hidden">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={`Cover of ${book.title}`}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-sm text-slate-400">
            No cover
          </div>
        )}
      </div>

      {/* Book Info */}
      <div className="flex-1">
        <h4 className="font-semibold text-sm text-indigo-600">
          {book.title}
        </h4>
        <div className="text-xs text-slate-600 mt-1">
          {book.author_name ? book.author_name.join(', ') : 'Unknown author'}
        </div>
        <div className="text-xs text-slate-500 mt-2">
          {book.first_publish_year
            ? `First published: ${book.first_publish_year}`
            : ''}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col items-end gap-2">
        <button
          onClick={() =>
            window.location.href = `https://openlibrary.org${book.key}`

          }
          className="text-sm text-indigo-600 underline hover:text-indigo-800"
        >
          View Details
        </button>
        <button
          onClick={onToggleFav}
          className={`px-3 py-1 rounded text-sm ${
            isFav ? 'bg-yellow-400' : 'border'
          }`}
        >
          {isFav ? 'Favorited' : 'Save'}
        </button>
      </div>
    </article>
  )
}
