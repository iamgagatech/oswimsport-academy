import { programsData } from '../../data/programsData';
import { ProgramCard } from './ProgramCard';
import { AnimatedSection } from '../ui/AnimatedSection';

interface ProgramsGridProps {
  onProgramSelect?: (programId: string) => void;
}

export const ProgramsGrid = ({ onProgramSelect }: ProgramsGridProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {programsData.map((program, index) => (
        <AnimatedSection
          key={program.id}
          delay={index * 0.1}
          direction="up"
        >
          <ProgramCard
            program={program}
            onLearnMore={() => {
              if (onProgramSelect) {
                onProgramSelect(program.id);
              } else {
                // Scroll to the program detail section
                const element = document.getElementById(`program-${program.id}`);
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }
            }}
          />
        </AnimatedSection>
      ))}
    </div>
  );
};
