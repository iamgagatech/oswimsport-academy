import { GalleryImage } from '../../types';
import { cn } from '../../utils/cn';

type FilterCategory = GalleryImage['category'];

interface GalleryFilterTabsProps {
  activeFilter: FilterCategory;
  onFilterChange: (filter: FilterCategory) => void;
}

const filters: { value: FilterCategory; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'coaching', label: 'Coaching' },
  { value: 'kids', label: 'Kids' },
  { value: 'adults', label: 'Adults' },
  { value: 'pool', label: 'Pool & Facility' },
  { value: 'aquagym', label: 'Aquagym' },
  { value: 'group', label: 'Group Classes' },
];

export const GalleryFilterTabs = ({
  activeFilter,
  onFilterChange,
}: GalleryFilterTabsProps) => {
  return (
    <div className="flex flex-wrap justify-center gap-2 md:gap-3">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
          className={cn(
            'px-4 md:px-6 py-2 md:py-2.5 rounded-full font-outfit font-medium text-sm transition-all duration-300',
            activeFilter === filter.value
              ? 'bg-cyan text-white shadow-lg shadow-cyan/30'
              : 'bg-white text-charcoal border border-cloud-dark hover:border-cyan hover:text-cyan'
          )}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
};
