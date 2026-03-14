import { Helmet } from 'react-helmet-async';
import { PageHeader } from '../components/layout/PageHeader';
import { SectionHeading } from '../components/ui/SectionHeading';
import { AnimatedSection } from '../components/ui/AnimatedSection';
import { WaveDivider } from '../components/ui/WaveDivider';
import { ProgramsGrid } from '../components/programs/ProgramsGrid';
import { ProgramDetailSection } from '../components/programs/ProgramDetailSection';
import { PackageComparison } from '../components/programs/PackageComparison';
import { ProgramCTA } from '../components/programs/ProgramCTA';
import { HomeClassHighlight } from '../components/programs/HomeClassHighlight';
import { programsData } from '../data/programsData';
import { reviewsData } from '../data/reviewsData';
import { seoData } from '../data/seoData';

// Map certain programs to relevant testimonials
const programTestimonials: Record<string, number> = {
  'kids-swimming': 0, // Omoshalewa Ibrahim - son floating from first class
  'adult-beginner': 5, // Mrs U - started and stopped, finally completed
  'private-sessions': 4, // Damilola Omoyiwola - phobia overcome, 4th class swimming
  'group-classes': 1, // Tolulope Folarin - family of 4
};

export const ProgramsPage = () => {
  return (
    <>
      <Helmet>
        <title>{seoData.programs.title}</title>
        <meta name="description" content={seoData.programs.description} />
        <meta name="keywords" content={seoData.programs.keywords} />
      </Helmet>

      <PageHeader
        title="Our Swimming Programs"
        subtitle="Structured lessons for every age, level, and goal"
        heroImage="/images/hero/hero-kids.jpg"
        breadcrumbs={[{ label: 'Programs' }]}
      />

      {/* Introduction Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-lg text-charcoal-light leading-relaxed">
                Whether you're a parent looking to give your child the gift of
                water confidence, an adult ready to finally learn how to swim, or
                a fitness enthusiast seeking a low-impact workout, Oswimsport
                Academy has a program designed for you. Led by Coach Olumide with
                15+ years of experience, every program is personalized, patient,
                and results-driven.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Programs Grid */}
      <WaveDivider color="fill-wave" />
      <section className="py-16 md:py-20 bg-wave">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <SectionHeading
              label="Our Programs"
              title="Swimming Programs for Everyone"
              subtitle="Choose the program that fits your goals and schedule"
            />
          </AnimatedSection>

          <div className="mt-12">
            <ProgramsGrid />
          </div>
        </div>
      </section>

      {/* Expanded Program Details */}
      <WaveDivider color="fill-white" flip />
      
      <section className="bg-white pt-8">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <SectionHeading
              label="Program Details"
              title="Explore Each Program"
              subtitle="Detailed information about what you'll learn and achieve"
            />
          </AnimatedSection>
        </div>
      </section>

      {programsData.map((program, index) => {
        // Skip private-home-lessons here as we'll render it separately with HomeClassHighlight
        if (program.id === 'private-home-lessons') return null;
        
        const testimonialIndex = programTestimonials[program.id];
        const testimonial = testimonialIndex !== undefined 
          ? reviewsData[testimonialIndex] 
          : undefined;

        return (
          <ProgramDetailSection
            key={program.id}
            program={program}
            index={index}
            testimonial={testimonial}
            showWaveDivider={index > 0}
          />
        );
      })}

      {/* Special Section for Home Lessons */}
      <WaveDivider color="fill-ocean" />
      <HomeClassHighlight />

      {/* Package Comparison */}
      <WaveDivider color="fill-white" flip />
      <PackageComparison />

      {/* CTA */}
      <ProgramCTA />
    </>
  );
};

export default ProgramsPage;
