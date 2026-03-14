import { motion, AnimatePresence } from 'framer-motion';
import { FiEye } from 'react-icons/fi';
import { GalleryImage } from '../../types';
import { PlaceholderImg } from '../ui/PlaceholderImg';

interface GalleryGridProps {
  images: GalleryImage[];
  onImageClick: (index: number) => void;
}

export const GalleryGrid = ({ images, onImageClick }: GalleryGridProps) => {
  return (
    <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
      <AnimatePresence mode="popLayout">
        {images.map((image, index) => (
          <motion.div
            key={image.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="break-inside-avoid"
          >
            <div
              onClick={() => onImageClick(index)}
              className="group relative rounded-xl overflow-hidden cursor-pointer"
            >
              <PlaceholderImg
                src={image.src}
                alt={image.alt}
                aspectRatio="aspect-square"
                className="transition-transform duration-500 group-hover:scale-105"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-ocean/80 via-ocean/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-2">
                    <FiEye className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-white text-sm font-outfit px-4 line-clamp-2">
                    {image.alt}
                  </p>
                </div>
              </div>

              {/* Category Badge */}
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-outfit font-medium text-ocean capitalize">
                {image.category}
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
