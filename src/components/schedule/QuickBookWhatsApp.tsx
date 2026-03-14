import { FaWhatsapp, FaPhone } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { academyInfo } from '../../data/academyInfo';
import { AnimatedSection } from '../ui/AnimatedSection';

export const QuickBookWhatsApp = () => {
  const whatsappBookingLink =
    'https://wa.me/2348120100634?text=Hello%20Oswimsport%20Academy!%20I%27d%20like%20to%20book%20swimming%20lessons.%20Please%20share%20available%20times%20and%20pricing.';

  return (
    <AnimatedSection className="mb-16">
      <motion.div
        className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl p-8 md:p-12 shadow-xl relative overflow-hidden"
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.3 }}
      >
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10 text-center max-w-2xl mx-auto">
          {/* WhatsApp Icon */}
          <motion.div
            className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <FaWhatsapp className="text-green-500 text-4xl" />
          </motion.div>

          <h2 className="font-outfit text-3xl md:text-4xl font-bold mb-4">
            Book Instantly via WhatsApp
          </h2>

          <p className="text-white/90 text-lg mb-8 max-w-lg mx-auto">
            The fastest way to book your swimming lessons. Send us a message and
            Coach Olumide will respond within minutes.
          </p>

          {/* Primary CTA */}
          <a
            href={whatsappBookingLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white text-green-600 font-outfit font-bold rounded-full px-8 py-4 text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 mb-6"
          >
            <FaWhatsapp className="text-2xl" />
            Chat on WhatsApp
          </a>

          {/* Secondary - Phone */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-white/90">
            <span>Or call directly:</span>
            <a
              href={`tel:${academyInfo.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 font-semibold hover:text-white transition-colors"
            >
              <FaPhone className="text-sm" />
              {academyInfo.phone}
            </a>
          </div>

          {/* Form hint */}
          <p className="mt-8 text-white/70 text-sm">
            Prefer to fill out a form? Scroll down 👇
          </p>
        </div>
      </motion.div>
    </AnimatedSection>
  );
};
