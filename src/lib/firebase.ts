import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { getFirestore, doc, setDoc, getDoc, collection, addDoc, getDocs, query, where, orderBy, serverTimestamp, updateDoc } from 'firebase/firestore';
import firebaseConfigJson from '../../firebase-applet-config.json';

const firebaseConfig = {
  apiKey: firebaseConfigJson.apiKey,
  authDomain: firebaseConfigJson.authDomain,
  projectId: firebaseConfigJson.projectId,
  storageBucket: firebaseConfigJson.storageBucket,
  messagingSenderId: firebaseConfigJson.messagingSenderId,
  appId: firebaseConfigJson.appId,
  firestoreDatabaseId: firebaseConfigJson.firestoreDatabaseId || '(default)',
};

// Initialize Firebase app safely
export const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Auth
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

// Initialize Firestore
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId !== '(default)' ? firebaseConfig.firestoreDatabaseId : undefined);

// Helper functions for Firestore storage
export const firestoreService = {
  async saveUserProfile(userId: string, data: any) {
    try {
      const userRef = doc(db, 'users', userId);
      await setDoc(userRef, {
        ...data,
        updatedAt: serverTimestamp(),
      }, { merge: true });
    } catch (err) {
      console.warn('Firestore saveUserProfile warning:', err);
    }
  },

  async getUserProfile(userId: string) {
    try {
      const userRef = doc(db, 'users', userId);
      const snap = await getDoc(userRef);
      return snap.exists() ? snap.data() : null;
    } catch (err) {
      console.warn('Firestore getUserProfile warning:', err);
      return null;
    }
  },

  async saveAssessment(userId: string, assessmentData: any) {
    try {
      const assessmentsCol = collection(db, 'users', userId, 'assessments');
      const docRef = await addDoc(assessmentsCol, {
        ...assessmentData,
        submittedAt: serverTimestamp(),
      });
      return docRef.id;
    } catch (err) {
      console.warn('Firestore saveAssessment warning:', err);
      return null;
    }
  },

  async getAssessments(userId: string) {
    try {
      const assessmentsCol = collection(db, 'users', userId, 'assessments');
      const q = query(assessmentsCol, orderBy('submittedAt', 'desc'));
      const snap = await getDocs(q);
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    } catch (err) {
      console.warn('Firestore getAssessments warning:', err);
      return [];
    }
  },

  async saveRoadmap(userId: string, roadmapData: any) {
    try {
      const roadmapRef = doc(db, 'users', userId, 'roadmaps', roadmapData.careerId || 'current');
      await setDoc(roadmapRef, {
        ...roadmapData,
        updatedAt: serverTimestamp(),
      }, { merge: true });
    } catch (err) {
      console.warn('Firestore saveRoadmap warning:', err);
    }
  },

  async saveGeneratedMedia(userId: string, mediaData: { type: 'music' | 'image'; title: string; prompt: string; mediaUrl: string; metadata?: any }) {
    try {
      const mediaCol = collection(db, 'users', userId, 'generatedMedia');
      const docRef = await addDoc(mediaCol, {
        ...mediaData,
        createdAt: serverTimestamp(),
      });
      return docRef.id;
    } catch (err) {
      console.warn('Firestore saveGeneratedMedia warning:', err);
      return null;
    }
  },

  async getGeneratedMedia(userId: string, type?: 'music' | 'image') {
    try {
      const mediaCol = collection(db, 'users', userId, 'generatedMedia');
      let q = query(mediaCol, orderBy('createdAt', 'desc'));
      if (type) {
        q = query(mediaCol, where('type', '==', type), orderBy('createdAt', 'desc'));
      }
      const snap = await getDocs(q);
      return snap.docs.map(d => ({ id: d.id, ...d.data() }));
    } catch (err) {
      console.warn('Firestore getGeneratedMedia warning:', err);
      return [];
    }
  }
};
