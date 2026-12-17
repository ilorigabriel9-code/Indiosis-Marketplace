import React, { useState } from 'react';
import { Mail, ArrowUpRight, Send, CheckCircle2, Copy, Check } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [enquiryType, setEnquiryType] = useState('Research collaboration enquiries');
  const [message, setMessage] = useState('');
  
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const enquiryOptions = [
    'Research collaboration enquiries',
    'Internship and professional opportunities',
    'Industrial innovation and circular economy partnerships',
    'Speaking, writing, and media enquiries',
    'General intellectual exchange & dialogue'
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('iloritolulope02@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!name.trim()) errs.name = 'Please provide your full name.';
    if (!email.trim()) {
      errs.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 15) {
      errs.message = 'Please provide a message with at least 15 characters.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  // Generate mailto link with pre-filled content
  const mailtoLink = `mailto:iloritolulope02@gmail.com?subject=${encodeURIComponent(
    `[${enquiryType}] From ${name || 'Website Inquiry'}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nEnquiry Type: ${enquiryType}\n\nMessage:\n${message}`
  )}`;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 md:py-16 space-y-16">
      {/* Header */}
      <div className="max-w-2xl space-y-3">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C2D77A]" aria-hidden="true" />
          <span className="text-xs font-mono uppercase tracking-widest text-[#263B30] dark:text-[#C2D77A] font-semibold">
            Get in Touch
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA] tracking-tight">
          Initiate a Conversation
        </h1>
        <p className="text-base text-[#252923]/85 dark:text-[#F5F3EA]/80 leading-relaxed font-sans">
          I welcome dialogues regarding systems research, circular industrial frameworks, applied sustainability assessments, and institutional or exploratory collaborations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        {/* Left Column: Direct Coordinates */}
        <div className="md:col-span-5 space-y-8 bg-[#ECE9DD] dark:bg-[#1E2B22] p-6 sm:p-8 rounded-sm border border-[#252923]/10 dark:border-[#F5F3EA]/10">
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#C77B5B] mb-3 font-semibold">
              Direct Contact
            </h2>
            <div className="space-y-4 text-sm">
              <div>
                <span className="text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60 block">Professional Email</span>
                <div className="flex items-center gap-2 mt-1">
                  <a
                    href="mailto:iloritolulope02@gmail.com"
                    className="font-medium text-[#263B30] dark:text-[#C2D77A] hover:text-[#C77B5B] hover:underline break-all"
                  >
                    iloritolulope02@gmail.com
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="p-1 text-[#252923]/60 dark:text-[#F5F3EA]/60 hover:text-[#263B30] dark:hover:text-[#F5F3EA] transition-colors rounded-sm"
                    title="Copy email to clipboard"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <span className="text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60 block">Instagram</span>
                <a
                  href="https://www.instagram.com/ilori.is.nature/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#252923] dark:text-[#F5F3EA] hover:text-[#263B30] dark:hover:text-[#C2D77A] mt-1"
                >
                  <span>@ilori.is.nature</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C77B5B]" aria-hidden="true" />
                </a>
              </div>

              <div>
                <span className="text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60 block">LinkedIn</span>
                <span className="text-xs text-[#252923]/70 dark:text-[#F5F3EA]/60 mt-1 block">
                  Profile in development (Available upon platform launch)
                </span>
              </div>

              <div>
                <span className="text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60 block">Primary Location</span>
                <span className="text-xs text-[#263B30] dark:text-[#C2D77A] font-medium mt-1 block">
                  Lagos, Nigeria (West Africa Time, UTC+1)
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#252923]/10 dark:border-[#F5F3EA]/10 space-y-2 text-xs text-[#252923]/70 dark:text-[#F5F3EA]/70">
            <div className="font-semibold text-[#263B30] dark:text-[#C2D77A]">Engagement Vectors:</div>
            <ul className="space-y-1 list-disc pl-4 text-[#252923]/80 dark:text-[#F5F3EA]/80">
              <li>Research collaboration & paper co-authorship</li>
              <li>Internship & professional industrial roles</li>
              <li>Circular economy pilot scouting</li>
              <li>Academic seminars & guest lectures</li>
            </ul>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="md:col-span-7 bg-[#F5F3EA] dark:bg-[#1E2B22] p-6 sm:p-8 rounded-sm border border-[#252923]/15 dark:border-[#F5F3EA]/15 space-y-6">
          <div className="border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-3">
            <h2 className="font-serif font-bold text-xl text-[#263B30] dark:text-[#F5F3EA]">
              Send an Inquiry Note
            </h2>
            <p className="text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60 mt-1">
              Please provide details about your project, research group, or organizational inquiry.
            </p>
          </div>

          {submitted ? (
            <div className="space-y-4 py-4 animate-fadeIn">
              <div className="p-4 bg-[#ECE9DD] dark:bg-[#17211B] border border-[#263B30]/30 dark:border-[#C2D77A]/30 rounded-sm text-[#263B30] dark:text-[#F5F3EA] flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#263B30] dark:text-[#C2D77A]" />
                <div className="text-xs sm:text-sm space-y-1">
                  <span className="font-bold block">Inquiry formulated successfully.</span>
                  <p className="text-[#252923]/85 dark:text-[#F5F3EA]/80">
                    Because this is an independent static research portfolio with no third-party database tracking, you can dispatch your drafted note directly via your preferred email client:
                  </p>
                </div>
              </div>

              <div className="p-4 bg-[#FAF8F2] dark:bg-[#17211B] rounded-sm border border-[#252923]/10 dark:border-[#F5F3EA]/10 space-y-3">
                <div className="text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60">Draft summary prepared for Ilori Toluwa:</div>
                <div className="text-xs space-y-1 font-mono text-[#252923] dark:text-[#F5F3EA] bg-white dark:bg-[#1E2B22] p-3 rounded-sm border border-[#252923]/10 dark:border-[#F5F3EA]/10">
                  <div><strong>From:</strong> {name} ({email})</div>
                  <div><strong>Type:</strong> {enquiryType}</div>
                  <div className="pt-2 text-gray-700 dark:text-gray-300 italic">"{message}"</div>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={mailtoLink}
                    className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F5F3EA] dark:text-[#17211B] bg-[#263B30] dark:bg-[#C2D77A] hover:bg-[#192720] dark:hover:bg-[#d4e695] rounded-sm inline-flex items-center gap-2 focus-visible:outline-none transition-colors"
                  >
                    <Send className="w-3.5 h-3.5 text-[#C2D77A] dark:text-[#17211B]" />
                    <span>Open Email Client to Send</span>
                  </a>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="px-4 py-2 text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60 hover:text-[#252923] dark:hover:text-[#F5F3EA]"
                  >
                    Draft another note
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
                  Your Name <span className="text-[#C77B5B]">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: '' });
                  }}
                  placeholder="e.g. Dr. Adebayo Ogunlesi"
                  className={`w-full p-2.5 bg-[#FAF8F2] dark:bg-[#17211B] border rounded-sm focus:outline-none transition-colors text-sm text-[#252923] dark:text-[#F5F3EA] ${
                    errors.name ? 'border-rose-500' : 'border-[#252923]/15 dark:border-[#F5F3EA]/15 focus:border-[#263B30] dark:focus:border-[#C2D77A]'
                  }`}
                />
                {errors.name && <p className="text-rose-600 dark:text-rose-400 text-[11px] mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
                  Your Email <span className="text-[#C77B5B]">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: '' });
                  }}
                  placeholder="name@institution.org"
                  className={`w-full p-2.5 bg-[#FAF8F2] dark:bg-[#17211B] border rounded-sm focus:outline-none transition-colors text-sm text-[#252923] dark:text-[#F5F3EA] ${
                    errors.email ? 'border-rose-500' : 'border-[#252923]/15 dark:border-[#F5F3EA]/15 focus:border-[#263B30] dark:focus:border-[#C2D77A]'
                  }`}
                />
                {errors.email && <p className="text-rose-600 dark:text-rose-400 text-[11px] mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
                  Nature of Enquiry <span className="text-[#C77B5B]">*</span>
                </label>
                <select
                  value={enquiryType}
                  onChange={(e) => setEnquiryType(e.target.value)}
                  className="w-full p-2.5 bg-[#FAF8F2] dark:bg-[#17211B] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none focus:border-[#263B30] dark:focus:border-[#C2D77A] text-sm text-[#252923] dark:text-[#F5F3EA]"
                >
                  {enquiryOptions.map((opt, idx) => (
                    <option key={idx} value={opt} className="bg-[#FAF8F2] dark:bg-[#17211B] text-[#252923] dark:text-[#F5F3EA]">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-medium text-[#252923] dark:text-[#F5F3EA] mb-1">
                  Message & Context <span className="text-[#C77B5B]">*</span>
                </label>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors({ ...errors, message: '' });
                  }}
                  placeholder="Outline your research question, proposed initiative, or collaboration scope..."
                  className={`w-full p-2.5 bg-[#FAF8F2] dark:bg-[#17211B] border rounded-sm focus:outline-none transition-colors text-sm text-[#252923] dark:text-[#F5F3EA] ${
                    errors.message ? 'border-rose-500' : 'border-[#252923]/15 dark:border-[#F5F3EA]/15 focus:border-[#263B30] dark:focus:border-[#C2D77A]'
                  }`}
                />
                {errors.message && (
                  <p className="text-rose-600 dark:text-rose-400 text-[11px] mt-1">{errors.message}</p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#F5F3EA] dark:text-[#17211B] bg-[#263B30] dark:bg-[#C2D77A] hover:bg-[#192720] dark:hover:bg-[#d4e695] transition-colors rounded-sm flex items-center justify-center gap-2 focus-visible:outline-none"
                >
                  <Send className="w-3.5 h-3.5 text-[#C2D77A] dark:text-[#17211B]" />
                  <span>Prepare Note</span>
                </button>

                <span className="text-[11px] text-[#252923]/60 dark:text-[#F5F3EA]/60 leading-tight">
                  Opens direct email dispatch with your message pre-loaded.
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
