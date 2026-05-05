import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Cookie, ShieldCheck, ArrowRight, ExternalLink } from 'lucide-react';

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already accepted or declined
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2000); // Show after 2 seconds
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-6 right-6 md:left-auto md:right-10 md:max-w-[500px] z-[100] animate-in fade-in slide-in-from-bottom-10 duration-700">
      <div className="bg-[#1e3a8a] text-white p-6 md:p-8 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/10 relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-blue-200">
              <Cookie size={26} />
            </div>
            <div>
              <h3 className="text-[18px] font-bold">Privacy Control</h3>
              <p className="text-blue-200 text-[11px] font-medium uppercase tracking-widest">Cookie Policy & Terms</p>
            </div>
            <button 
              onClick={() => setIsVisible(false)}
              className="ml-auto text-white/50 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X size={20} />
            </button>
          </div>

          <div className="mb-8">
            <p className="text-blue-50 text-[14px] leading-relaxed mb-4">
              We use cookies to synchronize your experience and analyze our diagnostic traffic. 
              This helps us provide simple driver education for everyone.
            </p>
            <div className="flex flex-wrap gap-4 text-[13px] font-semibold">
              <Link to="/cookie-policy" className="flex items-center gap-1.5 text-blue-200 hover:text-white transition-colors underline decoration-blue-400/50 underline-offset-4">
                <ExternalLink size={14} />
                View Cookie Policy
              </Link>
              <Link to="/privacy-policy" className="flex items-center gap-1.5 text-blue-200 hover:text-white transition-colors underline decoration-blue-400/50 underline-offset-4">
                <ExternalLink size={14} />
                Privacy Terms
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleDecline}
              className="px-6 py-3.5 bg-white/10 text-white rounded-full text-[13px] font-bold hover:bg-white/20 transition-all border border-white/5"
            >
              Essential Only
            </button>
            <button
              onClick={handleAccept}
              className="px-6 py-3.5 bg-white text-[#1e3a8a] rounded-full text-[13px] font-bold hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl active:scale-95"
            >
              Accept All
            </button>
          </div>

          <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-center gap-2">
            <ShieldCheck size={14} className="text-blue-300" />
            <span className="text-[10px] font-bold text-blue-300 uppercase tracking-[0.2em]">SSL Secured & GDPR Compliant</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;