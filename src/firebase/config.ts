import { initializeApp, getApps } from 'firebase/app';
import { getAuth, signOut } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

// Primary App for authenticated administrative operations
const app = getApps().find((a) => a.name === '[DEFAULT]') || initializeApp(firebaseConfig);

// Isolated Public App for public visitor reads (guaranteed never to invoke STS or credentials provider)
const publicApp =
  getApps().find((a) => a.name === 'public-reader') ||
  initializeApp(firebaseConfig, 'public-reader');

// Primary database connected to Auth for administrator actions
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

// Public database with EmptyAuthCredentialsProvider: cannot trigger STS failures on public reads
export const publicDb = getFirestore(publicApp, firebaseConfig.firestoreDatabaseId);

export const auth = getAuth(app);

// Safe cleanup for invalid cached tokens from disabled Secure Token Service API
if (typeof window !== 'undefined') {
  auth.onAuthStateChanged(async (currentUser) => {
    if (currentUser) {
      try {
        await currentUser.getIdToken();
      } catch (err: any) {
        const msg = String(err?.message || '');
        if (
          msg.includes('token-service-api-has-not-been-used-in-project') ||
          msg.includes('securetoken.googleapis.com') ||
          err?.code === 'auth/internal-error'
        ) {
          console.warn('Proactively clearing un-refreshable auth session due to disabled STS API');
          try {
            await signOut(auth);
          } catch (_) {
            // Ignore sign-out errors
          }
          try {
            Object.keys(localStorage).forEach((key) => {
              if (key.startsWith('firebase:authUser:')) {
                localStorage.removeItem(key);
              }
            });
          } catch (_) {
            // Ignore localStorage errors
          }
        }
      }
    }
  });
}

// Safe connection test utility
export async function testConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
    return false;
  }
}


