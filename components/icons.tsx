import React from 'react';

type IconProps = React.SVGProps<SVGSVGElement>;

export const BrainCircuitIcon: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 5a3 3 0 1 0-5.993.142"/>
    <path d="M18 5a3 3 0 1 0-5.993.142"/>
    <path d="M12 12a3 3 0 1 0-5.993.142"/>
    <path d="M18 12a3 3 0 1 0-5.993.142"/>
    <path d="M12 19a3 3 0 1 0-5.993.142"/>
    <path d="M18 19a3 3 0 1 0-5.993.142"/>
    <path d="M12 5v0a3 3 0 0 0 5.994-.136"/>
    <path d="M6 5v0a3 3 0 0 0 5.994-.136"/>
    <path d="M12 12v0a3 3 0 0 0 5.994-.136"/>
    <path d="M6 12v0a3 3 0 0 0 5.994-.136"/>
    <path d="M12 19v0a3 3 0 0 0 5.994-.136"/>
    <path d="M6 19v0a3 3 0 0 0 5.994-.136"/>
    <path d="M9 7.857a2.99 2.99 0 0 1 0 4.286"/>
    <path d="M15 7.857a2.99 2.99 0 0 1 0 4.286"/>
    <path d="M9 14.857a2.99 2.99 0 0 1 0 4.286"/>
    <path d="M15 14.857a2.99 2.99 0 0 1 0 4.286"/>
  </svg>
);

export const UploadIcon: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="17 8 12 3 7 8"/>
    <line x1="12" y1="3" x2="12" y2="15"/>
  </svg>
);

export const FileTextIcon: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <line x1="10" y1="9" x2="8" y2="9"/>
  </svg>
);

export const SendIcon: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="m22 2-7 20-4-9-9-4Z"/>
    <path d="M22 2 11 13"/>
  </svg>
);

export const XIcon: React.FC<IconProps> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M18 6 6 18"/>
        <path d="m6 6 12 12"/>
    </svg>
);
