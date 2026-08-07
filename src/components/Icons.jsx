import React from 'react';
import logoImg from './image.png';

// Rústica Logo with luxury ring, padding and soft shadow
export function LogoIcon({ className = "w-36 h-36" }) {
  return (
    <div className={`relative rounded-full bg-white p-2 shadow-2xl ring-8 ring-white/50 border border-white/80 overflow-hidden flex items-center justify-center transition-all duration-300 ${className}`}>
      <img 
        src={logoImg} 
        alt="Rústica Beauty Studio" 
        className="w-full h-full object-cover rounded-full select-none"
      />
    </div>
  );
}

// Small logo for header in Catalog with ring & glass border
export function MiniLogoIcon({ className = "w-11 h-11" }) {
  return (
    <div className={`rounded-full bg-white shadow-lg ring-4 ring-white/60 border border-white/80 flex items-center justify-center overflow-hidden p-1 transition-transform duration-300 ${className}`}>
      <img 
        src={logoImg} 
        alt="Rústica Logo" 
        className="w-full h-full object-cover rounded-full select-none"
      />
    </div>
  );
}

// Official WhatsApp Icon
export function WhatsAppIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.15 4.198 4.293-1.127z"/>
    </svg>
  );
}

// Official Instagram Icon
export function InstagramIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  );
}

// Official Facebook Icon
export function FacebookIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}

// Official TikTok Icon
export function TikTokIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-2.89 2.887 2.897 2.897 0 0 1-2.892-2.887 2.897 2.897 0 0 1 2.892-2.887c.277 0 .543.043.795.122V9.385a6.31 6.31 0 0 0-.795-.05 6.34 6.34 0 0 0-6.335 6.337 6.34 6.34 0 0 0 6.335 6.337 6.34 6.34 0 0 0 6.335-6.337V9.083a8.196 8.196 0 0 0 4.77 1.517V7.155a4.832 4.832 0 0 1-1.000-.469z"/>
    </svg>
  );
}

// Sparkles Icon
export function SparklesIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L13.8 8.2L20 10L13.8 11.8L12 18L10.2 11.8L4 10L10.2 8.2L12 2Z" />
      <path d="M19 16L19.9 19.1L23 20L19.9 20.9L19 24L18.1 20.9L15 20L18.1 19.1L19 16Z" opacity="0.85" />
    </svg>
  );
}

// Chevron Right
export function ChevronRightIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
  );
}

// Arrow Left
export function ArrowLeftIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12"></line>
      <polyline points="12 19 5 12 12 5"></polyline>
    </svg>
  );
}

// Clock Icon for Duration
export function ClockIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  );
}
