import { useState } from 'react';
import { PORTAL_LOGO_SRC, PORTAL_WORDMARK_SRC } from '../data/portalData';

interface WhatsAppIconProps {
  className?: string;
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: WhatsAppIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.86 9.86 0 0 0 4.75 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.14.82.84-3.06-.2-.31a8.2 8.2 0 0 1-1.26-4.36c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.16 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

interface InstagramIconProps {
  className?: string;
}

export function InstagramIcon({ className = 'w-5 h-5' }: InstagramIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

interface PortalLogoProps {
  sizeClass?: string;
  className?: string;
  alt?: string;
}

export function PortalLogo({
  sizeClass = 'w-10 h-10',
  className = '',
  alt = 'Logo do Portal Minha Salvador',
}: PortalLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${sizeClass} rounded-full bg-[#0028A8] flex items-center justify-center text-white font-display font-bold text-xs shrink-0 ${className}`}
        aria-label={alt}
      >
        PMS
      </div>
    );
  }

  return (
    <img
      src={PORTAL_LOGO_SRC}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${sizeClass} rounded-full object-cover shrink-0 ${className}`}
    />
  );
}

interface PortalWordmarkProps {
  className?: string;
  alt?: string;
}

export function PortalWordmark({
  className = 'h-12 w-auto',
  alt = 'Portal Minha Salvador',
}: PortalWordmarkProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="font-display font-extrabold text-white tracking-tight">
        Portal Minha Salvador
      </span>
    );
  }

  return (
    <img
      src={PORTAL_WORDMARK_SRC}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} object-contain select-none`}
    />
  );
}
