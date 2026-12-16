import {
  collection,
  query,
  orderBy,
  where,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  doc,
  Timestamp,
  type QueryConstraint
} from 'firebase/firestore'

export interface CourseModule {
  title: string
  description: string
  topics: string[]
  imageSrc?: string
}

export interface CourseInstructor {
  name: string
  title: string
  bio: string
  imageUrl: string
  specialties: string[]
}

export interface CourseBenefit {
  title: string
  description: string
}

export interface CourseData {
  id?: string
  slug: string
  title: string
  description: string
  price: number
  originalPrice: number
  currency: 'CLP'
  paymentUrl: string
  enrollmentOpen: boolean
  imageUrl: string
  imageStoragePath: string
  instructor: string
  duration: string
  level: 'principiante' | 'intermedio' | 'avanzado'
  category: 'deglucion' | 'fotobiomodulacion' | 'neurorehabilitacion' | 'ia' | 'laser' | 'recursos'
  featured: boolean
  published: boolean
  badge?: string
  badgeColor?: string
  subtitle?: string
  format?: string
  modules?: CourseModule[]
  instructors?: CourseInstructor[]
  benefits?: CourseBenefit[]
  visibleSections?: {
    hero: boolean
    benefits: boolean
    modules: boolean
    instructors: boolean
    enrollment: boolean
  }
  seo?: {
    metaTitle: string
    metaDescription: string
  }
  ctaText?: string
  ctaUrl?: string
  heroGradient?: string
  displayOrder?: number
  createdAt?: Timestamp
  updatedAt?: Timestamp
}

export const useCourses = () => {
  const { db, isAvailable } = useFirebase()
  const { uploadImage } = useImageUpload()

  const courses = ref<CourseData[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const COLLECTION = 'courses'

  const loadCourses = async (filters?: { published?: boolean; category?: string }) => {
    if (!isAvailable || import.meta.server) {
      loading.value = false
      return
    }

    loading.value = true
    error.value = null
    try {
      // Load all courses and filter client-side to avoid Firestore composite index requirements
      const q = query(collection(db, COLLECTION), orderBy('createdAt', 'desc'))
      const snapshot = await getDocs(q)

      let results = snapshot.docs.map(d => ({
        id: d.id,
        ...d.data()
      })) as CourseData[]

      // Deduplicate by slug — keep the most recent (first, since ordered by createdAt desc)
      const seen = new Set<string>()
      results = results.filter(c => {
        if (seen.has(c.slug)) return false
        seen.add(c.slug)
        return true
      })

      if (filters?.published !== undefined) {
        results = results.filter(c => c.published === filters.published)
      }
      if (filters?.category) {
        results = results.filter(c => c.category === filters.category)
      }

      courses.value = results
    } catch (err: any) {
      error.value = err.message
      console.error('Error loading courses:', err)
    } finally {
      loading.value = false
    }
  }

  const getCourseBySlug = async (slug: string): Promise<CourseData | null> => {
    if (!isAvailable || import.meta.server) return null
    try {
      const q = query(
        collection(db, COLLECTION),
        where('slug', '==', slug)
      )
      const snapshot = await getDocs(q)
      if (snapshot.empty) return null
      const d = snapshot.docs[0]!
      return { id: d.id, ...d.data() } as CourseData
    } catch (err: any) {
      console.error('Error getting course by slug:', err)
      return null
    }
  }

  const createCourse = async (data: Omit<CourseData, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = Timestamp.now()
    const courseData = {
      ...data,
      createdAt: now,
      updatedAt: now
    }
    const docRef = await addDoc(collection(db, COLLECTION), courseData)
    return docRef.id
  }

  const updateCourse = async (id: string, data: Partial<CourseData>) => {
    const updateData = {
      ...data,
      updatedAt: Timestamp.now()
    }
    delete updateData.id
    await updateDoc(doc(db, COLLECTION, id), updateData)
  }

  const uploadCourseImage = async (file: File, courseId: string) => {
    return await uploadImage(file, `courses/${courseId}`)
  }

  const coursesByCategory = computed(() => {
    const sorted = [...courses.value].sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999))
    const grouped: Record<string, CourseData[]> = {}
    for (const course of sorted) {
      const cat = course.category || 'otros'
      if (!grouped[cat]) grouped[cat] = []
      grouped[cat].push(course)
    }
    return grouped
  })

  const featuredCourses = computed(() => {
    return courses.value.filter(c => c.featured && c.published)
  })

  const formatCoursePrice = (course: CourseData): string => {
    if (!course.price) return 'Consultar precio'
    const formatted = new Intl.NumberFormat('es-CL', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(course.price)
    return `$${formatted} ${course.currency}`
  }

  return {
    courses,
    loading,
    error,
    loadCourses,
    getCourseBySlug,
    createCourse,
    updateCourse,
    uploadCourseImage,
    coursesByCategory,
    featuredCourses,
    formatCoursePrice
  }
}
