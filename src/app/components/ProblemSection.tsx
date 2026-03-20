import { AlertCircle, BookOpen, MessageSquare, TrendingDown } from 'lucide-react';

export function ProblemSection() {
  const problems = [
    {
      icon: BookOpen,
      text: "Learning coding but can't build real applications"
    },
    {
      icon: TrendingDown,
      text: "Preparing aptitude but lacking technical skills"
    },
    {
      icon: MessageSquare,
      text: "No confidence in interviews"
    },
    {
      icon: AlertCircle,
      text: "No structured roadmap"
    }
  ];

  return (
    <section className="py-24 bg-slate-950 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Why Most Students Stay Stuck
            </h2>
            <p className="text-xl text-slate-400">
              The traditional approach is broken
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {problems.map((problem, index) => {
              const Icon = problem.icon;
              return (
                <div 
                  key={index}
                  className="p-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all duration-300 text-left"
                >
                  <Icon className="w-8 h-8 text-red-400 mb-4" />
                  <p className="text-slate-200 text-lg">{problem.text}</p>
                </div>
              );
            })}
          </div>

          <div className="pt-8">
            <div className="inline-block px-6 py-3 bg-red-600/10 border border-red-500/30 rounded-lg">
              <p className="text-2xl font-semibold text-red-400">
                Because learning is fragmented
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
