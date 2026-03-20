import { GraduationCap, Lightbulb, MessageCircle, Award } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function TrainersSection() {
  const trainers = [
    {
      role: "AI & Project Expert",
      name: "Technical Mastery",
      description: "Deep expertise in AI, ML, and real-world project development",
      icon: GraduationCap,
      image: "https://images.unsplash.com/photo-1719400471588-575b23e27bd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwcHJvZmVzc2lvbmFsJTIwZGV2ZWxvcGVyfGVufDF8fHx8MTc3MzkwNTYxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "from-blue-600 to-cyan-600"
    },
    {
      role: "Aptitude & Logical Reasoning Expert",
      name: "Problem-Solving Coach",
      description: "Master trainer for aptitude, reasoning, and analytical skills",
      icon: Lightbulb,
      image: "https://images.unsplash.com/photo-1540058404349-2e5fabf32d75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBib290Y2FtcCUyMHN0dWRlbnRzJTIwbGVhcm5pbmd8ZW58MXx8fHwxNzczOTQ1NTM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "from-purple-600 to-pink-600"
    },
    {
      role: "Communication & Personality Coach",
      name: "Soft Skills Specialist",
      description: "Transform your communication and interview presence",
      icon: MessageCircle,
      image: "https://images.unsplash.com/photo-1582736317407-371893d9e146?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjBjb2xsYWJvcmF0aW9uJTIwdGVjaHxlbnwxfHx8fDE3NzQwMDYwNDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "from-orange-600 to-red-600"
    }
  ];

  return (
    <section className="py-24 bg-slate-950 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Learn from Specialized Trainers
            </h2>
            <p className="text-xl text-slate-400">
              Combined expertise — complete guidance
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {trainers.map((trainer, index) => {
              const Icon = trainer.icon;
              return (
                <div 
                  key={index}
                  className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-300"
                >
                  <div className="relative h-64 overflow-hidden">
                    <ImageWithFallback 
                      src={trainer.image}
                      alt={trainer.role}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent"></div>
                    
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r ${trainer.color} mb-3`}>
                        <Icon className="w-5 h-5 text-white" />
                        <span className="text-white font-semibold text-sm">{trainer.role}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6 space-y-3">
                    <h3 className="text-xl font-bold text-white">{trainer.name}</h3>
                    <p className="text-slate-400">{trainer.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 p-8 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 border border-blue-500/30 rounded-2xl text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Award className="w-8 h-8 text-blue-400" />
              <h3 className="text-2xl font-bold text-white">Multi-Trainer Model</h3>
            </div>
            <p className="text-lg text-slate-300">
              Unlike traditional institutes with one trainer, we bring you experts in each domain for comprehensive learning
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
