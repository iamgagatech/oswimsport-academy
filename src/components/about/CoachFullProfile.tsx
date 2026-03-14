import { Link } from 'react-router-dom';
import { FiCheck, FiArrowRight, FiStar } from 'react-icons/fi';
import { AnimatedSection } from '../ui/AnimatedSection';
import { PlaceholderImg } from '../ui/PlaceholderImg';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { coachData } from '../../data/coachData';

const credentials = [
  'Certified Swimming Instructor',
  '15+ Years Professional Experience',
  '500+ Students Successfully Trained',
  'Specialist: Adult Fear Overcoming',
  'Kids & Special Needs Expertise',
  'Aquagym Certified Instructor',
  'Water Safety & Survival Expert',
  'Private Home Class Specialist',
];

// Mini testimonials that mention Coach Olumide specifically
const miniTestimonials = [
  {
    text: "Coach Olumide was very friendly, yet firm. He understood my fears and devised ways of helping me overcome them.",
    name: "Ese Henry-Duru",
  },
  {
    text: "Olumide was respectful, patient, understanding and calm. In less than 8 classes, I learnt how to swim.",
    name: "Mo Jo",
  },
  {
    text: "Coach Olumide is a great coach. He gives the right push and knows when to soft pedal.",
    name: "'Lolade Shakioye",
  },
];

export const CoachFullProfile = () => {
  return (
    <section className="py-16 md:py-24 bg-wave">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Portrait */}
          <AnimatedSection direction="left">
            <div className="relative sticky top-24">
              {/* Decorative wave element behind */}
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-cyan/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-amber/20 rounded-full blur-2xl" />

              <PlaceholderImg
                src={coachData.image}
                alt={coachData.name}
                aspectRatio="aspect-[3/4]"
                className="rounded-2xl shadow-2xl relative z-10"
              />

              {/* Floating rating card */}
              <div className="absolute -bottom-4 -right-4 md:bottom-8 md:-right-8 bg-white rounded-xl shadow-xl p-4 z-20">
                <div className="flex items-center gap-2 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      className="w-5 h-5 text-amber fill-amber"
                    />
                  ))}
                </div>
                <p className="font-outfit font-bold text-ocean">
                  4.9/5 Rating
                </p>
                <p className="text-xs text-slate">64 Google Reviews</p>
              </div>
            </div>
          </AnimatedSection>

          {/* Content */}
          <AnimatedSection direction="right" delay={0.2}>
            <div>
              <span className="font-caveat text-xl md:text-2xl text-amber mb-2 block">
                The Coach Behind the Magic
              </span>

              <h2 className="font-outfit font-bold text-3xl md:text-4xl lg:text-5xl text-ocean mb-2">
                {coachData.name}
              </h2>

              <p className="text-lg text-slate mb-4">{coachData.title}</p>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                <Badge variant="primary" size="md">15+ Years</Badge>
                <Badge variant="secondary" size="md">500+ Students</Badge>
                <Badge variant="amber" size="md">4.9★ Rating</Badge>
              </div>

              {/* Full Bio */}
              <div className="space-y-4 mb-8 text-charcoal-light leading-relaxed">
                <p>
                  {coachData.bio[0]}
                </p>
                <p>
                  {coachData.bio[1]}
                </p>
                <p>
                  What truly distinguishes Coach Olumide is his approach to teaching.
                  He possesses an uncanny ability to read each student, understanding
                  their fears, motivations, and learning style within minutes. His
                  lessons are never one-size-fits-all — each session is tailored to
                  the individual in front of him.
                </p>
                <p>
                  Reviews consistently highlight his patience (mentioned in nearly
                  every review), his professionalism, his punctuality, his flexibility
                  with scheduling, and his unique combination of firmness and
                  gentleness. He creates an environment where students feel safe to
                  fail, learn, and ultimately succeed.
                </p>
              </div>

              {/* Credentials Grid */}
              <div className="bg-white rounded-xl p-6 mb-8">
                <h4 className="font-outfit font-semibold text-ocean mb-4">
                  Credentials & Expertise
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {credentials.map((credential, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 text-sm text-charcoal"
                    >
                      <FiCheck className="w-4 h-4 text-success flex-shrink-0" />
                      <span>{credential}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Teaching Philosophy Quote */}
              <blockquote className="border-l-4 border-amber bg-white rounded-r-xl p-6 mb-8">
                <p className="text-charcoal italic text-lg mb-4 leading-relaxed">
                  "{coachData.quote}"
                </p>
                <cite className="flex items-center gap-2 text-ocean font-outfit font-semibold not-italic">
                  <span className="w-8 h-[2px] bg-amber" />
                  Coach Olumide
                </cite>
              </blockquote>

              {/* CTA */}
              <Link to="/schedule">
                <Button variant="amber" size="lg" rightIcon={<FiArrowRight />}>
                  Train With Coach Olumide
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>

        {/* Mini Testimonials Row */}
        <AnimatedSection delay={0.4}>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {miniTestimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      className="w-4 h-4 text-amber fill-amber"
                    />
                  ))}
                </div>
                <p className="text-charcoal-light text-sm italic mb-3">
                  "{testimonial.text}"
                </p>
                <p className="font-outfit font-semibold text-ocean text-sm">
                  — {testimonial.name}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
