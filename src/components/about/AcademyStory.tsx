import { AnimatedSection } from '../ui/AnimatedSection';
import { PlaceholderImg } from '../ui/PlaceholderImg';

export const AcademyStory = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Block 1: Image Right, Text Left */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <AnimatedSection direction="left">
            <div>
              <span className="font-caveat text-xl md:text-2xl text-amber mb-2 block">
                Our Story
              </span>
              <h2 className="font-outfit font-bold text-3xl md:text-4xl text-ocean mb-4">
                Born from a Passion for Water
              </h2>
              <div className="w-16 h-1 bg-cyan mb-6" />
              <p className="text-charcoal-light leading-relaxed mb-4">
                Oswimsport Academy was founded with a simple but powerful mission:
                to make swimming accessible, enjoyable, and safe for everyone in
                Lagos. What started as one coach's dedication to helping people
                overcome their fear of water has grown into the city's most trusted
                swimming school, serving the Lekki, Chevron, Ajah, and Ikoyi
                communities.
              </p>
              <p className="text-charcoal-light leading-relaxed">
                Based at the outdoor pool of Pelican International Hotel on Chevron
                Drive, Lekki, we've created a welcoming environment where hundreds
                of students — from toddlers to seniors — have discovered the joy
                and life-saving skill of swimming. Our academy stands as a testament
                to what can be achieved with dedication, patience, and a genuine
                love for teaching.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.2}>
            <div className="relative">
              <PlaceholderImg
                src="/images/facilities/pool-overview.jpg"
                alt="Oswimsport Academy pool at Pelican Hotel"
                aspectRatio="aspect-[4/3]"
                className="rounded-2xl shadow-xl"
              />
              {/* Decorative element */}
              <div className="absolute -bottom-4 -left-4 w-full h-full bg-cyan/10 rounded-2xl -z-10" />
            </div>
          </AnimatedSection>
        </div>

        {/* Block 2: Image Left, Text Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection direction="left" className="lg:order-2">
            <div>
              <h2 className="font-outfit font-bold text-3xl md:text-4xl text-ocean mb-4">
                More Than Just Lessons
              </h2>
              <div className="w-16 h-1 bg-cyan mb-6" />
              <p className="text-charcoal-light leading-relaxed mb-4">
                At Oswimsport, swimming isn't just a skill — it's a transformation.
                We've watched adults who were terrified of water learn to swim with
                confidence. We've seen children who once clung to the pool edge race
                across it with joy. We've trained students who went on to win medals
                at school competitions.
              </p>
              <p className="text-charcoal-light leading-relaxed mb-6">
                These transformations are what drive us every single day. Every
                lesson is an opportunity to change a life, to give someone the gift
                of water confidence, and to open up a world of possibilities — from
                beach vacations to fitness swimming to simply playing with family
                in the pool.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-wave rounded-lg p-4 text-center">
                  <p className="font-outfit font-bold text-2xl text-cyan">500+</p>
                  <p className="text-sm text-slate">Students Transformed</p>
                </div>
                <div className="bg-wave rounded-lg p-4 text-center">
                  <p className="font-outfit font-bold text-2xl text-cyan">15+</p>
                  <p className="text-sm text-slate">Years of Excellence</p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.2} className="lg:order-1">
            <div className="relative">
              <PlaceholderImg
                src="/images/coach/coach-olumide-group.jpg"
                alt="Coach Olumide with students"
                aspectRatio="aspect-[4/3]"
                className="rounded-2xl shadow-xl"
              />
              {/* Decorative element */}
              <div className="absolute -bottom-4 -right-4 w-full h-full bg-amber/10 rounded-2xl -z-10" />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};
