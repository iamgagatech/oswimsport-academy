import {
  FaClipboardList,
  FaSwimmer,
  FaBoxOpen,
  FaWhatsapp,
  FaPhone,
  FaEnvelope,
  FaClock,
} from 'react-icons/fa';
import { AnimatedSection } from '../ui/AnimatedSection';
import { academyInfo } from '../../data/academyInfo';

export const BookingInfo = () => {
  const howItWorks = [
    { step: 1, text: 'Submit this form or WhatsApp us' },
    { step: 2, text: 'Coach Olumide contacts you within hours' },
    { step: 3, text: 'Agree on schedule, package & pricing' },
    { step: 4, text: 'Show up and start swimming!' },
  ];

  const sessionInfo = [
    { label: 'Duration', value: '45-60 minutes per session' },
    { label: 'Location', value: 'Pelican Hotel Pool, Lekki (or your home pool)' },
    { label: 'What to bring', value: 'Swimwear, towel, swim cap (optional)' },
    { label: 'Equipment', value: 'Provided by academy (kickboards, floats, etc.)' },
  ];

  const packages = [
    { name: 'Starter', sessions: '8 sessions', description: 'Great for basics' },
    { name: 'Standard', sessions: '16 sessions', description: 'Full stroke training' },
    { name: 'Premium', sessions: '24 sessions', description: 'Complete mastery' },
  ];

  return (
    <div className="space-y-6">
      {/* How Booking Works */}
      <AnimatedSection delay={0.2} direction="right">
        <div className="bg-wave rounded-xl p-6">
          <h3 className="font-outfit font-semibold text-lg text-ocean flex items-center gap-2 mb-4">
            <FaClipboardList className="text-cyan" />
            How Booking Works
          </h3>
          <div className="space-y-3">
            {howItWorks.map((item) => (
              <div key={item.step} className="flex items-start gap-3">
                <div className="w-7 h-7 bg-cyan text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                  {item.step}
                </div>
                <p className="text-slate text-sm pt-0.5">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Session Info */}
      <AnimatedSection delay={0.3} direction="right">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-outfit font-semibold text-lg text-ocean flex items-center gap-2 mb-4">
            <FaSwimmer className="text-cyan" />
            Session Info
          </h3>
          <div className="space-y-3">
            {sessionInfo.map((item, index) => (
              <div key={index} className="border-b border-slate-100 last:border-0 pb-2 last:pb-0">
                <p className="text-xs text-slate uppercase tracking-wide mb-0.5">
                  {item.label}
                </p>
                <p className="text-charcoal text-sm font-medium">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Package Quick Reference */}
      <AnimatedSection delay={0.4} direction="right">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-outfit font-semibold text-lg text-ocean flex items-center gap-2 mb-4">
            <FaBoxOpen className="text-cyan" />
            Package Quick Reference
          </h3>
          <div className="space-y-3">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className="flex justify-between items-center py-2 border-b border-slate-100 last:border-0"
              >
                <div>
                  <p className="text-charcoal font-medium text-sm">{pkg.name}</p>
                  <p className="text-xs text-slate">{pkg.description}</p>
                </div>
                <span className="text-cyan font-semibold text-sm">{pkg.sessions}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate mt-4 italic">
            Contact for current pricing
          </p>
        </div>
      </AnimatedSection>

      {/* Reach Us Directly */}
      <AnimatedSection delay={0.5} direction="right">
        <div className="bg-ocean text-white rounded-xl p-6">
          <h3 className="font-outfit font-semibold text-lg flex items-center gap-2 mb-4">
            Reach Us Directly
          </h3>
          <div className="space-y-4">
            <a
              href={academyInfo.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-cyan-light hover:text-white transition-colors"
            >
              <FaWhatsapp className="text-lg" />
              <span className="font-medium">Chat Now</span>
            </a>
            <a
              href={`tel:${academyInfo.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-3 text-amber hover:text-amber-light transition-colors"
            >
              <FaPhone className="text-lg" />
              <span className="font-medium">{academyInfo.phone}</span>
            </a>
            <a
              href={`mailto:${academyInfo.email}`}
              className="flex items-center gap-3 text-white/80 hover:text-white transition-colors"
            >
              <FaEnvelope className="text-lg" />
              <span className="font-medium">{academyInfo.email}</span>
            </a>
            <div className="flex items-center gap-3 text-white/70 pt-2 border-t border-white/20">
              <FaClock className="text-lg" />
              <div className="text-sm">
                <p>Mon-Sat: 8AM-7PM</p>
                <p>Sun: 1PM-6PM</p>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
};
