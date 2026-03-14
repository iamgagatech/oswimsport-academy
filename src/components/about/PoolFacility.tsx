import { FiCheck, FiMapPin } from 'react-icons/fi';
import { SectionHeading } from '../ui/SectionHeading';
import { AnimatedSection } from '../ui/AnimatedSection';
import { PlaceholderImg } from '../ui/PlaceholderImg';
import { academyInfo } from '../../data/academyInfo';

const facilityFeatures = [
  'Clean, chlorinated pool',
  'Standard depth (suitable for all levels)',
  'Poolside area for parents/observers',
  'Changing rooms available',
  'Free parking',
  'Security within the hotel estate',
  'Well-maintained facilities',
  'Professional pool management',
];

export const PoolFacility = () => {
  return (
    <section className="py-16 md:py-24 bg-cloud">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <SectionHeading
            label="Our Facility"
            title="Where the Magic Happens"
            subtitle="A safe, clean, and professional environment for learning"
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-12">
          {/* Content */}
          <AnimatedSection direction="left">
            <div>
              <p className="text-charcoal-light leading-relaxed mb-6">
                Our primary training facility is the well-maintained outdoor
                swimming pool at <strong className="text-ocean">{academyInfo.locatedIn}</strong>,
                located in the serene Chevy View Estate on Chevron Drive, Lekki.
                The pool offers a clean, standard-sized environment perfect for
                structured lessons.
              </p>

              <p className="text-charcoal-light leading-relaxed mb-6">
                The facility provides everything needed for a comfortable and
                productive learning experience — from changing rooms to a relaxing
                poolside area where parents can observe their children's progress.
              </p>

              {/* Features Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {facilityFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-sm text-charcoal"
                  >
                    <FiCheck className="w-4 h-4 text-success flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              {/* Home Lessons Note */}
              <div className="bg-amber/10 border-l-4 border-amber rounded-r-lg p-4">
                <p className="text-sm text-charcoal">
                  <strong className="text-ocean">Private Home Lessons Available:</strong>{' '}
                  We also offer lessons at your own pool across Lekki, Ikoyi, Ajah,
                  Chevron, and Sangotedo.
                </p>
              </div>
            </div>
          </AnimatedSection>

          {/* Image */}
          <AnimatedSection direction="right" delay={0.2}>
            <div className="relative">
              <PlaceholderImg
                src="/images/facilities/pool-lanes.jpg"
                alt="Training pool at Pelican International Hotel"
                aspectRatio="aspect-[4/3]"
                className="rounded-2xl shadow-xl"
              />

              {/* Caption */}
              <div className="absolute -bottom-4 left-4 right-4 md:left-6 md:right-6 bg-white rounded-lg shadow-lg p-4">
                <div className="flex items-center gap-2 text-ocean">
                  <FiMapPin className="w-5 h-5 text-cyan" />
                  <span className="font-outfit font-semibold text-sm">
                    Training pool at {academyInfo.locatedIn}, Lekki
                  </span>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};
