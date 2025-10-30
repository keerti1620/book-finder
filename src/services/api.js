import axios from 'axios'

const BASE = 'https://openlibrary.org/search.json'

export async function searchBooks(title) {
  const params = { title }
  const resp = await axios.get(BASE, { params })
  if (!resp || !resp.data) return []
  const docs = resp.data.docs || []
  return docs.slice(0, 200).map(d => ({
    key: d.key || `${d.title}-${d.cover_i || ''}`,
    title: d.title,
    author_name: d.author_name || [],
    first_publish_year: d.first_publish_year,
    cover_i: d.cover_i,
    isbn: d.isbn || [],
    publisher: d.publisher || []
  }))
}
