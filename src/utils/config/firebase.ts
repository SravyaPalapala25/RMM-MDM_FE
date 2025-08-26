import { initializeApp } from 'firebase/app'
import { getAuth, signInWithCustomToken } from 'firebase/auth'
import {
  getDownloadURL,
  getStorage,
  ref,
  uploadBytesResumable,
} from 'firebase/storage'
import { v4 as uuid } from 'uuid'

import { MutationFunction } from '@tanstack/react-query'
import { uploadFilesAPI } from '../api/upload'
import { UPLOAD } from '../constants/upload'
import {
  FIREBASE_API_KEY,
  FIREBASE_APP_ID,
  FIREBASE_AUTH_DOMAIN,
  FIREBASE_MEASUREMENT_ID,
  FIREBASE_MESSAGING_SENDER_ID,
  FIREBASE_PROJECT_ID,
  FIREBASE_STORAGE_BUCKET,
} from '../env'
import { getTenantId } from '../functions'

const firebaseConfig = {
  apiKey: FIREBASE_API_KEY,
  authDomain: FIREBASE_AUTH_DOMAIN,
  projectId: FIREBASE_PROJECT_ID,
  storageBucket: FIREBASE_STORAGE_BUCKET,
  messagingSenderId: FIREBASE_MESSAGING_SENDER_ID,
  appId: FIREBASE_APP_ID,
  measurementId: FIREBASE_MEASUREMENT_ID,
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)

export const storage = getStorage(app)

export const uploadFirebase = ({
  file,
  folderPath = '',
  isGetUrl = false,
  setProcess = () => {},
}: {
  file: File
  folderPath: string
  isGetUrl?: boolean
  setProcess: (progress: number) => void
}) => {
  return new Promise((resolve) => {
    if (!file.name || !folderPath) {
      resolve(null)
    }
    const fileName = [uuid(), file.name.split('.').pop()].join('.')
    const tenantId = getTenantId()
    const path = `${tenantId}/${folderPath}${fileName}`
    const category = UPLOAD.CATEGORY_NAME.FIREBASE
    const storageRef = ref(storage, path)
    const uploadTask = uploadBytesResumable(storageRef, file)
    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const prog = Math.round(
          (snapshot.bytesTransferred / snapshot.totalBytes) * 95,
        )
        if (setProcess) {
          setProcess(prog)
        }
      },
      () => {
        resolve(null)
      },
      () => {
        if (isGetUrl) {
          getDownloadURL(uploadTask.snapshot.ref)
            .then((downloadURL) => {
              resolve({
                name: file.name,
                fileName,
                path,
                type: file.type,
                size: file.size,
                category,
                url: downloadURL,
              })
            })
            .catch(() => {
              resolve({
                name: file.name,
                fileName,
                path,
                type: file.type,
                size: file.size,
                category,
              })
            })
        } else {
          resolve({
            name: file.name,
            fileName,
            path,
            type: file.type,
            size: file.size,
            category,
          })
        }
      },
    )
  })
}

export const uploadFirebaseMultiple = async (uploads: Array<any>) => {
  const payload = await Promise.all(
    uploads.map((upload: any) => {
      return uploadFirebase(upload)
    }),
  )

  const response = await uploadMutation({ attachments: payload })
  return response
}

const uploadMutation: MutationFunction<
  void,
  { attachments: Array<any> }
> = async ({ attachments }) => {
  const response = await uploadFilesAPI({ attachments })
  return response?.data ?? null
}

export const signInWithToken = async (token: string) => {
  try {
    const result = await signInWithCustomToken(auth, token)
    const uid = result?.user?.uid
    return uid
  } catch (error) {
    return error
  }
}

export const getURL = ({ path }: { path: string }) => {
  return new Promise((resolve) => {
    getDownloadURL(ref(storage, path))
      .then((downloadURL) => {
        resolve(downloadURL)
      })
      .catch(() => {
        resolve(null)
      })
  })
}
