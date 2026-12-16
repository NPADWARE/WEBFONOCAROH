import { ref as storageRef, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage'

const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

export const useImageUpload = () => {
  const { storage, isAvailable } = useFirebase()
  const uploading = ref(false)
  const uploadProgress = ref(0)
  const uploadError = ref<string | null>(null)

  const validateFile = (file: File): string | null => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return 'Tipo de archivo no permitido. Use JPG, PNG, WebP o GIF.'
    }
    if (file.size > MAX_FILE_SIZE) {
      return 'El archivo excede el tamaño máximo de 5MB.'
    }
    return null
  }

  const uploadImage = async (
    file: File,
    path: string,
    onProgress?: (progress: number) => void
  ): Promise<{ url: string; storagePath: string }> => {
    const error = validateFile(file)
    if (error) {
      throw new Error(error)
    }

    uploading.value = true
    uploadProgress.value = 0
    uploadError.value = null

    try {
      const ext = file.name.split('.').pop()
      const timestamp = Date.now()
      const storagePath = `${path}/${timestamp}.${ext}`
      const fileRef = storageRef(storage, storagePath)

      const uploadTask = uploadBytesResumable(fileRef, file)

      return await new Promise((resolve, reject) => {
        uploadTask.on(
          'state_changed',
          (snapshot) => {
            const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100
            uploadProgress.value = progress
            onProgress?.(progress)
          },
          (err) => {
            uploadError.value = err.message
            uploading.value = false
            reject(err)
          },
          async () => {
            const url = await getDownloadURL(uploadTask.snapshot.ref)
            uploading.value = false
            uploadProgress.value = 100
            resolve({ url, storagePath })
          }
        )
      })
    } catch (err: any) {
      uploading.value = false
      uploadError.value = err.message
      throw err
    }
  }

  const deleteImage = async (storagePath: string): Promise<void> => {
    if (!storagePath) return
    try {
      const fileRef = storageRef(storage, storagePath)
      await deleteObject(fileRef)
    } catch (err: any) {
      // Ignore not-found errors (file already deleted)
      if (err.code !== 'storage/object-not-found') {
        throw err
      }
    }
  }

  return {
    uploading,
    uploadProgress,
    uploadError,
    uploadImage,
    deleteImage,
    validateFile
  }
}
