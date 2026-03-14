import { Link } from 'react-router-dom';
import { FiCheck, FiClock, FiUsers, FiAward, FiArrowRight } from 'react-icons/fi';
import { Program, Review } from '../../types';
import { PlaceholderImg } from '../ui/PlaceholderImg';
import { AnimatedSection } from '../ui/AnimatedSection';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { WaveDivider } from '../ui/WaveDivider';
import { cn } from '../../utils/cn';

interface ProgramDetailSectionProps {
  program: Program;
  index: number;
  testimonial?: Review;
  showWaveDivider?: boolean;
}

export const ProgramDetailSection = ({
  program,
  index,
  testimonial,
  showWaveDivider = true,
}: ProgramDetailSectionProps) => {
  const isEven = index % 2 === 0;

  const getDetailedDescription = (programId: string): string => {
    const descriptions: Record<string, string> = {
      'kids-swimming': `Give your child the life-saving skill of swimming in a fun, safe, and encouraging environment. Our kids program focuses on building early water confidence, teaching fundamental strokes, and developing water safety awareness. Coach Olumide's gentle yet firm approach ensures children enjoy every moment while making real progress. Many parents report their kids swimming independently within the first few sessions.`,
      'teen-swimming': `Our Teen Swimming program bridges the gap between children's lessons and adult training. Teenagers receive structured coaching that focuses on proper stroke technique, endurance building, and swimming fitness. Whether your teen is a complete beginner or looking to refine their skills, Coach Olumide provides the guidance needed to become a confident, competent swimmer.`,
      'adult-beginner': `You are never too old to learn to swim. Our Adult Beginner program is specifically designed for adults who have little to no swimming experience — including those with deep-seated water fears. Coach Olumide has helped hundreds of adults go from terrified to confident, often making breakthrough progress in the very first session. This is our signature program with the highest success rate.`,
      'adult-advanced': `Already know how to swim but want to improve? Our Adult Advanced program focuses on stroke correction, technique refinement, and swimming fitness. Whether you want to swim more efficiently, prepare for a triathlon, or simply enjoy swimming as exercise, Coach Olumide provides expert guidance to take your swimming to the next level.`,
      'private-sessions': `The fastest path to swimming confidence. Private 1-on-1 sessions with Coach Olumide give you his complete, undivided attention. Every minute is focused on your specific needs, fears, and goals. This premium offering delivers the fastest results and is ideal for anyone who wants maximum personalization or prefers a completely private learning environment.`,
      'group-classes': `Learn to swim in a supportive group environment. Our Group Classes bring together 3-6 students of similar skill levels for structured lessons. Group learning adds a social element to swimming, creates motivation through peer support, and offers excellent value. Perfect for families, friends, colleagues, or church groups who want to learn together.`,
      'aquagym': `Aquagym is a low-impact, high-benefit water fitness program perfect for adults seeking a joint-friendly workout. The water provides natural resistance for muscle toning while reducing stress on joints. Our Aquagym sessions improve cardiovascular health, aid weight management, increase flexibility, and provide a refreshing alternative to traditional gym workouts. No swimming skills required.`,
      'private-home-lessons': `The luxury of learning in your own pool. Coach Olumide brings the full Oswimsport experience directly to your home across Lekki, Ikoyi, Ajah, Chevron, and Sangotedo. Enjoy maximum privacy, zero travel time, flexible scheduling, and the comfort of your familiar environment. Ideal for families, busy professionals, or anyone who prefers learning at home.`,
    };
    return descriptions[programId] || program.fullDescription;
  };

  const getLearningPoints = (programId: string): string[] => {
    const points: Record<string, string[]> = {
      'kids-swimming': [
        'Water confidence & comfort',
        'Floating & gliding',
        'Freestyle (front crawl)',
        'Backstroke basics',
        'Treading water',
        'Pool safety rules',
      ],
      'teen-swimming': [
        'All major strokes',
        'Breathing techniques',
        'Endurance building',
        'Diving basics',
        'Competitive technique intro',
        'Water safety certification',
      ],
      'adult-beginner': [
        'Overcoming water anxiety',
        'Basic water skills',
        'Floating and breathing',
        'Freestyle and backstroke',
        'Treading water and safety',
        'Building confidence and independence',
      ],
      'adult-advanced': [
        'Stroke technique analysis',
        'Efficiency improvement',
        'Butterfly and breaststroke',
        'Flip turns and starts',
        'Endurance training',
        'Fitness swimming programs',
      ],
      'private-sessions': [
        'Customized curriculum',
        'Accelerated progress',
        'Fear overcoming (any level)',
        'Stroke mastery',
        'Flexible scheduling',
        'Any goal, any level',
      ],
      'group-classes': [
        'Peer motivation',
        'Social learning environment',
        'Structured curriculum',
        'Team activities',
        'Cost-effective learning',
        'Fun group dynamics',
      ],
      'aquagym': [
        'Low-impact cardio workout',
        'Muscle toning',
        'Weight management',
        'Joint-friendly exercise',
        'Improved flexibility',
        'Stress relief',
      ],
      'private-home-lessons': [
        'Learn in your own pool',
        'Complete privacy',
        'Family sessions available',
        'Zero travel time',
        'Flexible scheduling',
        'Personalized coaching',
      ],
    };
    return points[programId] || program.features.slice(0, 6);
  };

  return (
    <>
      {showWaveDivider && index > 0 && (
        <WaveDivider
          color={index % 2 === 0 ? 'fill-white' : 'fill-cloud'}
          flip
        />
      )}

      <section
        id={`program-${program.id}`}
        className={cn(
          'py-16 md:py-20',
          index % 2 === 0 ? 'bg-white' : 'bg-cloud'
        )}
      >
        <div className="container mx-auto px-4">
          <div
            className={cn(
              'grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center',
              !isEven && 'lg:flex-row-reverse'
            )}
          >
            {/* Image */}
            <AnimatedSection
              direction={isEven ? 'left' : 'right'}
              className={cn(!isEven && 'lg:order-2')}
            >
              <div className="relative">
                <PlaceholderImg
                  src={program.image}
                  alt={program.name}
                  aspectRatio="aspect-[4/3]"
                  className="rounded-2xl shadow-xl"
                />

                {/* Floating badges */}
                <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 bg-white rounded-xl shadow-lg p-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-cyan/10 flex items-center justify-center">
                    <FiClock className="w-6 h-6 text-cyan" />
                  </div>
                  <div>
                    <p className="text-xs text-slate">Duration</p>
                    <p className="font-outfit font-semibold text-ocean">
                      {program.sessionsRange}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Content */}
            <AnimatedSection
              direction={isEven ? 'right' : 'left'}
              delay={0.2}
              className={cn(!isEven && 'lg:order-1')}
            >
              <div>
                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {program.badges.map((badge, i) => (
                    <Badge key={i} variant="primary" size="md">
                      {badge}
                    </Badge>
                  ))}
                </div>

                {/* Title */}
                <h2 className="font-outfit font-bold text-3xl md:text-4xl text-ocean mb-2">
                  {program.name}
                </h2>

                {/* Meta info */}
                <div className="flex flex-wrap gap-4 mb-6 text-sm text-slate">
                  <span className="flex items-center gap-1">
                    <FiUsers className="w-4 h-4" />
                    {program.ageGroup}
                  </span>
                  <span className="flex items-center gap-1">
                    <FiAward className="w-4 h-4" />
                    {program.level}
                  </span>
                </div>

                {/* Description */}
                <p className="text-charcoal-light leading-relaxed mb-6">
                  {getDetailedDescription(program.id)}
                </p>

                {/* Learning Points */}
                <div className="mb-6">
                  <h4 className="font-outfit font-semibold text-ocean mb-3">
                    What You'll Learn:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {getLearningPoints(program.id).map((point, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-sm text-charcoal-light"
                      >
                        <FiCheck className="w-4 h-4 text-success flex-shrink-0" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Testimonial Quote */}
                {testimonial && (
                  <blockquote className="border-l-4 border-amber pl-4 py-2 mb-6 bg-amber/5 rounded-r-lg">
                    <p className="text-charcoal italic text-sm mb-2">
                      "{testimonial.text}"
                    </p>
                    <cite className="text-ocean font-outfit font-semibold text-sm not-italic">
                      — {testimonial.name}
                    </cite>
                  </blockquote>
                )}

                {/* CTA */}
                <Link to="/schedule">
                  <Button variant="amber" size="lg" rightIcon={<FiArrowRight />}>
                    Enroll Now
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
};
