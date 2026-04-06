import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "w-16 h-16" }) => {
  return (
    <div className={`relative ${className}`}>
      <img 
        src="https://i.ibb.co/k75w0jT/upscalemedia-transformed-remove-bg-io.png" 
        alt="American Medical Center Logo" 
        className="w-full h-full object-contain animate-logo-glow logo-white"
        referrerPolicy="no-referrer"
      />
    </div>
  );
};
