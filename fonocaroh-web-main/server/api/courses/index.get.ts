import { collection, getDocs, orderBy, query } from 'firebase/firestore'
import { getPublicFirestore } from '../../utils/firebase-client'
import { serializeFirestoreDoc } from '../../utils/serialize-firestore'

export default defineEventHandler(async (event) => {
  const q = getQuery(event)

  try {
    const db = getPublicFirestore()
    const snapshot = await getDocs(query(collection(db, 'courses'), orderBy('createdAt', 'desc')))

    let results = snapshot.docs.map((d) => serializeFirestoreDoc({ id: d.id, ...d.data() }))

    // Deduplicate by slug — keep the most recent (first, since ordered by createdAt desc)
    const seen = new Set<string>()
    results = results.filter((c: any) => {
      if (seen.has(c.slug)) return false
      seen.add(c.slug)
      return true
    })

    if (q.published !== undefined) {
      const wantPublished = q.published === 'true'
      results = results.filter((c: any) => c.published === wantPublished)
    }
    if (q.category) {
      results = results.filter((c: any) => c.category === q.category)
    }

    return results
  } catch (err: any) {
    console.error('Error loading courses (server):', err)
    return []
  }
})
