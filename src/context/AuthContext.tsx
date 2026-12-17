import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import {
  User,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, testConnection } from '../firebase/config';
import {
  UserProfile,
  UserRole,
  EnterpriseCategory,
} from '../types/symbiosisRegistry';

export const BOOTSTRAP_ADMIN_EMAILS = [
  'ilorigabriel9@gmail.com',
  'iloritolulope02@gmail.com',
];

export interface DemoProfileOption {
  key: string;
  label: string;
  orgName: string;
  role: UserRole;
  enterpriseCategory: EnterpriseCategory;
  representativeName: string;
  email: string;
  city: string;
  facilities: string[];
}

export const DEMO_PROFILES: DemoProfileOption[] = [
  {
    key: 'nb_brewing',
    label: 'Nigerian Breweries Plc',
    orgName: 'Nigerian Breweries Plc',
    role: 'supplier',
    enterpriseCategory: 'factory_heavy',
    representativeName: 'Babatunde Adeleke',
    email: 'babatunde.adeleke@nbplc.com',
    city: 'Ikeja, Lagos',
    facilities: ['fac-nb-ikeja'],
  },
  {
    key: 'fmn_milling',
    label: 'Flour Mills of Nigeria Plc',
    orgName: 'Flour Mills of Nigeria Plc',
    role: 'buyer',
    enterpriseCategory: 'food_processing',
    representativeName: 'Amina Yusuf',
    email: 'amina.yusuf@fmnplc.com',
    city: 'Apapa, Lagos',
    facilities: ['fac-fmn-apapa'],
  },
  {
    key: 'greencycle_mrf',
    label: 'GreenCycle Polymers',
    orgName: 'GreenCycle Polymers & Recovery',
    role: 'both',
    enterpriseCategory: 'recycler_mrf',
    representativeName: 'Emeka Nwosu',
    email: 'emeka@greencycle.ng',
    city: 'Oshodi-Isolo, Lagos',
    facilities: ['fac-greencycle-mrf'],
  },
  {
    key: 'ojo_poultry_coop',
    label: 'Ojo Farmers Cooperative',
    orgName: 'Ojo Farmers & Feed Cooperative',
    role: 'both',
    enterpriseCategory: 'poultry_fish_farming',
    representativeName: 'Folashade Balogun',
    email: 'folashade@ojofarmers.org',
    city: 'Ojo, Lagos',
    facilities: ['fac-ojo-poultry-01'],
  },
];

interface RegisterOptions {
  email: string;
  pass: string;
  displayName: string;
  phone?: string;
  personalCity?: string;
  hasBusinessProfile: boolean;
  role: UserRole;
  enterpriseCategory: EnterpriseCategory;
  orgName: string;
  businessCity?: string;
  businessAddress?: string;
}

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  isAuthenticated: boolean;
  isFirebaseUser: boolean;
  isAdmin: boolean;
  isBuyer: boolean;
  isSupplier: boolean;
  canPublish: boolean;
  canTrade: boolean;
  loading: boolean;
  error: string | null;
  isAuthModalOpen: boolean;
  authModalMode: 'signin' | 'register' | 'profile';
  openAuthModal: (mode?: 'signin' | 'register' | 'profile') => void;
  closeAuthModal: () => void;
  setAuthModalMode: (mode: 'signin' | 'register' | 'profile') => void;
  registerWithEmail: (
    emailOrOpts: string | RegisterOptions,
    pass?: string,
    displayName?: string,
    role?: UserRole,
    enterpriseCategory?: EnterpriseCategory,
    orgName?: string
  ) => Promise<boolean>;
  loginWithEmail: (email: string, pass: string) => Promise<boolean>;
  sendPasswordReset: (email: string) => Promise<boolean>;
  signInWithGoogle: () => Promise<boolean>;
  loginWithDemoProfile: (profileKey: string) => void;
  updateUserProfile: (partial: Partial<UserProfile>) => Promise<boolean>;
  addFacilityToUser: (facilityId: string) => Promise<void>;
  signOutUser: () => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const LOCAL_STORAGE_PROFILE_KEY = 'indiosis_user_profile_v2';
const LOCAL_STORAGE_SESSION_KEY = 'indiosis_session_fallback_v2';

