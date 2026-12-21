import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';

interface CopyEmailButtonProps {
  email: string;
  variant?: 'primary' | 'outline' | 'subtle';
  showAddress?: boolean;
  className?: string;
}

export const CopyEmailButton: React.FC<CopyEmailButtonProps> = ({
  email,
  variant = 'outline',
  showAddress = true,
  className = '',
}) => {
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const markCopied = () => {
    setCopied(true);
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      resetTimerRef.current = null;
    }, 2200);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      markCopied();
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      markCopied();
    }
  };

  const baseStyles =
    'inline-flex items-center gap-2 rounded-lg font-medium transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2';

  const variantStyles = {
    primary:
      'bg-[#1d4ed8] hover:bg-[#1e40af] text-white px-4 py-2.5 text-sm shadow-sm',
    outline:
      'bg-white hover:bg-slate-50 text-[#0f172a] border border-slate-300 hover:border-[#1d4ed8] px-3.5 py-2 text-sm shadow-sm',
    subtle:
      'bg-slate-100 hover:bg-blue-50 text-[#1e293b] hover:text-[#1d4ed8] border border-slate-200/80 px-3 py-1.5 text-xs',
  }[variant];

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={
        copied ? `Copied ${email} to clipboard` : `Copy email address ${email}`
      }
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      {copied ? (
        <>
          <Check
            className={`h-4 w-4 shrink-0 ${
              variant === 'primary' ? 'text-white' : 'text-emerald-600'
            }`}
            aria-hidden="true"
          />
          <span
            className={
              variant === 'primary'
                ? 'font-semibold text-white'
                : 'font-semibold text-emerald-700'
            }
          >
            Copied email
          </span>
        </>
      ) : (
        <>
          <Mail className="h-4 w-4 shrink-0 opacity-80" aria-hidden="true" />
          <span>{showAddress ? email : 'Copy Email'}</span>
          <Copy className="h-3.5 w-3.5 shrink-0 opacity-65" aria-hidden="true" />
        </>
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? 'Email copied to clipboard' : ''}
      </span>
    </button>
  );
};
