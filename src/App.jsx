import React, { useEffect } from 'react'
import BookFinder from './components/BookFinder'

export default function App() {
  useEffect(() => {
    // Sets the browser tab title dynamically
    document.title = 'Book Finder'
  }, [])

  return (
    <div>
      <BookFinder />
    </div>
  )
}
