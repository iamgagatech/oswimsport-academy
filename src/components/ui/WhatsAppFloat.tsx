import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { academyInfo } from '../../data/academyInfo';
import { cn } from '../../utils/cn';

export const WhatsAppFloat = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={academyInfo.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white rounded-full shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105',
        isHovered ? 'px-5 py-3' : 'p-4'
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp className="w-7 h-7" />
      <span
        className={cn(
          'font-outfit font-medium whitespace-nowrap transition-all duration-300',
          isHovered ? 'opacity-100 max-w-40' : 'opacity-0 max-w-0 overflow-hidden'
        )}
      >
        Book via WhatsApp
      </span>
      
      {/* Pulse animation */}
      <span className="absolute -top-1 -right-1 flex h-4 w-4">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75"></span>
        <span className="relative inline-flex rounded-full h-4 w-4 bg-[#128C7E]"></span>
      </span>
    </a>
  );
};
