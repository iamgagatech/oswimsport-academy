import { motion, AnimatePresence } from 'framer-motion';
import { FaSwimmer, FaWhatsapp, FaPhone, FaTimes, FaCheckCircle } from 'react-icons/fa';
import { academyInfo } from '../../data/academyInfo';

interface BookingFormValues {
  studentName: string;
  program: string;
  sessions: string;
  preferredSchedule: string;
  email: string;
}

interface BookingConfirmationProps {
  isOpen: boolean;
  onClose: () => void;
  formData?: BookingFormValues;
}

export const BookingConfirmation = ({
  isOpen,
  onClose,
  formData,
}: BookingConfirmationProps) => {
  const whatsappLink =
    'https://wa.me/2348120100634?text=Hello%20Oswimsport%20Academy!%20I%20just%20submitted%20a%20booking%20inquiry.';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate hover:bg-slate-200 transition-colors"
                aria-label="Close"
              >
                <FaTimes />
              </button>

              {/* Content */}
              <div className="p-8 text-center">
                {/* Success Animation */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                  className="w-20 h-20 bg-gradient-to-br from-cyan to-ocean rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <motion.div
                    animate={{
                      y: [0, -5, 0],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <FaSwimmer className="text-white text-3xl" />
                  </motion.div>
                </motion.div>

                {/* Title */}
                <div className="flex items-center justify-center gap-2 mb-4">
                  <FaCheckCircle className="text-green-500 text-xl" />
                  <h2 className="font-outfit text-2xl font-bold text-ocean">
                    Inquiry Submitted!
                  </h2>
                </div>

                {/* Message */}
                <p className="text-slate mb-6">
                  Thank you
                  {formData?.studentName ? `, ${formData.studentName.split(' ')[0]}` : ''}
                  ! Coach Olumide will contact you within a few hours to confirm
                  your schedule and discuss pricing.
                </p>

                {/* Summary */}
                {formData && (
                  <div className="bg-wave rounded-xl p-4 mb-6 text-left">
                    <h3 className="font-outfit font-semibold text-ocean text-sm mb-3">
                      Your Inquiry Summary
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate">Program:</span>
                        <span className="text-charcoal font-medium">
                          {formData.program}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate">Sessions:</span>
                        <span className="text-charcoal font-medium">
                          {formData.sessions}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate">Preferred Time:</span>
                        <span className="text-charcoal font-medium">
                          {formData.preferredSchedule}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Faster booking */}
                <p className="text-sm text-slate mb-4">
                  For faster confirmation:
                </p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-green-500 text-white font-semibold rounded-full px-5 py-2.5 hover:bg-green-600 transition-colors"
                  >
                    <FaWhatsapp />
                    WhatsApp
                  </a>
                  <a
                    href={`tel:${academyInfo.phone.replace(/\s/g, '')}`}
                    className="inline-flex items-center justify-center gap-2 bg-ocean text-white font-semibold rounded-full px-5 py-2.5 hover:bg-ocean-dark transition-colors"
                  >
                    <FaPhone />
                    Call Now
                  </a>
                </div>

                <p className="text-xs text-slate">
                  We typically respond within 2 hours during operating hours.
                </p>

                {/* Close button */}
                <button
                  onClick={onClose}
                  className="mt-6 text-slate hover:text-ocean transition-colors text-sm font-medium"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
