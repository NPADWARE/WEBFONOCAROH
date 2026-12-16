import {
  collection,
  query,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  Timestamp
} from 'firebase/firestore'

export interface EventData {
  id?: string
  title: string
  description: string
  location: {
    city: string
    country: string
    venue?: string
  }
  dates: {
    startDate: Timestamp | Date
    endDate?: Timestamp | Date
  }
  organizer: string
  role: 'Docente' | 'Ponente' | 'Conferencista'
  imageUrl: string
  imageStoragePath: string
  contactLink?: string
  content?: string[]
  targetAudience?: string
  sponsors?: string[]
  featured: boolean
  published: boolean
  createdAt?: Timestamp
  updatedAt?: Timestamp
}

export const useEvents = () => {
  const { db, isAvailable } = useFirebase()
  const { uploadImage, deleteImage } = useImageUpload()

  const events = ref<EventData[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const COLLECTION = 'events'

  const loadEvents = async (filters?: { published?: boolean }) => {
    // Skip on server-side (Firebase client plugin only runs on client)
    if (!isAvailable || import.meta.server) {
      loading.value = false
      return
    }

    loading.value = true
    error.value = null
    try {
      // Load all events and filter client-side to avoid Firestore composite index requirements
      const q = query(collection(db, COLLECTION))
      const snapshot = await getDocs(q)

      let results = snapshot.docs.map(d => ({
        id: d.id,
        ...d.data()
      })) as EventData[]

      // Sort by startDate descending (client-side)
      results.sort((a, b) => {
        const dateA = a.dates?.startDate instanceof Timestamp ? a.dates.startDate.toMillis() : new Date(a.dates?.startDate as any).getTime()
        const dateB = b.dates?.startDate instanceof Timestamp ? b.dates.startDate.toMillis() : new Date(b.dates?.startDate as any).getTime()
        return dateB - dateA
      })

      if (filters?.published !== undefined) {
        results = results.filter(e => e.published === filters.published)
      }

      events.value = results
    } catch (err: any) {
      error.value = err.message
      console.error('Error loading events:', err)
    } finally {
      loading.value = false
    }
  }

  const createEvent = async (data: Omit<EventData, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = Timestamp.now()
    const eventData = {
      ...data,
      dates: {
        startDate: data.dates.startDate instanceof Date
          ? Timestamp.fromDate(data.dates.startDate)
          : data.dates.startDate,
        ...(data.dates.endDate && {
          endDate: data.dates.endDate instanceof Date
            ? Timestamp.fromDate(data.dates.endDate)
            : data.dates.endDate
        })
      },
      createdAt: now,
      updatedAt: now
    }
    const docRef = await addDoc(collection(db, COLLECTION), eventData)
    return docRef.id
  }

  const updateEvent = async (id: string, data: Partial<EventData>) => {
    const updateData: any = {
      ...data,
      updatedAt: Timestamp.now()
    }
    if (data.dates?.startDate instanceof Date) {
      updateData.dates = {
        ...updateData.dates,
        startDate: Timestamp.fromDate(data.dates.startDate)
      }
    }
    if (data.dates?.endDate instanceof Date) {
      updateData.dates = {
        ...updateData.dates,
        endDate: Timestamp.fromDate(data.dates.endDate)
      }
    }
    delete updateData.id
    await updateDoc(doc(db, COLLECTION, id), updateData)
  }

  const deleteEvent = async (id: string) => {
    const eventDoc = await getDoc(doc(db, COLLECTION, id))
    if (eventDoc.exists()) {
      const data = eventDoc.data()
      if (data.imageStoragePath) {
        await deleteImage(data.imageStoragePath)
      }
    }
    await deleteDoc(doc(db, COLLECTION, id))
  }

  const uploadEventImage = async (file: File, eventId: string) => {
    return await uploadImage(file, `events/${eventId}`)
  }

  const getEventDate = (event: EventData): Date => {
    const startDate = event.dates?.startDate
    if (startDate instanceof Timestamp) {
      return startDate.toDate()
    }
    if (startDate instanceof Date) {
      return startDate
    }
    return new Date(startDate as any)
  }

  const upcomingEvents = computed(() => {
    const now = new Date()
    return events.value
      .filter(e => {
        const eventDate = getEventDate(e)
        return eventDate > now
      })
      .sort((a, b) => getEventDate(a).getTime() - getEventDate(b).getTime())
  })

  const pastEvents = computed(() => {
    const now = new Date()
    return events.value
      .filter(e => {
        const eventDate = getEventDate(e)
        return eventDate <= now
      })
      .sort((a, b) => getEventDate(b).getTime() - getEventDate(a).getTime())
  })

  const isUpcoming = (event: EventData): boolean => {
    return getEventDate(event) > new Date()
  }

  const formatEventDate = (event: EventData): string => {
    const date = getEventDate(event)
    return date.toLocaleDateString('es-CL', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return {
    events,
    loading,
    error,
    loadEvents,
    createEvent,
    updateEvent,
    deleteEvent,
    uploadEventImage,
    upcomingEvents,
    pastEvents,
    isUpcoming,
    formatEventDate,
    getEventDate
  }
}
