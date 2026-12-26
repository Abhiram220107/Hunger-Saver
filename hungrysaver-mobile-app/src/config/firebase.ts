import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeAuth, getAuth, Auth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyAN5MwiXCAjfusWJ0s626NUD48NJB_gYDM",
  authDomain: "hungrysaver-41b9e.firebaseapp.com",
  projectId: "hungrysaver-41b9e",
  storageBucket: "hungrysaver-41b9e.firebasestorage.app",
  messagingSenderId: "107363713066",
  appId: "1:107363713066:web:7d9a4ce0ebce7231bd8353"
};

// Initialize Firebase App
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Auth with AsyncStorage Persistence for React Native
let auth: Auth;
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const authModule = require('firebase/auth');
  const getPersistence = authModule.getReactNativePersistence;
  auth = initializeAuth(app, {
    persistence: getPersistence ? getPersistence(AsyncStorage) : undefined
  });
} catch {
  auth = getAuth(app);
}

export const db = getFirestore(app);
export const storage = getStorage(app);
export { auth, app };
export default app;
