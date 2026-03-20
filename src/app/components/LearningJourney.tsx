import { BookOpen, Code, Wrench, Presentation, Trophy } from 'lucide-react';

export function LearningJourney() {
  const steps = [
    {
      icon: BookOpen,
      title: "Learn",
      description: "Master core concepts with expert trainers",
      step: "01"
    },
    {
      icon: Code,
      title: "Apply",
      description: "Practice with real coding challenges",
      step: "02"
    },
    {
      icon: Wrench,
      title: "Build",
      description: "Create real-world projects from scratch",
      step: "03"
    },
    {
      icon: Presentation,
      title: "Present",
      description: "Showcase your work with confidence",
      step: "04"
    },
    {
      icon: Trophy,
      title: "Get Ready",
      description: "Land your dream job",
      step: "05"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-indigo-600 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Your Learning Journey
            </h2>
            <p className="text-xl text-slate-400">
              A structured path from beginner to job-ready professional
            </p>
          </div>

          {/* Desktop View */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* Connection line */}
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 transform -translate-y-1/2"></div>
              
              <div className="grid grid-cols-5 gap-4 relative">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <div key={index} className="flex flex-col items-center">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center mb-6 relative z-10 border-4 border-slate-900">
                        <Icon className="w-10 h-10 text-white" />
                      </div>
                      <div className="text-center space-y-2">
                        <div className="text-blue-400 font-bold text-sm">STEP {step.step}</div>
                        <h3 className="text-xl font-bold text-white">{step.title}</h3>
                        <p className="text-slate-400 text-sm">{step.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile View */}
          <div className="lg:hidden space-y-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div 
                  key={index}
                  className="flex gap-6 items-start"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    {index < steps.length - 1 && (
                      <div className="w-1 h-16 bg-gradient-to-b from-blue-600 to-indigo-600 my-2"></div>
                    )}
                  </div>
                  <div className="flex-1 pt-2">
                    <div className="text-blue-400 font-bold text-sm mb-2">STEP {step.step}</div>
                    <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-slate-400">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <div className="inline-block p-6 bg-white/5 border border-white/10 rounded-2xl">
              <p className="text-lg text-slate-300">
                <span className="text-blue-400 font-semibold">Step-by-step progression</span> with structured learning at every stage
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
