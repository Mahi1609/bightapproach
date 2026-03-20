import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { SolutionSection } from './components/SolutionSection';
import { ProgramsSection } from './components/ProgramsSection';
import { ProjectShowcase } from './components/ProjectShowcase';
import { TrainersSection } from './components/TrainersSection';
import { LearningJourney } from './components/LearningJourney';
import { TestimonialsSection } from './components/TestimonialsSection';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <ProgramsSection />
      <ProjectShowcase />
      <TrainersSection />
      <LearningJourney />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
}
