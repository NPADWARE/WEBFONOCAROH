// Converts Firestore Admin Timestamp fields to ISO strings so documents
// returned from server API routes serialize cleanly to JSON.
export function serializeFirestoreDoc<T = any>(data: Record<string, any>): T {
  const result: Record<string, any> = {}
  for (const [key, value] of Object.entries(data)) {
    result[key] = value && typeof value.toDate === 'function'
      ? value.toDate().toISOString()
      : value
  }
  return result as T
}
