import React, { useState, useEffect } from 'react';
import { useAuth, DEMO_PROFILES } from '../../context/AuthContext';
import { useOptionalAtlas } from '../../context/AtlasContext';
import {
  X,
  Building2,
  Lock,
  Mail,
  Factory,
  Tractor,
  Fish,
  Recycle,
  Wrench,
  Package,
  Layers,
  LogOut,
  CheckCircle2,
  AlertCircle,
  User as UserIcon,
} from 'lucide-react';
import { UserRole, EnterpriseCategory } from '../../types/symbiosisRegistry';

export const ENTERPRISE_CATEGORIES: { id: EnterpriseCategory; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'factory_heavy', label: 'Manufacturing & Processing', icon: Factory },
  { id: 'farm_agriculture', label: 'Agriculture & Farming', icon: Tractor },
  { id: 'poultry_fish_farming', label: 'Poultry & Aquaculture', icon: Fish },
  { id: 'recycler_mrf', label: 'Recycling & Recovery (MRF)', icon: Recycle },
  { id: 'scrap_dealer', label: 'Scrap & Metal Dealer', icon: Layers },
  { id: 'artisan_workshop', label: 'Workshop & Fabrication', icon: Wrench },
  { id: 'packaging_materials', label: 'Packaging & Polymers', icon: Package },
  { id: 'wholesaler_distributor', label: 'Wholesale & Distribution', icon: Building2 },
];

