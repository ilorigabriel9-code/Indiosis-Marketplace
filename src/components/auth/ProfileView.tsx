import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useAtlas } from '../../context/AtlasContext';
import { ENTERPRISE_CATEGORIES } from './AccountAuthModal';
import { HeroVectorScene } from '../common/HeroVectorScene';
import { EnterpriseCategory, UserRole } from '../../types/symbiosisRegistry';
import {
  User as UserIcon,
  Building2,
  CheckCircle2,
  LogOut,
  ArrowRight,
} from 'lucide-react';

export const ProfileView: React.FC = () => {
  const {
    profile,
    isAuthenticated,
    openAuthModal,
    updateUserProfile,
    signOutUser,
  } = useAuth();
  const { setActiveView } = useAtlas();

  const [displayName, setDisplayName] = useState('');
  const [phone, setPhone] = useState('');
  const [personalCity, setPersonalCity] = useState('');
  const [personalBio, setPersonalBio] = useState('');

  const [orgName, setOrgName] = useState('');
  const [role, setRole] = useState<UserRole>('both');
  const [enterpriseCategory, setEnterpriseCategory] = useState<EnterpriseCategory>('factory_heavy');
  const [businessCity, setBusinessCity] = useState('');
  const [businessAddress, setBusinessAddress] = useState('');
  const [businessPhone, setBusinessPhone] = useState('');
  const [businessDescription, setBusinessDescription] = useState('');

  const [savingPersonal, setSavingPersonal] = useState(false);
  const [savingBusiness, setSavingBusiness] = useState(false);
  const [personalSavedMsg, setPersonalSavedMsg] = useState(false);
  const [businessSavedMsg, setBusinessSavedMsg] = useState(false);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName || '');
      setPhone(profile.phone || '');
      setPersonalCity(profile.personalCity || '');
      setPersonalBio(profile.personalBio || '');

      setOrgName(profile.hasBusinessProfile ? profile.orgName || '' : '');
      setRole(profile.role || 'both');
      setEnterpriseCategory(profile.enterpriseCategory || 'factory_heavy');
      setBusinessCity(profile.businessCity || '');
      setBusinessAddress(profile.businessAddress || '');
      setBusinessPhone(profile.businessPhone || '');
      setBusinessDescription(profile.businessDescription || '');
    }
  }, [profile]);

  if (!isAuthenticated || !profile) {
    return (
      <div className="space-y-5">
        <HeroVectorScene
          variant="profile"
          title="Personal & Business Profiles"
          description="Create your personal profile and optional business profile to post supply or demand listings and trade in the marketplace."
        />
        <div className="bg-white dark:bg-[#121412] rounded-3xl border border-[#080808]/[0.08] dark:border-white/[0.1] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#525953] dark:text-[#9CA39D]">
            Sign in or create an account to manage your personal and facility profiles.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => openAuthModal('signin')}
              className="px-6 py-2.5 rounded-full bg-[#387F39] text-white dark:bg-[#F4CE14] dark:text-[#080808] text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              Sign In
            </button>
            <button
              onClick={() => openAuthModal('register')}
              className="px-6 py-2.5 rounded-full border border-[#080808]/[0.14] dark:border-white/[0.14] text-xs font-semibold text-[#080808] dark:text-white hover:bg-[#EEF1EC] dark:hover:bg-[#1B1F1B] whitespace-nowrap shrink-0"
            >
              Create Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleSavePersonal = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPersonal(true);
    setPersonalSavedMsg(false);
    await updateUserProfile({
      displayName: displayName.trim() || profile.displayName,
      phone: phone.trim(),
      personalCity: personalCity.trim(),
      personalBio: personalBio.trim(),
    });
    setSavingPersonal(false);
    setPersonalSavedMsg(true);
    setTimeout(() => setPersonalSavedMsg(false), 3000);
  };

  const handleSaveBusiness = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgName.trim()) return;
    setSavingBusiness(true);
    setBusinessSavedMsg(false);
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
    setSavingBusiness(false);
    setBusinessSavedMsg(true);
    setTimeout(() => setBusinessSavedMsg(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Full-Hero Animated Canvas */}
      <HeroVectorScene
        variant="profile"
        title="Personal & Business Profiles"
        description={`Signed in as ${profile.email}. You can publish listings and trade using either profile.`}
        onAction={(action, target) => {
          if (action === 'focus_profile') {
            const el = document.getElementById(
              target === 'personal' ? 'personal-profile-card' : 'business-profile-card'
            );
            el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }}
      />

      <div className="flex flex-wrap items-center justify-end gap-2.5">
        <button
          onClick={() => setActiveView('marketplace')}
          className="px-4 py-2 rounded-full bg-[#F4CE14] text-[#080808] text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 hover:brightness-95"
        >
          <span>Enter Marketplace</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={signOutUser}
          className="px-4 py-2 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 text-xs font-medium flex items-center gap-1.5 hover:bg-rose-500/20 whitespace-nowrap shrink-0"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Two-Column Personal & Business Profiles */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Personal Profile Card */}
        <form
          id="personal-profile-card"
          onSubmit={handleSavePersonal}
          className="bg-white dark:bg-[#121412] rounded-3xl border border-[#080808]/[0.08] dark:border-white/[0.1] p-6 sm:p-7 space-y-4 text-xs"
        >
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#080808]/[0.08] dark:border-white/[0.1]">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#EEF1EC] dark:bg-[#1B1F1B] flex items-center justify-center text-[#387F39] dark:text-[#A2CA71]">
                <UserIcon className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-display text-lg font-semibold text-[#080808] dark:text-white">
                  Personal Profile
                </h2>
                <p className="text-[11px] text-[#525953] dark:text-[#9CA39D]">
                  Your individual identity on the marketplace
                </p>
              </div>
            </div>
            {personalSavedMsg && (
              <span className="inline-flex items-center gap-1 text-[#387F39] dark:text-[#A2CA71] font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Saved
              </span>
            )}
          </div>

          <div>
            <label className="block font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+234 800 000 0000"
                className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
              />
            </div>
            <div>
              <label className="block font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                City / Area
              </label>
              <input
                type="text"
                value={personalCity}
                onChange={(e) => setPersonalCity(e.target.value)}
                placeholder="Ikeja, Lagos"
                className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
              />
            </div>
          </div>

          <div>
            <label className="block font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
              About / Role
            </label>
            <textarea
              rows={3}
              value={personalBio}
              onChange={(e) => setPersonalBio(e.target.value)}
              placeholder="Tell trading partners about your role or what materials you deal in..."
              className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
            />
          </div>

          <button
            type="submit"
            disabled={savingPersonal}
            className="px-5 py-2.5 rounded-full bg-[#387F39] text-white dark:bg-[#A2CA71] dark:text-[#080808] font-semibold hover:opacity-90 disabled:opacity-50"
          >
            {savingPersonal ? 'Saving...' : 'Save Personal Profile'}
          </button>
        </form>

        {/* Business Profile Card */}
        <form
          id="business-profile-card"
          onSubmit={handleSaveBusiness}
          className="bg-white dark:bg-[#121412] rounded-3xl border border-[#080808]/[0.08] dark:border-white/[0.1] p-6 sm:p-7 space-y-4 text-xs"
        >
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#080808]/[0.08] dark:border-white/[0.1]">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#A2CA71]/35 flex items-center justify-center text-[#387F39] dark:text-[#A2CA71]">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-display text-lg font-semibold text-[#080808] dark:text-white">
                  Business Profile
                </h2>
                <p className="text-[11px] text-[#525953] dark:text-[#9CA39D]">
                  {profile.hasBusinessProfile ? 'Active company profile' : 'Create a company or facility profile'}
                </p>
              </div>
            </div>
            {businessSavedMsg && (
              <span className="inline-flex items-center gap-1 text-[#387F39] dark:text-[#A2CA71] font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Saved
              </span>
            )}
          </div>

          <div>
            <label className="block font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
              Business / Company Name *
            </label>
            <input
              type="text"
              required
              value={orgName}
              onChange={(e) => setOrgName(e.target.value)}
              placeholder="e.g. Lagos Bio-Recovery Ltd"
              className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                Marketplace Role
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
              >
                <option value="both">Buyer & Supplier</option>
                <option value="supplier">Supplier</option>
                <option value="buyer">Buyer</option>
              </select>
            </div>
            <div>
              <label className="block font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                Industry / Sector
              </label>
              <select
                value={enterpriseCategory}
                onChange={(e) => setEnterpriseCategory(e.target.value as EnterpriseCategory)}
                className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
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
              <label className="block font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                Business City
              </label>
              <input
                type="text"
                value={businessCity}
                onChange={(e) => setBusinessCity(e.target.value)}
                placeholder="Agbara, Ogun"
                className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
              />
            </div>
            <div>
              <label className="block font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                Business Phone
              </label>
              <input
                type="tel"
                value={businessPhone}
                onChange={(e) => setBusinessPhone(e.target.value)}
                placeholder="+234 800 000 0000"
                className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
              />
            </div>
          </div>

          <div>
            <label className="block font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
              Business Address
            </label>
            <input
              type="text"
              value={businessAddress}
              onChange={(e) => setBusinessAddress(e.target.value)}
              placeholder="Facility street address or industrial estate"
              className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
            />
          </div>

          <div>
            <label className="block font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
              Business Summary
            </label>
            <textarea
              rows={2}
              value={businessDescription}
              onChange={(e) => setBusinessDescription(e.target.value)}
              placeholder="Materials you supply or source regularly..."
              className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
            />
          </div>

          <button
            type="submit"
            disabled={savingBusiness}
            className="px-5 py-2.5 rounded-full bg-[#387F39] text-white dark:bg-[#A2CA71] dark:text-[#080808] font-semibold hover:opacity-90 disabled:opacity-50"
          >
            {savingBusiness ? 'Saving...' : profile.hasBusinessProfile ? 'Save Business Profile' : 'Create Business Profile'}
          </button>
        </form>
      </div>
    </div>
  );
};
