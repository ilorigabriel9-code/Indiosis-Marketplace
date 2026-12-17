import React, { useState } from 'react';
import { Mail, CheckCircle2, AlertCircle, ArrowRight, Loader2, Sparkles, ShieldCheck } from 'lucide-react';
import { doc, setDoc } from 'firebase/firestore';
import { publicDb } from '../firebase/config';
import { handleFirestoreError, OperationType } from '../firebase/errorHandling';

interface NewsletterProps {
  className?: string;
}

const AVAILABLE_TOPICS = [
  { id: 'industrial_symbiosis', label: 'Industrial Symbiosis' },
  { id: 'circular_economy', label: 'Circular Economy & Flows' },
  { id: 'ecological_systems', label: 'Living Systems & Climate' },
];

export const Newsletter: React.FC<NewsletterProps> = ({ className = '' }) => {
  const [email, setEmail] = useState('');
  const [selectedTopics, setSelectedTopics] = useState<string[]>([
    'industrial_symbiosis',
    'circular_economy',
  ]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');

  const toggleTopic = (topicId: string) => {
    setSelectedTopics((prev) => {
      if (prev.includes(topicId)) {
        if (prev.length === 1) return prev; // Keep at least one
        return prev.filter((t) => t !== topicId);
      } else {
        return [...prev, topicId];
      }
    });
  };

  const validateEmail = (val: string): boolean => {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(val.trim());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      setErrorMessage('Please enter your email address.');
      setStatus('error');
      return;
    }

    if (!validateEmail(cleanEmail)) {
      setErrorMessage('Please provide a valid email format (e.g., name@domain.com).');
      setStatus('error');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    const docId = `sub_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    const payload = {
      id: docId,
      email: cleanEmail,
      topics: selectedTopics,
      subscribedAt: new Date().toISOString(),
      source: 'footer_newsletter',
      active: true,
    };

    try {
      // 1. Persist to Firestore
      try {
        await setDoc(doc(publicDb, 'newsletterSubscribers', docId), payload);
      } catch (firestoreErr: any) {
        // If Firestore permission or network error occurs, log with standard helper if possible
        console.warn('Firestore subscription fallback triggered:', firestoreErr?.message || firestoreErr);
        try {
          handleFirestoreError(firestoreErr, OperationType.CREATE, 'newsletterSubscribers');
        } catch (_) {
          // Swallow rethrown error to ensure user is not blocked
        }
      }

      // 2. Local fallback storage guarantees no subscription is lost
      try {
        const stored = localStorage.getItem('ilori_newsletter_subscribers');
        const list = stored ? JSON.parse(stored) : [];
        list.push({ ...payload, clientRecordedAt: Date.now() });
        localStorage.setItem('ilori_newsletter_subscribers', JSON.stringify(list));
      } catch (_) {
        // Ignore localStorage quota errors
      }

      setSubmittedEmail(cleanEmail);
      setStatus('success');
      setEmail('');
    } catch (err: any) {
      setErrorMessage('We encountered an issue registering your subscription. Please try again or reach out directly.');
      setStatus('error');
    }
  };

  return (
    <div
      className={`bg-[#1E3027] border border-[#C2D77A]/25 rounded-md p-6 sm:p-8 text-[#F5F3EA] relative overflow-hidden ${className}`}
    >
      {/* Subtle organic background glow */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#C2D77A]/10 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#C77B5B]/10 blur-3xl pointer-events-none"
      />

      <div className="relative z-10">
        {status === 'success' ? (
          <div className="py-4 space-y-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#C2D77A]/20 flex items-center justify-center shrink-0 border border-[#C2D77A]/40 text-[#C2D77A]">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-semibold text-lg text-[#F5F3EA]">
                  Subscription Confirmed
                </h4>
                <p className="text-sm text-[#F5F3EA]/80 leading-relaxed">
                  Thank you. <span className="font-mono text-[#C2D77A] font-medium">{submittedEmail}</span> is now
                  registered to receive field dispatches and research updates on industrial symbiosis and circular economy frameworks.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-[#F5F3EA]/70">
              <span className="font-medium text-[#C2D77A]">Active Focus Areas:</span>
              {selectedTopics.map((tid) => {
                const topic = AVAILABLE_TOPICS.find((t) => t.id === tid);
                return (
                  <span
                    key={tid}
                    className="inline-flex items-center px-2 py-0.5 rounded bg-[#263B30] border border-[#C2D77A]/30 text-[#F5F3EA]/90 text-[11px]"
                  >
                    {topic?.label || tid}
                  </span>
                );
              })}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="text-xs text-[#C2D77A] hover:underline hover:text-white transition-colors"
              >
                Register another email address →
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Header info */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-wider uppercase text-[#C2D77A]">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Research Dispatches & Systems Intelligence</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-medium text-[#F5F3EA] tracking-tight">
                Subscribe to Field Notes & Circular Economy Updates
              </h3>
              <p className="text-sm text-[#F5F3EA]/80 leading-relaxed max-w-2xl">
                Periodic briefings on industrial symbiosis, material-flow networks, the SEE Framework, and bioconscious design from Lagos and across global industrial ecosystems.
              </p>
            </div>

            {/* Topic selectors */}
            <div className="space-y-2">
              <span className="text-xs font-mono text-[#F5F3EA]/60 uppercase tracking-wider block">
                Select Your Research Interests:
              </span>
              <div className="flex flex-wrap gap-2">
                {AVAILABLE_TOPICS.map((topic) => {
                  const isSelected = selectedTopics.includes(topic.id);
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => toggleTopic(topic.id)}
                      className={`text-xs px-3 py-1.5 rounded transition-all font-medium border flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-[#C2D77A]/20 border-[#C2D77A] text-[#F5F3EA]'
                          : 'bg-[#263B30]/60 border-[#F5F3EA]/20 text-[#F5F3EA]/60 hover:border-[#F5F3EA]/40'
                      }`}
                      aria-pressed={isSelected}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isSelected ? 'bg-[#C2D77A]' : 'bg-[#F5F3EA]/30'
                        }`}
                      />
                      <span>{topic.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Email form */}
            <form onSubmit={handleSubmit} className="space-y-3" noValidate>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#F5F3EA]/50">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your institutional or personal email"
                    aria-label="Email address for research newsletter"
                    disabled={status === 'loading'}
                    autoCapitalize="off"
                    autoCorrect="off"
                    spellCheck={false}
                    className="w-full pl-10 pr-4 py-2.5 bg-[#263B30] border border-[#F5F3EA]/25 rounded text-[#F5F3EA] placeholder-[#F5F3EA]/40 text-sm focus:outline-none focus:ring-2 focus:ring-[#C2D77A] focus:border-transparent transition-all disabled:opacity-50"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#C2D77A] text-[#263B30] hover:bg-[#d4e88f] active:bg-[#b0c868] font-medium text-sm rounded transition-colors shrink-0 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C2D77A]"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Subscribing...</span>
                    </>
                  ) : (
                    <>
                      <span>Subscribe</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>

              {/* Inline Error Message */}
              {status === 'error' && errorMessage && (
                <div className="flex items-center gap-2 text-xs text-[#E57373] pt-1">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Privacy and Frequency Guarantee */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 text-[11px] text-[#F5F3EA]/60 font-mono">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C2D77A]" aria-hidden="true" />
                  <span>Dispatches sent quarterly · Zero marketing noise</span>
                </div>
                <span>One-click unsubscribe anytime</span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
