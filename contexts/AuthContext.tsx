import AsyncStorage from '@react-native-async-storage/async-storage'
import * as AuthSession from 'expo-auth-session'
import * as Crypto from 'expo-crypto'
import * as WebBrowser from 'expo-web-browser'
import {
  signOut as firebaseSignOut,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithCredential,
} from 'firebase/auth'
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react'
import { auth } from '../firebase.config'

// Complete the auth session in the browser
WebBrowser.maybeCompleteAuthSession()

// Types
interface User {
  uid: string
  email: string | null
  displayName: string | null
  photoURL: string | null
}

interface AuthContextType {
  user: User | null
  loading: boolean
  error: string | null
  signInWithGoogle: () => Promise<void>
  signOut: () => Promise<void>
  clearError: () => void
}

// Create Context
const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Provider Props
interface AuthProviderProps {
  children: ReactNode
}

// AuthProvider Component
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Listen to Firebase auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (firebaseUser) {
          // User is signed in
          const user: User = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
            photoURL: firebaseUser.photoURL,
          }
          setUser(user)

          // Store user data in AsyncStorage
          await AsyncStorage.setItem('user', JSON.stringify(user))
          console.log('Firebase user authenticated:', firebaseUser.email)
        } else {
          // User is signed out
          setUser(null)
          await AsyncStorage.removeItem('user')
          console.log('Firebase user signed out')
        }
      } catch (error) {
        console.error('Error handling auth state change:', error)
      } finally {
        setLoading(false)
      }
    })

    return () => unsubscribe()
  }, [])

  // Google Sign-In function (Real implementation with Firebase)
  const signInWithGoogle = async (): Promise<void> => {
    try {
      setLoading(true)
      setError(null)

      console.log('Starting Google Sign-In process...')

      // Create the redirect URI
      const redirectUri = AuthSession.makeRedirectUri()

      console.log('Redirect URI:', redirectUri)

      // Create a code challenge for PKCE
      const codeChallenge = await Crypto.digestStringAsync(
        Crypto.CryptoDigestAlgorithm.SHA256,
        redirectUri,
        { encoding: Crypto.CryptoEncoding.BASE64 }
      )

      // Create the auth request
      const request = new AuthSession.AuthRequest({
        clientId:
          '151617256151-vsl995c6r910v5qmrl8pjm4oa1tr4krg.apps.googleusercontent.com',
        scopes: ['openid', 'profile', 'email'],
        redirectUri,
        responseType: AuthSession.ResponseType.Code,
        codeChallenge,
        codeChallengeMethod: AuthSession.CodeChallengeMethod.S256,
      })

      console.log('Opening Google OAuth...')
      const result = await request.promptAsync({
        authorizationEndpoint: 'https://accounts.google.com/o/oauth2/v2/auth',
      })

      if (result.type === 'success') {
        console.log('OAuth successful, exchanging code for token...')

        // Exchange the authorization code for an access token
        const tokenResponse = await fetch(
          'https://oauth2.googleapis.com/token',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
              client_id:
                '151617256151-vsl995c6r910v5qmrl8pjm4oa1tr4krg.apps.googleusercontent.com',
              code: result.params.code,
              grant_type: 'authorization_code',
              redirect_uri: redirectUri,
              code_verifier: redirectUri,
            }).toString(),
          }
        )

        const tokenData = await tokenResponse.json()
        console.log('Token received:', !!tokenData.access_token)

        if (tokenData.access_token) {
          // Create Firebase credential with Google access token
          const credential = GoogleAuthProvider.credential(tokenData.id_token)

          // Sign in to Firebase with the credential
          const userCredential = await signInWithCredential(auth, credential)
          const firebaseUser = userCredential.user

          console.log('Firebase authentication successful:', firebaseUser.email)

          // Create user object
          const user: User = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
            photoURL: firebaseUser.photoURL,
          }

          setUser(user)

          // Store user data in AsyncStorage
          await AsyncStorage.setItem('user', JSON.stringify(user))
          console.log('User data stored successfully')
        } else {
          throw new Error('Failed to get access token from Google')
        }
      } else if (result.type === 'cancel') {
        console.log('User cancelled Google Sign-In')
        setError('Sign-in was cancelled')
      } else {
        console.log('Google Sign-In failed:', result.type)
        setError('Failed to sign in with Google')
      }
    } catch (error: any) {
      console.error('Google Sign-In Error:', error)
      setError(error.message || 'Failed to sign in with Google')
    } finally {
      setLoading(false)
    }
  }

  // Sign out function
  const signOut = async (): Promise<void> => {
    try {
      console.log('AuthContext: Starting sign out')
      setLoading(true)
      setError(null)

      // Sign out from Firebase
      await firebaseSignOut(auth)
      console.log('AuthContext: Firebase sign out successful')

      // Clear user data
      console.log('AuthContext: Clearing user data')
      setUser(null)

      // Remove user data from AsyncStorage
      try {
        await AsyncStorage.removeItem('user')
        console.log('AuthContext: Removed user data from storage')
      } catch (error) {
        console.error('Error removing user data:', error)
      }

      console.log('AuthContext: Sign out completed successfully')
    } catch (error: any) {
      console.error('Sign Out Error:', error)
      setError(error.message || 'Failed to sign out')
    } finally {
      setLoading(false)
    }
  }

  // Clear error function
  const clearError = (): void => {
    setError(null)
  }

  const value: AuthContextType = {
    user,
    loading,
    error,
    signInWithGoogle,
    signOut,
    clearError,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// Custom hook to use auth context
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export default AuthContext
