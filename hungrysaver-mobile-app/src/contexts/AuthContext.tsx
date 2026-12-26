import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { 
  User, 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  sendPasswordResetEmail,
  AuthError
} from 'firebase/auth';
import { doc, setDoc, getDoc, onSnapshot, Timestamp } from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import { UserData, UserRole, UserStatus } from '../types';

interface RegisterParams {
  email: string;
  password: string;
  firstName: string;
  userType: UserRole;
  location?: string;
  contactNumber?: string;
  education?: string;
}

interface AuthContextType {
  currentUser: User | null;
  userData: UserData | null;
  loading: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (params: RegisterParams) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ADMIN_EMAIL = 'hungrysaver198@gmail.com';

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  // Login handler
  const login = async (email: string, password: string) => {
    try {
      const cred = await signInWithEmailAndPassword(auth, email.trim().toLowerCase(), password);
      const isUserAdmin = cred.user.email?.toLowerCase() === ADMIN_EMAIL;
      setIsAdmin(isUserAdmin);

      // Fetch or initialize user document
      const userRef = doc(db, 'users', cred.user.uid);
      const userSnap = await getDoc(userRef);
      if (!userSnap.exists() && isUserAdmin) {
        const adminData: UserData = {
          uid: cred.user.uid,
          email: cred.user.email || '',
          firstName: 'Admin',
          userType: 'admin',
          status: 'approved',
          createdAt: Timestamp.now()
        };
        await setDoc(userRef, adminData);
        setUserData(adminData);
      }
    } catch (error: any) {
      throw new Error(getFriendlyErrorMessage(error));
    }
  };

  // Register handler
  const register = async (params: RegisterParams) => {
    const { email, password, firstName, userType, location, contactNumber, education } = params;

    if (!firstName?.trim()) throw new Error('Please enter your full name.');
    if (!email?.trim()) throw new Error('Please enter a valid email address.');
    if (!password || password.length < 6) throw new Error('Password must be at least 6 characters.');
    if (!userType) throw new Error('Please select a user role.');

    if (userType === 'volunteer') {
      if (!location?.trim()) throw new Error('Please select your operating city.');
      if (!contactNumber?.trim()) throw new Error('Please provide your contact phone number.');
      if (!education?.trim()) throw new Error('Please provide your educational background / qualification.');
    }

    try {
      const emailLower = email.trim().toLowerCase();
      const userCred = await createUserWithEmailAndPassword(auth, emailLower, password);

      const initialStatus: UserStatus = userType === 'volunteer' ? 'pending' : 'approved';
      const isUserAdmin = emailLower === ADMIN_EMAIL;

      const newUserDoc: UserData = {
        uid: userCred.user.uid,
        email: emailLower,
        firstName: firstName.trim(),
        userType: isUserAdmin ? 'admin' : userType,
        status: isUserAdmin ? 'approved' : initialStatus,
        createdAt: Timestamp.now(),
        ...(location?.trim() && { location: location.trim().toLowerCase() }),
        ...(contactNumber?.trim() && { contactNumber: contactNumber.trim() }),
        ...(education?.trim() && { education: education.trim() }),
      };

      await setDoc(doc(db, 'users', userCred.user.uid), newUserDoc);
      setUserData(newUserDoc);
      if (isUserAdmin) setIsAdmin(true);
    } catch (error: any) {
      throw new Error(getFriendlyErrorMessage(error));
    }
  };

  // Logout handler
  const logout = async () => {
    try {
      await signOut(auth);
      setUserData(null);
      setIsAdmin(false);
    } catch (error) {
      console.error('Logout error:', error);
      throw new Error('Failed to logout. Please try again.');
    }
  };

  // Reset password
  const resetPassword = async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email.trim().toLowerCase());
    } catch (error: any) {
      throw new Error(getFriendlyErrorMessage(error));
    }
  };

  // Listen to Auth State and real-time Firestore profile
  useEffect(() => {
    let unsubUserDoc: (() => void) | null = null;

    const unsubAuth = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      if (user) {
        const isUserAdmin = user.email?.toLowerCase() === ADMIN_EMAIL;
        setIsAdmin(isUserAdmin);

        // Real-time listener on user doc for immediate role/status changes
        unsubUserDoc = onSnapshot(doc(db, 'users', user.uid), (docSnap) => {
          if (docSnap.exists()) {
            const data = docSnap.data() as UserData;
            if (isUserAdmin) {
              data.userType = 'admin';
              data.status = 'approved';
            }
            setUserData(data);
          } else if (isUserAdmin) {
            const adminDoc: UserData = {
              uid: user.uid,
              email: user.email || '',
              firstName: 'Admin',
              userType: 'admin',
              status: 'approved',
              createdAt: Timestamp.now()
            };
            setDoc(doc(db, 'users', user.uid), adminDoc);
            setUserData(adminDoc);
          }
          setLoading(false);
        }, (err) => {
          console.error('Error fetching user document:', err);
          setLoading(false);
        });
      } else {
        setUserData(null);
        setIsAdmin(false);
        setLoading(false);
      }
    });

    return () => {
      unsubAuth();
      if (unsubUserDoc) unsubUserDoc();
    };
  }, []);

  const value = {
    currentUser,
    userData,
    loading,
    isAdmin,
    login,
    register,
    logout,
    resetPassword
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

function getFriendlyErrorMessage(error: any): string {
  if (!error) return 'An unexpected error occurred.';
  const code = error.code;
  switch (code) {
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Please log in.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/user-not-found':
      return 'No account found with this email address.';
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Incorrect email or password. Please try again.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters long.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your internet connection.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    default:
      return error.message || 'An error occurred during authentication.';
  }
}
