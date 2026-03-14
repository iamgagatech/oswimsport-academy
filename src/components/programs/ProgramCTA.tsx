import { Link } from 'react-router-dom';
import { FiPhone, FiMessageCircle, FiCalendar } from 'react-icons/fi';
import { SectionHeading } from '../ui/SectionHeading';
import { AnimatedSection } from '../ui/AnimatedSection';
import { Button } from '../ui/Button';
import { academyInfo } from '../../data/academyInfo';

export const ProgramCTA = () => {
  return (
    <section className="py-16 md:py-24 bg-ocean relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <svg
          className="absolute top-0 left-0 w-full h-full"
          viewBox="0 0 1440 400"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M0,100 C360,200 720,0 1080,100 C1260,150 1380,50 1440,100 L1440,400 L0,400 Z"
            fill="white"
            opacity="0.1"
          />
          <path
            d="M0,200 C288,100 576,250 864,150 C1152,50 1440,200 1440,200 L1440,400 L0,400 Z"
            fill="white"
            opacity="0.05"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <AnimatedSection>
          <SectionHeading
            label="Ready to Start?"
            title="Not Sure Which Program Is Right for You?"
            subtitle="Coach Olumide is happy to discuss your goals and recommend the perfect program."
            theme="dark"
          />
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
            <a href={`tel:${academyInfo.phone.replace(/\s/g, '')}`}>
              <Button
                variant="white"
                size="lg"
                leftIcon={<FiPhone className="w-5 h-5" />}
              >
                Call: {academyInfo.phone}
              </Button>
            </a>

            <a
              href={academyInfo.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="amber"
                size="lg"
                leftIcon={<FiMessageCircle className="w-5 h-5" />}
              >
                WhatsApp Us
              </Button>
            </a>

            <Link to="/schedule">
              <Button
                variant="outline"
                size="lg"
                leftIcon={<FiCalendar className="w-5 h-5" />}
              >
                View Schedule
              </Button>
            </Link>
          </div>
        </AnimatedSection>

        {/* Trust indicators */}
        <AnimatedSection delay={0.4}>
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 mt-12 pt-8 border-t border-white/20">
            <div className="text-center">
              <p className="font-outfit font-bold text-3xl text-white mb-1">
                4.9★
              </p>
              <p className="text-sm text-white/70">Google Rating</p>
            </div>
            <div className="text-center">
              <p className="font-outfit font-bold text-3xl text-white mb-1">
                64+
              </p>
              <p className="text-sm text-white/70">Happy Students</p>
            </div>
            <div className="text-center">
              <p className="font-outfit font-bold text-3xl text-white mb-1">
                15+
              </p>
              <p className="text-sm text-white/70">Years Experience</p>
            </div>
            <div className="text-center">
              <p className="font-outfit font-bold text-3xl text-amber mb-1">
                8
              </p>
              <p className="text-sm text-white/70">Sessions to Swim</p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
