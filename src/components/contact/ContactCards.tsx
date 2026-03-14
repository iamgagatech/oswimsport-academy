import { FaMapMarkerAlt, FaPhone, FaWhatsapp, FaClock, FaExternalLinkAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { AnimatedSection } from '../ui/AnimatedSection';
import { academyInfo } from '../../data/academyInfo';

export const ContactCards = () => {
  const cards = [
    {
      icon: FaMapMarkerAlt,
      title: 'Find Us',
      content: (
        <>
          <p className="text-slate text-sm mb-3">
            {academyInfo.locatedIn}, {academyInfo.address.street},{' '}
            {academyInfo.address.locality}, {academyInfo.address.postalCode},{' '}
            {academyInfo.address.state}
          </p>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              academyInfo.address.full
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-cyan hover:text-cyan-dark font-medium text-sm transition-colors"
          >
            Get Directions <FaExternalLinkAlt className="text-xs" />
          </a>
        </>
      ),
      color: 'cyan',
    },
    {
      icon: FaPhone,
      title: 'Call or WhatsApp',
      content: (
        <>
          <div className="flex flex-col gap-2 mb-3">
            <a
              href={`tel:${academyInfo.phone.replace(/\s/g, '')}`}
              className="text-charcoal hover:text-ocean font-medium transition-colors"
            >
              {academyInfo.phone}
            </a>
            <a
              href={academyInfo.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-green-600 hover:text-green-700 font-medium transition-colors"
            >
              <FaWhatsapp /> WhatsApp
            </a>
          </div>
          <p className="text-slate text-xs">
            Coach Olumide responds within hours
          </p>
        </>
      ),
      color: 'green',
    },
    {
      icon: FaClock,
      title: 'Operating Hours',
      content: (
        <>
          <div className="text-sm text-charcoal space-y-1 mb-3">
            <p>Mon–Sat: 8:00 AM – 7:00 PM</p>
            <p>Sunday: 1:00 PM – 6:00 PM</p>
          </div>
          <p className="text-slate text-xs italic">Appointment required</p>
        </>
      ),
      color: 'amber',
    },
  ];

  const colorClasses = {
    cyan: 'bg-cyan/10 text-cyan',
    green: 'bg-green-100 text-green-600',
    amber: 'bg-amber/10 text-amber',
  };

  return (
    <section className="py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <AnimatedSection key={card.title} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -4, boxShadow: '0 10px 40px rgba(0,0,0,0.12)' }}
                className="bg-white rounded-2xl shadow-md p-6 text-center h-full"
              >
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 ${
                    colorClasses[card.color as keyof typeof colorClasses]
                  }`}
                >
                  <card.icon className="text-2xl" />
                </div>
                <h3 className="font-outfit font-semibold text-lg text-ocean mb-3">
                  {card.title}
                </h3>
                {card.content}
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};