function sanitizeUserProfileForFirestore(p: UserProfile): UserProfile {
  return {
    uid: String(p.uid).slice(0, 128),
    email: String(p.email || '').slice(0, 200),
    displayName: String(p.displayName || 'Marketplace Member').slice(0, 120),
    phone: String(p.phone || '').slice(0, 40),
    personalCity: String(p.personalCity || '').slice(0, 100),
    personalBio: String(p.personalBio || '').slice(0, 500),
    hasBusinessProfile: Boolean(p.hasBusinessProfile),
    role: p.role || 'both',
    enterpriseCategory: (p.enterpriseCategory || 'other_enterprise').slice(0, 60) as EnterpriseCategory,
    orgId: String(p.orgId || `org-${p.uid.slice(0, 8)}`).slice(0, 128),
    orgName: String(p.orgName || p.displayName || 'Personal Trader').slice(0, 160),
    businessAddress: String(p.businessAddress || '').slice(0, 300),
    businessCity: String(p.businessCity || '').slice(0, 100),
    businessPhone: String(p.businessPhone || '').slice(0, 40),
    businessDescription: String(p.businessDescription || '').slice(0, 1000),
    isVerifiedBusiness: Boolean(p.isVerifiedBusiness),
    permittedContactChannels: (p.permittedContactChannels || ['platform_message', 'email']).slice(0, 5),
    facilities: (p.facilities || []).slice(0, 20),
    registeredAt: String(p.registeredAt || new Date().toISOString()).slice(0, 50),
    updatedAt: new Date().toISOString().slice(0, 50),
  };
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'register' | 'profile'>('signin');

  useEffect(() => {
    testConnection();
    try {
      const cachedProfile = localStorage.getItem(LOCAL_STORAGE_PROFILE_KEY);
      if (cachedProfile) {
        setProfile(JSON.parse(cachedProfile));
      }
    } catch {
      // Ignore localStorage error
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
          if (userDoc.exists()) {
            const data = userDoc.data() as UserProfile;
            setProfile(data);
            localStorage.setItem(LOCAL_STORAGE_PROFILE_KEY, JSON.stringify(data));
          } else {
            const fallbackName =
              currentUser.displayName || currentUser.email?.split('@')[0] || 'Marketplace Member';
            const initialProfile = sanitizeUserProfileForFirestore({
              uid: currentUser.uid,
              email: currentUser.email || '',
              displayName: fallbackName,
              hasBusinessProfile: false,
              role: 'both',
              enterpriseCategory: 'other_enterprise',
              orgId: `org-${currentUser.uid.slice(0, 8)}`,
              orgName: fallbackName,
              isVerifiedBusiness: false,
              permittedContactChannels: ['platform_message', 'email'],
              facilities: [],
              registeredAt: new Date().toISOString(),
            });
            setProfile(initialProfile);
            localStorage.setItem(LOCAL_STORAGE_PROFILE_KEY, JSON.stringify(initialProfile));
            try {
              await setDoc(doc(db, 'users', currentUser.uid), initialProfile, { merge: true });
            } catch (writeErr) {
              console.warn('Initial Firestore profile creation deferred:', writeErr);
            }
          }
        } catch {
          const cached = localStorage.getItem(LOCAL_STORAGE_PROFILE_KEY);
          if (cached) {
            try {
              setProfile(JSON.parse(cached));
            } catch {
              // Ignore
            }
          }
        }
      } else {
        const localSession = localStorage.getItem(LOCAL_STORAGE_SESSION_KEY);
        if (localSession) {
          try {
            setProfile(JSON.parse(localSession));
          } catch {
            // Ignore
          }
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const openAuthModal = (mode: 'signin' | 'register' | 'profile' = 'signin') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
    setError(null);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
    setError(null);
  };

  const registerWithEmail = async (
    emailOrOpts: string | RegisterOptions,
    passArg?: string,
    displayNameArg?: string,
    roleArg?: UserRole,
    enterpriseCategoryArg?: EnterpriseCategory,
    orgNameArg?: string
  ): Promise<boolean> => {
    const opts: RegisterOptions =
      typeof emailOrOpts === 'string'
        ? {
            email: emailOrOpts,
            pass: passArg || '',
            displayName: displayNameArg || emailOrOpts.split('@')[0],
            hasBusinessProfile: Boolean(orgNameArg),
            role: roleArg || 'both',
            enterpriseCategory: enterpriseCategoryArg || 'other_enterprise',
            orgName: orgNameArg || displayNameArg || emailOrOpts.split('@')[0],
          }
        : emailOrOpts;

    setError(null);
    setLoading(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, opts.email, opts.pass);
      const newProfile = sanitizeUserProfileForFirestore({
        uid: cred.user.uid,
        email: cred.user.email || opts.email,
        displayName: opts.displayName,
        phone: opts.phone || '',
        personalCity: opts.personalCity || '',
        personalBio: '',
        hasBusinessProfile: opts.hasBusinessProfile,
        role: opts.role,
        enterpriseCategory: opts.enterpriseCategory,
        orgId: `org-${cred.user.uid.slice(0, 8)}`,
        orgName: opts.hasBusinessProfile && opts.orgName ? opts.orgName : opts.displayName,
        businessCity: opts.businessCity || opts.personalCity || '',
        businessAddress: opts.businessAddress || '',
        isVerifiedBusiness: false,
        permittedContactChannels: ['platform_message', 'email'],
        facilities: [],
        registeredAt: new Date().toISOString(),
      });

      setProfile(newProfile);
      localStorage.setItem(LOCAL_STORAGE_PROFILE_KEY, JSON.stringify(newProfile));

      try {
        await setDoc(doc(db, 'users', cred.user.uid), newProfile);
      } catch (err) {
        console.warn('Firestore profile document write deferred:', err);
      }

      try {
        await sendEmailVerification(cred.user);
      } catch {
        // Non-blocking
      }

      setLoading(false);
      closeAuthModal();
      return true;
    } catch (err: any) {
      setLoading(false);
      const msg = err.message || 'Registration failed';
      if (err.code === 'auth/email-already-in-use') {
        setError('This email address is already registered. Please sign in instead.');
      } else if (err.code === 'auth/weak-password') {
        setError('Password must be at least 6 characters long.');
      } else {
        setError(msg);
      }
      return false;
    }
  };

  const loginWithEmail = async (email: string, pass: string): Promise<boolean> => {
    setError(null);
    setLoading(true);
    try {
      const cred = await signInWithEmailAndPassword(auth, email, pass);
      setUser(cred.user);

      try {
        const userDoc = await getDoc(doc(db, 'users', cred.user.uid));
        if (userDoc.exists()) {
          const data = userDoc.data() as UserProfile;
          setProfile(data);
          localStorage.setItem(LOCAL_STORAGE_PROFILE_KEY, JSON.stringify(data));
        }
      } catch {
        // Keep local fallback
      }

      setLoading(false);
      closeAuthModal();
      return true;
    } catch (err: any) {
      setLoading(false);
      if (
        err.code === 'auth/user-not-found' ||
        err.code === 'auth/wrong-password' ||
        err.code === 'auth/invalid-credential'
      ) {
        setError('Invalid email or password. Try again or continue with Google.');
      } else {
        setError(err.message || 'Sign in failed.');
      }
      return false;
    }
  };

  const sendPasswordReset = async (email: string): Promise<boolean> => {
    setError(null);
    try {
      await sendPasswordResetEmail(auth, email);
      return true;
    } catch (err: any) {
      setError(err.message || 'Password reset request failed.');
      return false;
    }
  };

  const signInWithGoogle = async (): Promise<boolean> => {
    setError(null);
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const result = await signInWithPopup(auth, provider);
      setUser(result.user);

      try {
        const userDoc = await getDoc(doc(db, 'users', result.user.uid));
        if (userDoc.exists()) {
          const data = userDoc.data() as UserProfile;
          setProfile(data);
          localStorage.setItem(LOCAL_STORAGE_PROFILE_KEY, JSON.stringify(data));
        } else {
          const fallbackName = result.user.displayName || result.user.email?.split('@')[0] || 'Marketplace Member';
          const newProfile = sanitizeUserProfileForFirestore({
            uid: result.user.uid,
            email: result.user.email || '',
            displayName: fallbackName,
            hasBusinessProfile: false,
            role: 'both',
            enterpriseCategory: 'other_enterprise',
            orgId: `org-${result.user.uid.slice(0, 8)}`,
            orgName: fallbackName,
            isVerifiedBusiness: false,
            permittedContactChannels: ['platform_message', 'email'],
            facilities: [],
            registeredAt: new Date().toISOString(),
          });
          setProfile(newProfile);
          localStorage.setItem(LOCAL_STORAGE_PROFILE_KEY, JSON.stringify(newProfile));
          await setDoc(doc(db, 'users', result.user.uid), newProfile, { merge: true });
        }
      } catch (err) {
        console.warn('Could not sync Google profile to Firestore:', err);
      }

      setLoading(false);
      closeAuthModal();
      return true;
    } catch (err: any) {
      setLoading(false);
      if (err.code !== 'auth/popup-closed-by-user') {
        setError(err.message || 'Google sign-in could not be completed.');
      }
      return false;
    }
  };

  const loginWithDemoProfile = (profileKey: string) => {
    const demo = DEMO_PROFILES.find((p) => p.key === profileKey);
    if (!demo) return;

    const demoProfile: UserProfile = {
      uid: `demo-${demo.key}`,
      email: demo.email,
      displayName: demo.representativeName,
      personalCity: demo.city,
      personalBio: `Representative at ${demo.orgName}`,
      hasBusinessProfile: true,
      role: demo.role,
      enterpriseCategory: demo.enterpriseCategory,
      orgId: `org-${demo.key}`,
      orgName: demo.orgName,
      businessCity: demo.city,
      businessAddress: demo.city,
      isVerifiedBusiness: true,
      permittedContactChannels: ['platform_message', 'direct_phone', 'email'],
      facilities: demo.facilities,
      registeredAt: '2025-01-01T00:00:00Z',
    };

    setProfile(demoProfile);
    localStorage.setItem(LOCAL_STORAGE_PROFILE_KEY, JSON.stringify(demoProfile));
    localStorage.setItem(LOCAL_STORAGE_SESSION_KEY, JSON.stringify(demoProfile));
    closeAuthModal();
  };

  const updateUserProfile = async (partial: Partial<UserProfile>): Promise<boolean> => {
    if (!profile) return false;
    const merged = sanitizeUserProfileForFirestore({ ...profile, ...partial });
    setProfile(merged);
    localStorage.setItem(LOCAL_STORAGE_PROFILE_KEY, JSON.stringify(merged));
    if (!user) {
      localStorage.setItem(LOCAL_STORAGE_SESSION_KEY, JSON.stringify(merged));
      return true;
    }

    try {
      await setDoc(doc(db, 'users', user.uid), merged, { merge: true });
      return true;
    } catch (err) {
      console.warn('Could not sync profile to Firestore:', err);
      return false;
    }
  };

  const addFacilityToUser = async (facilityId: string) => {
    if (!profile) return;
    if (profile.facilities.includes(facilityId)) return;
    const facilities = [...profile.facilities, facilityId];
    await updateUserProfile({ facilities });
  };

  const signOutUser = async () => {
    setLoading(true);
    try {
      await signOut(auth);
    } catch {
      // Ignore
    }
    setUser(null);
    setProfile(null);
    localStorage.removeItem(LOCAL_STORAGE_PROFILE_KEY);
    localStorage.removeItem(LOCAL_STORAGE_SESSION_KEY);
    setLoading(false);
  };

  const clearError = () => setError(null);

  const isAuthenticated = Boolean(user || profile);
  const isFirebaseUser = Boolean(user);
  const isAdmin = useMemo(() => {
    const email = user?.email || profile?.email || '';
    return BOOTSTRAP_ADMIN_EMAILS.map((e) => e.toLowerCase()).includes(email.toLowerCase());
  }, [user, profile]);

  const isBuyer = profile?.role === 'buyer' || profile?.role === 'both';
  const isSupplier = profile?.role === 'supplier' || profile?.role === 'both';
  const canPublish = isAuthenticated;
  const canTrade = isAuthenticated;

  const value = useMemo(
    () => ({
      user,
      profile,
      isAuthenticated,
      isFirebaseUser,
      isAdmin,
      isBuyer,
      isSupplier,
      canPublish,
      canTrade,
      loading,
      error,
      isAuthModalOpen,
      authModalMode,
      openAuthModal,
      closeAuthModal,
      setAuthModalMode,
      registerWithEmail,
      loginWithEmail,
      sendPasswordReset,
      signInWithGoogle,
      loginWithDemoProfile,
      updateUserProfile,
      addFacilityToUser,
      signOutUser,
      clearError,
    }),
    [user, profile, isAuthenticated, isFirebaseUser, isAdmin, isBuyer, isSupplier, canPublish, canTrade, loading, error, isAuthModalOpen, authModalMode]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
