import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiArrowRight, FiMessageCircle } from 'react-icons/fi';
import { PageHeader } from '../components/layout/PageHeader';
import { WaveDivider } from '../components/ui/WaveDivider';
import { SectionHeading } from '../components/ui/SectionHeading';
import { AnimatedSection } from '../components/ui/AnimatedSection';
import { Button } from '../components/ui/Button';
import { AcademyStory } from '../components/about/AcademyStory';
import { CoachFullProfile } from '../components/about/CoachFullProfile';
import { TeachingPhilosophy } from '../components/about/TeachingPhilosophy';
import { AchievementsSection } from '../components/about/AchievementsSection';
import { PoolFacility } from '../components/about/PoolFacility';
import { ValuesList } from '../components/about/ValuesList';
import { seoData } from '../data/seoData';
import { academyInfo } from '../data/academyInfo';

export const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>{seoData.about.title}</title>
        <meta name="description" content={seoData.about.description} />
        <meta name="keywords" content={seoData.about.keywords} />
      </Helmet>

      <PageHeader
        title="About Oswimsport Academy"
        subtitle="Lagos's most trusted swimming school since 2010"
        heroImage="/images/hero/hero-adult.jpg"
        breadcrumbs={[{ label: 'About' }]}
      />

      {/* Academy Story */}
      <AcademyStory />

      {/* Coach Full Profile */}
      <WaveDivider color="fill-wave" />
      <CoachFullProfile />

      {/* Teaching Philosophy */}
      <WaveDivider color="fill-white" flip />
      <TeachingPhilosophy />

      {/* Achievements */}
      <WaveDivider color="fill-ocean" />
      <AchievementsSection />

      {/* Pool Facility */}
      <WaveDivider color="fill-cloud" flip />
      <PoolFacility />

      {/* Values */}
      <WaveDivider color="fill-white" />
      <ValuesList />

      {/* Final CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-cyan to-ocean text-white">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto">
              <SectionHeading
                label="Start Your Journey"
                title="Ready to Learn with the Best?"
                subtitle="Join hundreds of students who have transformed their relationship with water through Oswimsport Academy"
                theme="dark"
              />

              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                <Link to="/schedule">
                  <Button
                    variant="amber"
                    size="lg"
                    rightIcon={<FiArrowRight />}
                  >
                    Book Your First Session
                  </Button>
                </Link>
                <a
                  href={academyInfo.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="white"
                    size="lg"
                    leftIcon={<FiMessageCircle />}
                  >
                    Chat on WhatsApp
                  </Button>
                </a>
              </div>

              <p className="mt-8 text-white/60 text-sm">
                📍 Located at {academyInfo.locatedIn}, {academyInfo.address.street}
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
