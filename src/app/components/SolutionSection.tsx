import { Code2, Brain, Users, Rocket } from 'lucide-react';

export function SolutionSection() {
  const pillars = [
    {
      icon: Code2,
      title: "Technical Skills",
      description: "AI / Development",
      color: "from-blue-600 to-cyan-600"
    },
    {
      icon: Brain,
      title: "Aptitude & Logical Thinking",
      description: "Problem-solving mastery",
      color: "from-purple-600 to-pink-600"
    },
    {
      icon: Users,
      title: "Communication & Personality",
      description: "Interview confidence",
      color: "from-orange-600 to-red-600"
    },
    {
      icon: Rocket,
      title: "Real Projects & Execution",
      description: "Build real-world systems",
      color: "from-green-600 to-teal-600"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900 relative">
      {/* Big Idea Section */}
      <div className="container mx-auto px-6 mb-20">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            The Industry Doesn't Hire Skills in Parts
          </h2>
          <div className="space-y-4 text-lg text-slate-300">
            <p>Companies evaluate:</p>
            <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
              <div className="p-4 bg-white/5 border border-white/10 rounded-lg">Technical ability</div>
              <div className="p-4 bg-white/5 border border-white/10 rounded-lg">Problem-solving</div>
              <div className="p-4 bg-white/5 border border-white/10 rounded-lg">Communication</div>
              <div className="p-4 bg-white/5 border border-white/10 rounded-lg">Real-world experience</div>
            </div>
            <p className="text-2xl font-semibold text-blue-400 pt-4">
              You need all of them — together
            </p>
          </div>
        </div>
      </div>

      {/* System Section */}
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Our Job-Ready System
            </h2>
            <p className="text-xl text-slate-400">
              4 Pillars that work together
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <div 
                  key={index}
                  className="group relative p-8 bg-white/5 border border-white/10 rounded-2xl hover:border-white/20 transition-all duration-300"
                >
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${pillar.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{pillar.title}</h3>
                  <p className="text-slate-400">{pillar.description}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center pt-8">
            <p className="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
              This is what makes you job-ready
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
