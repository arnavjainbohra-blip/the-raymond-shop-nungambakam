import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Phone, X } from 'lucide-react';
import { COLLECTIONS, STORE_INFO } from '../data/storeData';

interface EnquiryModalProps {
  isOpen: boolean;
  initialInterest?: string;
  onClose: () => void;
}

export function EnquiryModal({
  isOpen,
  initialInterest = 'Custom Tailoring Consultation',
  onClose,
}: EnquiryModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(initialInterest);
  const [preferredDay, setPreferredDay] = useState('Weekday Afternoon (2:00 PM – 6:00 PM)');
  const [notes, setNotes] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setInterest(initialInterest || 'Custom Tailoring Consultation');
  }, [initialInterest]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const summary = [
      `Appointment Request — ${STORE_INFO.branchTitle}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Service / Category: ${interest}`,
      `Preferred Visit Window: ${preferredDay}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedSummary(summary);
  };

  const handleCopy = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedSummary(null);
    setName('');
    setPhone('');
    setNotes('');
    setCopied(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141414]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-[#FFFFFF] border border-[#E5E5E5] border-t-4 border-t-[#C81925] p-6 sm:p-10 max-h-[92vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#EAEAEA]">
          <div>
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#C81925]">
              Nungambakkam Salon
            </p>
            <h2
              id="enquiry-modal-title"
              className="mt-2 font-editorial text-3xl sm:text-4xl font-normal text-[#141414]"
            >
              Store &amp; Tailoring Enquiry
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry dialog"
            className="w-10 h-10 inline-flex items-center justify-center border border-[#E5E5E5] text-[#141414] hover:bg-[#C81925] hover:border-[#C81925] hover:text-[#FFFFFF] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submittedSummary ? (
          <div className="mt-6 space-y-6">
            <div className="p-5 bg-[#FAFAFA] border border-[#EAEAEA]">
              <p className="text-xs font-semibold tracking-[0.06em] text-[#C81925]">
                Visit Summary Prepared
              </p>
              <p className="mt-2 text-sm text-[#141414] leading-relaxed">
                Your tailoring &amp; store visit note is ready. Call our Khader Nawaz Khan Road
                desk directly to confirm your slot or bring this reference when visiting Kakani
                Tower.
              </p>
              <pre className="mt-4 p-4 bg-[#FFFFFF] border border-[#EAEAEA] text-xs leading-relaxed text-[#141414] whitespace-pre-wrap font-sans">
                {submittedSummary}
              </pre>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#C81925] text-[#FFFFFF] text-xs font-medium tracking-[0.06em] hover:bg-[#A3141E] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Call {STORE_INFO.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#E5E5E5] text-[#141414] text-xs font-medium tracking-[0.06em] hover:border-[#C81925] hover:text-[#C81925] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#C81925]" aria-hidden="true" />
                    <span>Copied Details</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Summary</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="text-xs text-[#525252] underline underline-offset-4 hover:text-[#C81925] ml-auto cursor-pointer"
              >
                Edit Request
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="enquiry-name"
                  className="block text-xs font-medium tracking-[0.05em] text-[#525252] mb-2"
                >
                  Full Name
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Arjun Sundaram"
                  className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E5E5E5] text-sm text-[#141414] focus:outline-none focus:border-[#C81925]"
                />
              </div>

              <div>
                <label
                  htmlFor="enquiry-phone"
                  className="block text-xs font-medium tracking-[0.05em] text-[#525252] mb-2"
                >
                  Phone Number
                </label>
                <input
                  id="enquiry-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E5E5E5] text-sm text-[#141414] tabular-nums focus:outline-none focus:border-[#C81925]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="enquiry-interest"
                className="block text-xs font-medium tracking-[0.05em] text-[#525252] mb-2"
              >
                Collection or Service
              </label>
              <select
                id="enquiry-interest"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E5E5E5] text-sm text-[#141414] focus:outline-none focus:border-[#C81925]"
              >
                <option value="Custom Tailoring Consultation">
                  Custom Tailoring Consultation
                </option>
                {COLLECTIONS.map((col) => (
                  <option key={col.id} value={col.title}>
                    {col.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="enquiry-window"
                className="block text-xs font-medium tracking-[0.05em] text-[#525252] mb-2"
              >
                Preferred Visit Window (10:30 AM – 9:30 PM Daily)
              </label>
              <select
                id="enquiry-window"
                value={preferredDay}
                onChange={(e) => setPreferredDay(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E5E5E5] text-sm text-[#141414] focus:outline-none focus:border-[#C81925]"
              >
                <option value="Weekday Morning (10:30 AM – 1:30 PM)">
                  Weekday Morning (10:30 AM – 1:30 PM)
                </option>
                <option value="Weekday Afternoon (2:00 PM – 6:00 PM)">
                  Weekday Afternoon (2:00 PM – 6:00 PM)
                </option>
                <option value="Weekday Evening (6:00 PM – 9:30 PM)">
                  Weekday Evening (6:00 PM – 9:30 PM)
                </option>
                <option value="Weekend Consultation">Weekend Consultation</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="enquiry-notes"
                className="block text-xs font-medium tracking-[0.05em] text-[#525252] mb-2"
              >
                Occasion or Fit Notes (Optional)
              </label>
              <textarea
                id="enquiry-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share garment preferences, upcoming wedding dates, or fitting requirements..."
                className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E5E5E5] text-sm text-[#141414] focus:outline-none focus:border-[#C81925]"
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[#525252] tabular-nums">
                Direct Desk: {STORE_INFO.phoneDisplay}
              </p>
              <button
                type="submit"
                className="px-7 py-3.5 bg-[#C81925] text-[#FFFFFF] text-xs font-medium tracking-[0.06em] hover:bg-[#A3141E] transition-colors cursor-pointer"
              >
                Prepare Visit Request
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}