export const AccountAuthModal: React.FC = () => {
  const {
    profile,
    isAuthenticated,
    isAuthModalOpen,
    authModalMode,
    closeAuthModal,
    setAuthModalMode,
    loginWithEmail,
    registerWithEmail,
    signInWithGoogle,
    sendPasswordReset,
    loginWithDemoProfile,
    updateUserProfile,
    signOutUser,
    error,
    clearError,
  } = useAuth();
  const atlas = useOptionalAtlas();

  // Sign-in / Register state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [phone, setPhone] = useState('');
  const [personalCity, setPersonalCity] = useState('');
  const [personalBio, setPersonalBio] = useState('');

  // Business profile state
  const [includeBusiness, setIncludeBusiness] = useState(false);
  const [orgName, setOrgName] = useState('');
  const [role, setRole] = useState<UserRole>('both');
  const [enterpriseCategory, setEnterpriseCategory] = useState<EnterpriseCategory>('factory_heavy');
  const [businessCity, setBusinessCity] = useState('');
  const [businessAddress, setBusinessAddress] = useState('');
  const [businessPhone, setBusinessPhone] = useState('');
  const [businessDescription, setBusinessDescription] = useState('');

  const [profileTab, setProfileTab] = useState<'personal' | 'business'>('personal');
  const [submitting, setSubmitting] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [resetSent, setResetSent] = useState(false);
  const [showForgotPass, setShowForgotPass] = useState(false);

  // Sync form fields from current profile when opening profile modal
  useEffect(() => {
    if (profile && isAuthModalOpen) {
      setDisplayName(profile.displayName || '');
      setPhone(profile.phone || '');
      setPersonalCity(profile.personalCity || '');
      setPersonalBio(profile.personalBio || '');
      setIncludeBusiness(Boolean(profile.hasBusinessProfile));
      setOrgName(profile.hasBusinessProfile ? profile.orgName || '' : '');
      setRole(profile.role || 'both');
      setEnterpriseCategory(profile.enterpriseCategory || 'factory_heavy');
      setBusinessCity(profile.businessCity || '');
      setBusinessAddress(profile.businessAddress || '');
      setBusinessPhone(profile.businessPhone || '');
      setBusinessDescription(profile.businessDescription || '');
      setSavedNotice(null);
    }
  }, [profile, isAuthModalOpen]);

  if (!isAuthModalOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setSubmitting(true);
    await loginWithEmail(email, password);
    setSubmitting(false);
  };

  const handleGoogleAuth = async () => {
    setSubmitting(true);
    await signInWithGoogle();
    setSubmitting(false);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !displayName) return;
    if (includeBusiness && !orgName.trim()) return;
    setSubmitting(true);
    await registerWithEmail({
      email,
      pass: password,
      displayName: displayName.trim(),
      phone: phone.trim(),
      personalCity: personalCity.trim(),
      hasBusinessProfile: includeBusiness,
      role,
      enterpriseCategory,
      orgName: includeBusiness ? orgName.trim() : displayName.trim(),
      businessCity: businessCity.trim(),
      businessAddress: businessAddress.trim(),
    });
    setSubmitting(false);
  };

  const handleSavePersonal = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSavedNotice(null);
    await updateUserProfile({
      displayName: displayName.trim() || profile?.displayName || 'Marketplace Member',
      phone: phone.trim(),
      personalCity: personalCity.trim(),
      personalBio: personalBio.trim(),
    });
    setSubmitting(false);
    setSavedNotice('Personal profile saved.');
  };

  const handleSaveBusiness = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgName.trim()) return;
    setSubmitting(true);
    setSavedNotice(null);
    await updateUserProfile({
      hasBusinessProfile: true,
      orgName: orgName.trim(),
      role,
      enterpriseCategory,
      businessCity: businessCity.trim(),
      businessAddress: businessAddress.trim(),
      businessPhone: businessPhone.trim(),
      businessDescription: businessDescription.trim(),
    });
    setSubmitting(false);
    setSavedNotice('Business profile saved.');
  };

  const handleForgotPass = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitting(true);
    const success = await sendPasswordReset(email);
    if (success) setResetSent(true);
    setSubmitting(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="relative w-full max-w-lg bg-white dark:bg-[#121412] border border-[#080808]/[0.1] dark:border-white/[0.12] rounded-3xl shadow-2xl overflow-hidden text-[#080808] dark:text-white max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#080808]/[0.08] dark:border-white/[0.1] flex items-center justify-between">
          <div>
            <h2 id="auth-modal-title" className="font-display text-lg font-semibold text-[#080808] dark:text-white">
              {isAuthenticated
                ? 'Your Account & Profiles'
                : authModalMode === 'register'
                ? 'Create Account'
                : 'Sign In to Indiosis'}
            </h2>
            <p className="text-xs text-[#525953] dark:text-[#9CA39D]">
              {isAuthenticated
                ? 'Manage your personal details and optional business profile'
                : 'Post supply or demand listings and trade in the marketplace'}
            </p>
          </div>
          <button
            onClick={closeAuthModal}
            className="w-8 h-8 rounded-full bg-[#EEF1EC] dark:bg-[#1B1F1B] flex items-center justify-center text-[#525953] dark:text-[#9CA39D] hover:text-[#080808] dark:hover:text-white"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Auth Mode Switcher */}
        {!isAuthenticated && (
          <div className="px-6 pt-4">
            <div className="grid grid-cols-2 p-1 rounded-full bg-[#EEF1EC] dark:bg-[#1B1F1B]">
              <button
                type="button"
                onClick={() => {
                  setAuthModalMode('signin');
                  setShowForgotPass(false);
                  clearError();
                }}
                className={`py-2 rounded-full text-xs font-medium transition-colors ${
                  authModalMode === 'signin'
                    ? 'bg-[#A2CA71] text-[#080808] shadow-xs font-semibold'
                    : 'text-[#525953] dark:text-[#9CA39D] hover:text-[#080808] dark:hover:text-white'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthModalMode('register');
                  setShowForgotPass(false);
                  clearError();
                }}
                className={`py-2 rounded-full text-xs font-medium transition-colors ${
                  authModalMode === 'register'
                    ? 'bg-[#A2CA71] text-[#080808] shadow-xs font-semibold'
                    : 'text-[#525953] dark:text-[#9CA39D] hover:text-[#080808] dark:hover:text-white'
                }`}
              >
                Create Account
              </button>
            </div>
          </div>
        )}

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {error && (
            <div className="p-3.5 bg-rose-500/10 rounded-2xl flex items-start gap-2.5 text-xs text-rose-700 dark:text-rose-400">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <div className="flex-1">{error}</div>
            </div>
          )}

          {savedNotice && (
            <div className="p-3 bg-[#A2CA71]/25 text-[#080808] dark:text-[#A2CA71] rounded-2xl flex items-center gap-2 text-xs font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{savedNotice}</span>
            </div>
          )}

          {/* 1. AUTHENTICATED PROFILE EDITOR */}
          {isAuthenticated && (
            <div className="space-y-5 text-xs">
              <div className="grid grid-cols-2 p-1 rounded-full bg-[#EEF1EC] dark:bg-[#1B1F1B]">
                <button
                  type="button"
                  onClick={() => {
                    setProfileTab('personal');
                    setSavedNotice(null);
                  }}
                  className={`py-2 rounded-full text-xs font-medium flex items-center justify-center gap-1.5 transition-colors ${
                    profileTab === 'personal'
                      ? 'bg-[#A2CA71] text-[#080808] shadow-xs font-semibold'
                      : 'text-[#525953] dark:text-[#9CA39D]'
                  }`}
                >
                  <UserIcon className="w-3.5 h-3.5" />
                  <span>Personal Profile</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileTab('business');
                    setSavedNotice(null);
                  }}
                  className={`py-2 rounded-full text-xs font-medium flex items-center justify-center gap-1.5 transition-colors ${
                    profileTab === 'business'
                      ? 'bg-[#A2CA71] text-[#080808] shadow-xs font-semibold'
                      : 'text-[#525953] dark:text-[#9CA39D]'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Business Profile</span>
                </button>
              </div>

              {profileTab === 'personal' ? (
                <form onSubmit={handleSavePersonal} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-xs text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        disabled
                        value={profile?.email || ''}
                        className="w-full px-3.5 py-2.5 bg-[#EEF1EC]/60 dark:bg-[#1B1F1B]/60 rounded-2xl text-xs text-[#525953] dark:text-[#9CA39D] cursor-not-allowed"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+234 800 000 0000"
                        className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-xs text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                      City / Area
                    </label>
                    <input
                      type="text"
                      value={personalCity}
                      onChange={(e) => setPersonalCity(e.target.value)}
                      placeholder="e.g. Ikeja, Lagos"
                      className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-xs text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                      About / Role
                    </label>
                    <textarea
                      rows={2}
                      value={personalBio}
                      onChange={(e) => setPersonalBio(e.target.value)}
                      placeholder="Independent trader, plant manager, or buyer..."
                      className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-xs text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-2.5 bg-[#387F39] text-white dark:bg-[#A2CA71] dark:text-[#080808] rounded-full text-xs font-semibold hover:opacity-90 disabled:opacity-50"
                  >
                    {submitting ? 'Saving...' : 'Save Personal Profile'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleSaveBusiness} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                      Business / Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      placeholder="e.g. Lagos Bio-Recovery Ltd"
                      className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-xs text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                        Trading Role
                      </label>
                      <select
                        value={role}
                        onChange={(e) => setRole(e.target.value as UserRole)}
                        className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-xs text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                      >
                        <option value="both">Buyer & Supplier</option>
                        <option value="supplier">Supplier (Sells materials)</option>
                        <option value="buyer">Buyer (Sources materials)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                        Sector
                      </label>
                      <select
                        value={enterpriseCategory}
                        onChange={(e) => setEnterpriseCategory(e.target.value as EnterpriseCategory)}
                        className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-xs text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                      >
                        {ENTERPRISE_CATEGORIES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                        Business City
                      </label>
                      <input
                        type="text"
                        value={businessCity}
                        onChange={(e) => setBusinessCity(e.target.value)}
                        placeholder="e.g. Agbara, Ogun"
                        className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-xs text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                        Business Phone
                      </label>
                      <input
                        type="tel"
                        value={businessPhone}
                        onChange={(e) => setBusinessPhone(e.target.value)}
                        placeholder="+234 800 000 0000"
                        className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-xs text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                      Facility / Street Address
                    </label>
                    <input
                      type="text"
                      value={businessAddress}
                      onChange={(e) => setBusinessAddress(e.target.value)}
                      placeholder="Industrial Estate / Street address"
                      className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-xs text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                      What your business supplies or buys
                    </label>
                    <textarea
                      rows={2}
                      value={businessDescription}
                      onChange={(e) => setBusinessDescription(e.target.value)}
                      placeholder="Briefly describe your materials, byproducts, or feedstock needs..."
                      className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-xs text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-2.5 bg-[#387F39] text-white dark:bg-[#A2CA71] dark:text-[#080808] rounded-full text-xs font-semibold hover:opacity-90 disabled:opacity-50"
                  >
                    {submitting ? 'Saving...' : profile?.hasBusinessProfile ? 'Update Business Profile' : 'Create Business Profile'}
                  </button>
                </form>
              )}

              <div className="pt-3 border-t border-[#080808]/[0.08] dark:border-white/[0.1] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    closeAuthModal();
                    if (atlas) atlas.setActiveView('marketplace');
                  }}
                  className="text-xs font-semibold text-[#387F39] dark:text-[#A2CA71] hover:underline"
                >
                  Go to Marketplace →
                </button>
                <button
                  type="button"
                  onClick={signOutUser}
                  className="px-4 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-700 dark:text-rose-400 rounded-full text-xs font-medium flex items-center gap-1.5 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}

          {/* 2. SIGN IN VIEW */}
          {!isAuthenticated && authModalMode === 'signin' && (
            <div className="space-y-4">
              {showForgotPass ? (
                <form onSubmit={handleForgotPass} className="space-y-3.5">
                  <p className="text-xs text-[#525953] dark:text-[#9CA39D] leading-relaxed">
                    Enter your registered email address to receive a password recovery link.
                  </p>
                  <div>
                    <label className="block text-xs font-medium text-[#525953] dark:text-[#9CA39D] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-xs text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                    />
                  </div>
                  {resetSent && (
                    <div className="p-3 bg-[#A2CA71]/25 text-[#080808] dark:text-[#A2CA71] text-xs rounded-2xl">
                      Recovery email sent. Please check your inbox.
                    </div>
                  )}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setShowForgotPass(false)}
                      className="text-xs text-[#525953] dark:text-[#9CA39D] hover:underline"
                    >
                      Back to Sign In
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-5 py-2.5 bg-[#387F39] text-white dark:bg-[#F4CE14] dark:text-[#080808] rounded-full text-xs font-semibold transition-opacity hover:opacity-90 disabled:opacity-50"
                    >
                      {submitting ? 'Sending...' : 'Send Reset Link'}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-4">
                  {/* Google Sign In */}
                  <button
                    type="button"
                    onClick={handleGoogleAuth}
                    disabled={submitting}
                    className="w-full py-2.5 px-4 bg-white dark:bg-[#1B1F1B] border border-[#080808]/[0.14] dark:border-white/[0.14] rounded-full text-xs font-semibold text-[#080808] dark:text-white hover:bg-[#EEF1EC] dark:hover:bg-[#252B25] transition-colors flex items-center justify-center gap-2.5"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                      />
                    </svg>
                    <span>Continue with Google</span>
                  </button>

                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-px bg-[#080808]/[0.1] dark:bg-white/[0.1]" />
                    <span className="text-[11px] text-[#525953] dark:text-[#9CA39D]">or sign in with email</span>
                    <div className="flex-1 h-px bg-[#080808]/[0.1] dark:bg-white/[0.1]" />
                  </div>

                  <form onSubmit={handleLogin} className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                        Email
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#868D87]" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full pl-10 pr-4 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-xs text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="block text-xs font-medium text-[#525953] dark:text-[#9CA39D]">
                          Password
                        </label>
                        <button
                          type="button"
                          onClick={() => setShowForgotPass(true)}
                          className="text-xs text-[#387F39] dark:text-[#A2CA71] hover:underline"
                        >
                          Forgot password?
                        </button>
                      </div>
                      <div className="relative">
                        <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#868D87]" />
                        <input
                          type="password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full pl-10 pr-4 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-xs text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-2.5 bg-[#387F39] text-white dark:bg-[#F4CE14] dark:text-[#080808] rounded-full text-xs font-semibold transition-opacity hover:opacity-90 disabled:opacity-50"
                    >
                      {submitting ? 'Signing in...' : 'Sign In'}
                    </button>
                  </form>

                  {/* Demo Quick Profiles */}
                  <div className="pt-1 space-y-2">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-px bg-[#080808]/[0.1] dark:bg-white/[0.1]" />
                      <span className="text-[11px] text-[#525953] dark:text-[#9CA39D]">
                        Quick Test Accounts
                      </span>
                      <div className="flex-1 h-px bg-[#080808]/[0.1] dark:bg-white/[0.1]" />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {DEMO_PROFILES.map((dp) => (
                        <button
                          key={dp.key}
                          type="button"
                          onClick={() => loginWithDemoProfile(dp.key)}
                          className="p-2.5 text-left bg-[#EEF1EC] dark:bg-[#1B1F1B] hover:ring-2 hover:ring-[#A2CA71] rounded-2xl transition-all"
                        >
                          <div className="font-semibold text-xs text-[#080808] dark:text-white truncate">
                            {dp.label}
                          </div>
                          <div className="text-[11px] text-[#525953] dark:text-[#9CA39D] capitalize">
                            {dp.role} · {dp.city}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 3. CREATE ACCOUNT (PERSONAL + OPTIONAL BUSINESS PROFILE) */}
          {!isAuthenticated && authModalMode === 'register' && (
            <div className="space-y-4">
              <button
                type="button"
                onClick={handleGoogleAuth}
                disabled={submitting}
                className="w-full py-2.5 px-4 bg-white dark:bg-[#1B1F1B] border border-[#080808]/[0.14] dark:border-white/[0.14] rounded-full text-xs font-semibold text-[#080808] dark:text-white hover:bg-[#EEF1EC] dark:hover:bg-[#252B25] transition-colors flex items-center justify-center gap-2.5"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
                <span>Sign up with Google</span>
              </button>

              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-[#080808]/[0.1] dark:bg-white/[0.1]" />
                <span className="text-[11px] text-[#525953] dark:text-[#9CA39D]">or create with email</span>
                <div className="flex-1 h-px bg-[#080808]/[0.1] dark:bg-white/[0.1]" />
              </div>

              <form onSubmit={handleRegister} className="space-y-3.5 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="Adeola Balogun"
                      className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-xs text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                      City / Area
                    </label>
                    <input
                      type="text"
                      value={personalCity}
                      onChange={(e) => setPersonalCity(e.target.value)}
                      placeholder="Ikeja, Lagos"
                      className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-xs text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-xs text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                      Password (min 6 chars) *
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-xs text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                    />
                  </div>
                </div>

                {/* Toggle to add Business Profile right away */}
                <label className="flex items-center justify-between p-3 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl cursor-pointer">
                  <div>
                    <span className="font-semibold text-xs text-[#080808] dark:text-white block">
                      Add a Business Profile
                    </span>
                    <span className="text-[11px] text-[#525953] dark:text-[#9CA39D]">
                      Optional — you can also add or edit this later
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={includeBusiness}
                    onChange={(e) => setIncludeBusiness(e.target.checked)}
                    className="w-4 h-4 accent-[#387F39]"
                  />
                </label>

                {includeBusiness && (
                  <div className="p-3.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl space-y-3">
                    <div>
                      <label className="block text-xs font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                        Business / Company Name *
                      </label>
                      <input
                        type="text"
                        required={includeBusiness}
                        value={orgName}
                        onChange={(e) => setOrgName(e.target.value)}
                        placeholder="Lagos Bio-Recovery Ltd"
                        className="w-full px-3.5 py-2 bg-white dark:bg-[#121412] rounded-xl text-xs text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[11px] font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                          Sector
                        </label>
                        <select
                          value={enterpriseCategory}
                          onChange={(e) => setEnterpriseCategory(e.target.value as EnterpriseCategory)}
                          className="w-full px-3 py-2 bg-white dark:bg-[#121412] rounded-xl text-xs text-[#080808] dark:text-white focus:outline-none"
                        >
                          {ENTERPRISE_CATEGORIES.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                          Role
                        </label>
                        <select
                          value={role}
                          onChange={(e) => setRole(e.target.value as UserRole)}
                          className="w-full px-3 py-2 bg-white dark:bg-[#121412] rounded-xl text-xs text-[#080808] dark:text-white focus:outline-none"
                        >
                          <option value="both">Buyer & Supplier</option>
                          <option value="supplier">Supplier</option>
                          <option value="buyer">Buyer</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 bg-[#387F39] text-white dark:bg-[#F4CE14] dark:text-[#080808] rounded-full text-xs font-semibold transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  {submitting ? 'Creating Account...' : 'Create Account'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
