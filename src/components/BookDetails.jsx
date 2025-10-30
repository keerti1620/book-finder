import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'

export default function BookDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  return (
    <div className="p-6">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 px-4 py-2 border rounded text-indigo-600 hover:bg-indigo-50"
      >
        ← Back to Home
      </button>
      <h2 className="text-2xl font-semibold text-indigo-600">Book Details</h2>
      <p className="text-slate-600 mt-2">Book ID: {id}</p>
      <p className="text-slate-500 mt-4">
        (Here you can fetch more info about the book using the Open Library API.)
      </p>
    </div>
  )
}
