import admin from 'firebase-admin'

if (!admin.apps.length) {
  const serviceAccountStr = process.env.FIREBASE_SERVICE_ACCOUNT || ''
  if (!serviceAccountStr) {
    // do not throw here; API routes will fail later if admin is required but env is missing
    console.warn('FIREBASE_SERVICE_ACCOUNT not set')
  } else {
    try {
      const serviceAccount = JSON.parse(serviceAccountStr)
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
      })
    } catch (err) {
      console.error('Failed to initialize firebase-admin', err)
    }
  }
}

export const adminDb = admin.firestore()
export const adminAuth = admin.auth()
export const adminStorage = admin.storage().bucket()
