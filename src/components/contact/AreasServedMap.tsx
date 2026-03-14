import { FaMapMarkerAlt, FaHome, FaSwimmer, FaCheckCircle } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { AnimatedSection } from '../ui/AnimatedSection';
import { academyInfo } from '../../data/academyInfo';

export const AreasServedMap = () => {
  const areas = [
    {
      name: 'Lekki',
      type: 'pool',
      description: 'Main training pool at Pelican Hotel',
      highlight: true,
    },
    {
      name: 'Chevron',
      type: 'both',
      description: 'Surrounding estates and communities',
      highlight: false,
    },
    {
      name: 'Ajah / Sangotedo',
      type: 'home',
      description: 'Home lessons available',
      highlight: false,
    },
    {
      name: 'Ikoyi',
      type: 'home',
      description: 'Home lessons available',
      highlight: false,
    },
    {
      name: 'Badore',
      type: 'home',
      description: 'Nearby service area',
      highlight: false,
    },
    {
      name: 'Your Home Pool',
      type: 'custom',
      description: 'Anywhere in Lagos with a private pool — Coach comes to you!',
      highlight: true,
    },
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'pool':
        return FaSwimmer;
      case 'home':
        return FaHome;
      case 'custom':
        return FaHome;
      default:
        return FaMapMarkerAlt;
    }
  };

  const getTypeColor = (type: string, highlight: boolean) => {
    if (highlight && type === 'pool') return 'bg-cyan text-white';
    if (highlight && type === 'custom') return 'bg-amber text-white';
    if (type === 'home') return 'bg-ocean/10 text-ocean';
    return 'bg-slate-100 text-slate';
  };

  return (
    <section className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            label="We Come to You"
            title="Areas We Serve"
            subtitle="Learn to swim at our pool or in the comfort of your own home"
          />
        </AnimatedSection>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {areas.map((area, index) => {
              const Icon = getTypeIcon(area.type);
              return (
                <AnimatedSection key={area.name} delay={index * 0.05}>
                  <motion.div
                    whileHover={{ y: -4, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                    className={`bg-white rounded-xl p-5 border-2 transition-all ${
                      area.highlight
                        ? area.type === 'pool'
                          ? 'border-cyan'
                          : 'border-amber'
                        : 'border-transparent shadow-md'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${getTypeColor(
                          area.type,
                          area.highlight
                        )}`}
                      >
                        <Icon className="text-lg" />
                      </div>
                      <div>
                        <h3 className="font-outfit font-semibold text-charcoal flex items-center gap-2">
                          {area.name}
                          {area.highlight && (
                            <FaCheckCircle className="text-green-500 text-sm" />
                          )}
                        </h3>
                        <p className="text-slate text-sm mt-1">{area.description}</p>
                        {area.type !== 'pool' && area.type !== 'custom' && (
                          <span className="inline-block mt-2 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                            Available
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>

          {/* Note */}
          <AnimatedSection delay={0.3}>
            <div className="mt-8 text-center bg-ocean/5 rounded-xl p-6">
              <p className="text-slate">
                Don't see your area?{' '}
                <a
                  href={academyInfo.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan hover:text-cyan-dark font-medium"
                >
                  Contact us
                </a>{' '}
                — we may still be able to serve you.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};
