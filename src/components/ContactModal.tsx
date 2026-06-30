import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { X } from 'lucide-react';
import { GoldButton } from './GoldButton';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      );
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 30, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.4, delay: 0.1, ease: 'power2.out' }
      );
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleClose = () => {
    gsap.to(panelRef.current, {
      opacity: 0,
      y: 20,
      scale: 0.97,
      duration: 0.25,
      ease: 'power2.in',
    });
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.25,
      delay: 0.05,
      ease: 'power2.in',
      onComplete: onClose,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[2000] flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(10, 20, 40, 0.85)', backdropFilter: 'blur(8px)' }}
      onClick={handleClose}
    >
      <div
        ref={panelRef}
        className="relative w-full max-w-[520px] max-h-[90vh] overflow-y-auto"
        style={{ backgroundColor: '#0A1428', border: '1px solid rgba(201, 166, 107, 0.2)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 text-cream/50 hover:text-gold transition-colors duration-200 z-10"
          aria-label="Close modal"
        >
          <X size={22} />
        </button>

        {/* Header */}
        <div className="p-10 pb-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-px bg-gold" />
            <span className="font-sans text-[0.7rem] font-medium uppercase tracking-[0.12em] text-gold">
              PRIVATE CONSULTATION
            </span>
          </div>
          <h3 className="font-serif text-2xl text-cream leading-tight">
            Begin Your Financial Journey
          </h3>
          <p className="font-sans font-light text-sm text-cream/55 mt-3 leading-relaxed">
            Fill in your details below and our team will contact you within 24 hours to arrange your confidential consultation.
          </p>
        </div>

        {/* Form */}
        {!submitted ? (
          <form onSubmit={handleSubmit} className="px-10 pb-10">
            <div className="space-y-5">
              {/* Name */}
              <div>
                <label className="block font-sans text-xs uppercase tracking-[0.1em] text-gold mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-cream/20 text-cream font-sans text-sm py-2.5 px-0 focus:outline-none focus:border-gold transition-colors duration-200 placeholder:text-cream/25"
                  placeholder="Your full name"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block font-sans text-xs uppercase tracking-[0.1em] text-gold mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-cream/20 text-cream font-sans text-sm py-2.5 px-0 focus:outline-none focus:border-gold transition-colors duration-200 placeholder:text-cream/25"
                  placeholder="your@email.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block font-sans text-xs uppercase tracking-[0.1em] text-gold mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-cream/20 text-cream font-sans text-sm py-2.5 px-0 focus:outline-none focus:border-gold transition-colors duration-200 placeholder:text-cream/25"
                  placeholder="+61"
                />
              </div>

              {/* Company */}
              <div>
                <label className="block font-sans text-xs uppercase tracking-[0.1em] text-gold mb-2">
                  Company / Organisation
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-cream/20 text-cream font-sans text-sm py-2.5 px-0 focus:outline-none focus:border-gold transition-colors duration-200 placeholder:text-cream/25"
                  placeholder="Optional"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block font-sans text-xs uppercase tracking-[0.1em] text-gold mb-2">
                  How Can We Help? *
                </label>
                <textarea
                  name="message"
                  required
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-cream/20 text-cream font-sans text-sm py-2.5 px-0 focus:outline-none focus:border-gold transition-colors duration-200 resize-none placeholder:text-cream/25"
                  placeholder="Tell us briefly about your needs..."
                />
              </div>
            </div>

            {/* Submit */}
            <div className="mt-8">
              <GoldButton className="w-full text-center">
                Request Consultation
              </GoldButton>
              <p className="font-sans text-[0.7rem] text-cream/35 text-center mt-4">
                Your information is held in strict confidence.
              </p>
            </div>
          </form>
        ) : (
          /* Success State */
          <div className="px-10 pb-10 text-center">
            <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center mx-auto mb-5">
              <span className="text-gold text-xl">&#10003;</span>
            </div>
            <h4 className="font-serif text-xl text-cream mb-2">
              Thank You
            </h4>
            <p className="font-sans font-light text-sm text-cream/55 leading-relaxed">
              Your request has been received. A senior consultant will contact you within 24 hours to arrange your private consultation.
            </p>
            <button
              onClick={handleClose}
              className="mt-6 font-sans text-sm text-gold hover:text-cream transition-colors duration-200"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
