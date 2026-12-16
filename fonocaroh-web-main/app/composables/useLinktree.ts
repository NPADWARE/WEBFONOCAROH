import {
  collection,
  query,
  orderBy,
  getDocs,
  getDoc,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  Timestamp
} from 'firebase/firestore'

export interface LinktreeLink {
  id?: string
  title: string
  subtitle: string
  url: string
  isExternal: boolean
  category: 'navigation' | 'course' | 'social' | 'contact'
  icon: string
  imageUrl: string
  badge: string
  badgeColor: string
  price: string
  gradient: string
  sortOrder: number
  active: boolean
  updatedAt?: Timestamp
}

export interface LinktreeConfig {
  profileImage: string
  title: string
  subtitle: string
  description: string
  socialSectionTitle: string
  contactSectionTitle: string
  footerText: string
  footerYear: string
  showBadges: boolean
  badgeLeft: string
  badgeRight: string
  footerBottom: string
  updatedAt?: Timestamp
}

const DEFAULT_CONFIG: LinktreeConfig = {
  profileImage: '/img/logos/fonocaroh.jpg',
  title: 'FONOCAROH',
  subtitle: 'Neurorehabilitacion',
  description: 'Formacion de excelencia en neurorehabilitacion y fonoaudiologia',
  socialSectionTitle: 'Siguenos',
  contactSectionTitle: 'Contacto',
  footerText: 'Transformando la neurorehabilitacion desde 2020',
  footerYear: '2026',
  showBadges: true,
  badgeLeft: 'Certificado',
  badgeRight: '+300 Profesionales',
  footerBottom: 'Hecho con amor para profesionales de la fonoaudiologia'
}

export const useLinktree = () => {
  const { db, isAvailable } = useFirebase()

  const links = ref<LinktreeLink[]>([])
  const config = ref<LinktreeConfig>({ ...DEFAULT_CONFIG })
  const loading = ref(false)
  const error = ref<string | null>(null)

  const COLLECTION = 'linktree-links'
  const CONFIG_DOC = 'linktree-config'

  const loadLinks = async () => {
    if (!isAvailable || import.meta.server) {
      loading.value = false
      return
    }

    loading.value = true
    error.value = null
    try {
      const q = query(collection(db, COLLECTION), orderBy('sortOrder', 'asc'))
      const snapshot = await getDocs(q)

      links.value = snapshot.docs.map(d => ({
        id: d.id,
        ...d.data()
      })) as LinktreeLink[]
    } catch (err: any) {
      error.value = err.message
      console.error('Error loading linktree links:', err)
    } finally {
      loading.value = false
    }
  }

  const createLink = async (data: Omit<LinktreeLink, 'id' | 'updatedAt'>) => {
    const linkData = {
      ...data,
      updatedAt: Timestamp.now()
    }
    const docRef = await addDoc(collection(db, COLLECTION), linkData)
    return docRef.id
  }

  const updateLink = async (id: string, data: Partial<LinktreeLink>) => {
    const updateData = {
      ...data,
      updatedAt: Timestamp.now()
    }
    delete updateData.id
    await updateDoc(doc(db, COLLECTION, id), updateData)
  }

  const deleteLink = async (id: string) => {
    await deleteDoc(doc(db, COLLECTION, id))
  }

  const reorderLinks = async (reorderedLinks: LinktreeLink[]) => {
    const updates = reorderedLinks.map((link, index) => {
      if (link.id) {
        return updateDoc(doc(db, COLLECTION, link.id), {
          sortOrder: index,
          updatedAt: Timestamp.now()
        })
      }
    }).filter(Boolean)
    await Promise.all(updates)
  }

  const loadConfig = async () => {
    if (!isAvailable || import.meta.server) return
    try {
      const docSnap = await getDoc(doc(db, 'settings', CONFIG_DOC))
      if (docSnap.exists()) {
        config.value = { ...DEFAULT_CONFIG, ...docSnap.data() } as LinktreeConfig
      }
    } catch (err) {
      console.error('Error loading linktree config:', err)
    }
  }

  const saveConfig = async (data: Partial<LinktreeConfig>) => {
    if (!isAvailable) return
    const saveData = {
      ...data,
      updatedAt: Timestamp.now()
    }
    await setDoc(doc(db, 'settings', CONFIG_DOC), saveData, { merge: true })
    config.value = { ...config.value, ...data }
  }

  const activeLinks = computed(() => {
    return links.value.filter(l => l.active)
  })

  const linksByCategory = computed(() => {
    const active = activeLinks.value
    const grouped: Record<string, LinktreeLink[]> = {
      navigation: [],
      course: [],
      social: [],
      contact: []
    }
    for (const link of active) {
      const cat = link.category || 'navigation'
      if (!grouped[cat]) grouped[cat] = []
      grouped[cat].push(link)
    }
    return grouped
  })

  return {
    links,
    config,
    loading,
    error,
    loadLinks,
    loadConfig,
    saveConfig,
    createLink,
    updateLink,
    deleteLink,
    reorderLinks,
    activeLinks,
    linksByCategory
  }
}
