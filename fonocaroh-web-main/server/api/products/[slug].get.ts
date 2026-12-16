import { collection, getDocs, limit, query, where } from 'firebase/firestore'
import { getPublicFirestore } from '../../utils/firebase-client'
import { serializeFirestoreDoc } from '../../utils/serialize-firestore'

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  if (!slug) {
    throw createError({ statusCode: 400, statusMessage: 'Missing slug' })
  }

  try {
    const db = getPublicFirestore()
    const snapshot = await getDocs(query(collection(db, 'products'), where('slug', '==', slug), limit(1)))
    if (snapshot.empty) {
      setResponseStatus(event, 404)
      return null
    }
    const doc = snapshot.docs[0]!
    return serializeFirestoreDoc({ id: doc.id, ...doc.data() })
  } catch (err: any) {
    console.error('Error loading product by slug (server):', err)
    setResponseStatus(event, 500)
    return null
  }
})
