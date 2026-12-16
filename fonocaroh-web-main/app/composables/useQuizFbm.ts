import {
  collection,
  query,
  orderBy,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  Timestamp
} from 'firebase/firestore'

export interface QuizOption {
  value: string
  label: string
}

export interface QuizQuestionData {
  id?: string
  key: string
  title: string
  sortOrder: number
  options: QuizOption[]
  active: boolean
  updatedAt?: Timestamp
}

export const useQuizFbm = () => {
  const { db, isAvailable } = useFirebase()

  const questions = ref<QuizQuestionData[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const COLLECTION = 'quiz-fbm-questions'

  const loadQuestions = async () => {
    if (!isAvailable || import.meta.server) {
      loading.value = false
      return
    }

    loading.value = true
    error.value = null
    try {
      const q = query(collection(db, COLLECTION), orderBy('sortOrder', 'asc'))
      const snapshot = await getDocs(q)

      questions.value = snapshot.docs.map(d => ({
        id: d.id,
        ...d.data()
      })) as QuizQuestionData[]
    } catch (err: any) {
      error.value = err.message
      console.error('Error loading quiz questions:', err)
    } finally {
      loading.value = false
    }
  }

  const createQuestion = async (data: Omit<QuizQuestionData, 'id' | 'updatedAt'>) => {
    const questionData = {
      ...data,
      updatedAt: Timestamp.now()
    }
    const docRef = await addDoc(collection(db, COLLECTION), questionData)
    return docRef.id
  }

  const updateQuestion = async (id: string, data: Partial<QuizQuestionData>) => {
    const updateData = {
      ...data,
      updatedAt: Timestamp.now()
    }
    delete updateData.id
    await updateDoc(doc(db, COLLECTION, id), updateData)
  }

  const deleteQuestion = async (id: string) => {
    await deleteDoc(doc(db, COLLECTION, id))
  }

  const reorderQuestions = async (reorderedQuestions: QuizQuestionData[]) => {
    const updates = reorderedQuestions.map((q, index) => {
      if (q.id) {
        return updateDoc(doc(db, COLLECTION, q.id), {
          sortOrder: index,
          updatedAt: Timestamp.now()
        })
      }
    }).filter(Boolean)
    await Promise.all(updates)
  }

  const activeQuestions = computed(() => {
    return questions.value.filter(q => q.active)
  })

  return {
    questions,
    loading,
    error,
    loadQuestions,
    createQuestion,
    updateQuestion,
    deleteQuestion,
    reorderQuestions,
    activeQuestions
  }
}
