import { collection, getDocs, orderBy, query } from 'firebase/firestore'
import { getPublicFirestore } from '../../utils/firebase-client'
import { serializeFirestoreDoc } from '../../utils/serialize-firestore'

export default defineEventHandler(async (event) => {
  const q = getQuery(event)

  try {
    const db = getPublicFirestore()
    const snapshot = await getDocs(query(collection(db, 'products'), orderBy('sortOrder', 'asc')))

    let results = snapshot.docs.map((d) => serializeFirestoreDoc({ id: d.id, ...d.data() }))

    if (q.active !== undefined) {
      const wantActive = q.active === 'true'
      results = results.filter((p: any) => p.active === wantActive)
    }
    if (q.category) {
      results = results.filter((p: any) => p.category === q.category)
    }

    return results
  } catch (err: any) {
    console.error('Error loading products (server):', err)
    return []
  }
})
