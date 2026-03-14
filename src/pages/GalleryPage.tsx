import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiArrowRight, FiMessageCircle } from 'react-icons/fi';
import { PageHeader } from '../components/layout/PageHeader';
import { SectionHeading } from '../components/ui/SectionHeading';
import { AnimatedSection } from '../components/ui/AnimatedSection';
import { Button } from '../components/ui/Button';
import { WaveDivider } from '../components/ui/WaveDivider';
import { GalleryFilterTabs } from '../components/gallery/GalleryFilterTabs';
import { GalleryGrid } from '../components/gallery/GalleryGrid';
import { GalleryLightbox } from '../components/gallery/GalleryLightbox';
import { galleryData } from '../data/galleryData';
import { seoData } from '../data/seoData';
import { academyInfo } from '../data/academyInfo';
import { GalleryImage } from '../types';

// Extended gallery data including program and facility images
const extendedGalleryData: GalleryImage[] = [
  ...galleryData,
  {
    id: 'program-kids',
    src: '/images/programs/program-kids.jpg',
    alt: 'Kids swimming program',
    category: 'kids',
    featured: true,
  },
  {
    id: 'program-adults',
    src: '/images/programs/program-adults.jpg',
    alt: 'Adult swimming lessons',
    category: 'adults',
    featured: true,
  },
  {
    id: 'program-private',
    src: '/images/programs/program-private.jpg',
    alt: 'Private 1-on-1 swimming session',
    category: 'coaching',
    featured: true,
  },
  {
    id: 'program-group',
    src: '/images/programs/program-group.jpg',
    alt: 'Group swimming class',
    category: 'group',
    featured: false,
  },
  {
    id: 'program-aquagym',
    src: '/images/programs/program-aquagym.jpg',
    alt: 'Aquagym fitness session',
    category: 'aquagym',
    featured: true,
  },
  {
    id: 'facility-pool',
    src: '/images/facilities/pool-overview.jpg',
    alt: 'Swimming pool overview',
    category: 'pool',
    featured: true,
  },
  {
    id: 'facility-lanes',
    src: '/images/facilities/pool-lanes.jpg',
    alt: 'Pool lanes ready for lessons',
    category: 'pool',
    featured: false,
  },
  {
    id: 'coach-teaching',
    src: '/images/coach/coach-olumide-teaching.jpg',
    alt: 'Coach Olumide teaching a student',
    category: 'coaching',
    featured: true,
  },
  {
    id: 'coach-kids',
    src: '/images/coach/coach-olumide-kids.jpg',
    alt: 'Coach Olumide with young swimmers',
    category: 'kids',
    featured: true,
  },
];

export const GalleryPage = () => {
  const [activeFilter, setActiveFilter] = useState<GalleryImage['category']>('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const filteredImages = useMemo(() => {
    if (activeFilter === 'all') {
      return extendedGalleryData;
    }
    return extendedGalleryData.filter((img) => img.category === activeFilter);
  }, [activeFilter]);

  const handleImageClick = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const handlePrevious = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? filteredImages.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentImageIndex((prev) =>
      prev === filteredImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <>
      <Helmet>
        <title>{seoData.gallery.title}</title>
        <meta name="description" content={seoData.gallery.description} />
        <meta name="keywords" content={seoData.gallery.keywords} />
      </Helmet>

      <PageHeader
        title="Gallery"
        subtitle="See the transformation in action"
        heroImage="/images/hero/hero-pool.jpg"
        breadcrumbs={[{ label: 'Gallery' }]}
      />

      {/* Gallery Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <SectionHeading
              label="Our Gallery"
              title="Splash Into Action"
              subtitle="Explore moments from our swimming lessons, coaching sessions, and academy life"
            />
          </AnimatedSection>

          {/* Filter Tabs */}
          <AnimatedSection delay={0.2}>
            <div className="mt-8 mb-12">
              <GalleryFilterTabs
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
              />
            </div>
          </AnimatedSection>

          {/* Image Count */}
          <AnimatedSection delay={0.3}>
            <p className="text-center text-slate text-sm mb-8">
              Showing {filteredImages.length} image{filteredImages.length !== 1 ? 's' : ''}
              {activeFilter !== 'all' && ` in "${activeFilter}"`}
            </p>
          </AnimatedSection>

          {/* Gallery Grid */}
          <GalleryGrid
            images={filteredImages}
            onImageClick={handleImageClick}
          />

          {/* No Results */}
          {filteredImages.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate text-lg">
                No images found in this category.
              </p>
              <button
                onClick={() => setActiveFilter('all')}
                className="mt-4 text-cyan hover:text-cyan-dark font-outfit font-semibold"
              >
                View all images
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <GalleryLightbox
        images={filteredImages}
        currentIndex={currentImageIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />

      {/* CTA Section */}
      <WaveDivider color="fill-wave" />
      <section className="py-16 md:py-20 bg-wave">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-outfit font-bold text-3xl md:text-4xl text-ocean mb-4">
                Inspired? Start Your Journey!
              </h2>
              <p className="text-charcoal-light mb-8">
                These could be photos of you or your children learning to swim!
                Book your first session today and become part of our Oswimsport
                family.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/schedule">
                  <Button
                    variant="amber"
                    size="lg"
                    rightIcon={<FiArrowRight />}
                  >
                    Book a Session
                  </Button>
                </Link>
                <a
                  href={academyInfo.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="primary"
                    size="lg"
                    leftIcon={<FiMessageCircle />}
                  >
                    WhatsApp Us
                  </Button>
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="py-8 bg-ocean text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-8 text-center">
            <div>
              <p className="font-outfit font-bold text-2xl">4.9★</p>
              <p className="text-sm text-white/70">Google Rating</p>
            </div>
            <div className="w-px h-10 bg-white/20 hidden sm:block" />
            <div>
              <p className="font-outfit font-bold text-2xl">64+</p>
              <p className="text-sm text-white/70">Happy Students</p>
            </div>
            <div className="w-px h-10 bg-white/20 hidden sm:block" />
            <div>
              <p className="font-outfit font-bold text-2xl">15+</p>
              <p className="text-sm text-white/70">Years Experience</p>
            </div>
            <div className="w-px h-10 bg-white/20 hidden sm:block" />
            <div>
              <p className="font-outfit font-bold text-2xl text-amber">8</p>
              <p className="text-sm text-white/70">Sessions to Swim</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default GalleryPage;
