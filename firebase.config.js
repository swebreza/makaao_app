// Import the functions you need from the SDKs you need
import { getAnalytics } from 'firebase/analytics'
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyDwhicWjsYyAEKfFwjL5TjswFPjO2gLMMI',
  authDomain: 'makaao-b11ee.firebaseapp.com',
  projectId: 'makaao-b11ee',
  storageBucket: 'makaao-b11ee.firebasestorage.app',
  messagingSenderId: '135878458225',
  appId: '1:135878458225:web:824625a97da0062aadd4d0',
  measurementId: 'G-P1Z15EWHEW',
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const analytics = getAnalytics(app)
const auth = getAuth(app)

export { auth }
export default app
