import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

export const BiHeart = ({ className = '', size = 22 }: IconProps) => (
  <svg width={size} height={size} className={`inline-block shrink-0 ${className}`} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

export const BiChevronDown = ({ className = '', size = 16 }: IconProps) => (
  <svg width={size} height={size} className={`inline-block shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

export const BiMusic = ({ className = '', size = 18 }: IconProps) => (
  <svg width={size} height={size} className={`inline-block shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 .895-2 3-2 3 .895 3 2zm12 0c0 1.105-1.343 2-3 2s-3-.895-3-2 .895-2 3-2 3 .895 3 2z" />
  </svg>
);

export const BiVolumeFull = ({ className = '', size = 18 }: IconProps) => (
  <svg width={size} height={size} className={`inline-block shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072M18.364 5.636a9 9 0 010 12.728M11 5L6 9H2v6h4l5 4V5z" />
  </svg>
);

export const BiVolumeMute = ({ className = '', size = 18 }: IconProps) => (
  <svg width={size} height={size} className={`inline-block shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
  </svg>
);

export const BiMapPin = ({ className = '', size = 14 }: IconProps) => (
  <svg width={size} height={size} className={`inline-block shrink-0 ${className}`} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
  </svg>
);

export const BiSparkles = ({ className = '', size = 16 }: IconProps) => (
  <svg width={size} height={size} className={`inline-block shrink-0 ${className}`} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2L9.5 9.5 2 12l7.5 2.5L12 22l2.5-7.5L22 12l-7.5-2.5z" />
  </svg>
);

export const BiCamera = ({ className = '', size = 16 }: IconProps) => (
  <svg width={size} height={size} className={`inline-block shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

export const BiX = ({ className = '', size = 18 }: IconProps) => (
  <svg width={size} height={size} className={`inline-block shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export const BiTimeFive = ({ className = '', size = 16 }: IconProps) => (
  <svg width={size} height={size} className={`inline-block shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export const BiSearch = ({ className = '', size = 16 }: IconProps) => (
  <svg width={size} height={size} className={`inline-block shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

export const BiPointer = ({ className = '', size = 18 }: IconProps) => (
  <svg width={size} height={size} className={`inline-block shrink-0 ${className}`} fill="currentColor" viewBox="0 0 24 24">
    <path d="M13.64 21.97L10.5 17.5l-3 4V2l13 13h-7l3.14 6.97-2.9 1.48z" />
  </svg>
);

export const BiEnvelope = ({ className = '', size = 16 }: IconProps) => (
  <svg width={size} height={size} className={`inline-block shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

export const BiBookHeart = ({ className = '', size = 16 }: IconProps) => (
  <svg width={size} height={size} className={`inline-block shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

export const BiCheckDouble = ({ className = '', size = 18 }: IconProps) => (
  <svg width={size} height={size} className={`inline-block shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7M11 13l2 2 7-7" />
  </svg>
);

export const BiFeather = ({ className = '', size = 16 }: IconProps) => (
  <svg width={size} height={size} className={`inline-block shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 12c-4 0-7 3-9 7C8.5 15.5 6 12.5 3 11c4.5 0 8.5-2.5 10.5-6.5 1.5 3 3.5 5.5 5.5 7.5z" />
  </svg>
);

export const BiGift = ({ className = '', size = 16 }: IconProps) => (
  <svg width={size} height={size} className={`inline-block shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13V4.5A2.5 2.5 0 009.5 2C8.12 2 7 3.12 7 4.5c0 2.25 5 3.5 5 3.5zm0 0v-3.5A2.5 2.5 0 0114.5 2c1.38 0 2.5 1.12 2.5 2.5 0 2.25-5 3.5-5 3.5zM5 8h14a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1V9a1 1 0 011-1zm1 5v7a1 1 0 001 1h10a1 1 0 001-1v-7" />
  </svg>
);
