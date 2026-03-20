import { Check, Clock, Target, ArrowRight } from 'lucide-react';

export function ProgramsSection() {
  const programs = [
    {
      title: "Job-Ready Tech Bootcamp",
      status: "Available Now",
      statusColor: "bg-green-600",
      features: [
        "6-week structured program",
        "Real-world projects",
        "Placement preparation",
        "All 4 pillars covered",
        "Expert mentorship"
      ],
      highlighted: true
    },
    {
      title: "AI & Development Track",
      status: "Coming Soon",
      statusColor: "bg-blue-600",
      features: [
        "Deep technical training",
        "Advanced AI concepts",
        "Machine learning projects",
        "Industry best practices"
      ],
      highlighted: false
    },
    {
      title: "Placement Preparation Track",
      status: "Coming Soon",
      statusColor: "bg-blue-600",
      features: [
        "Aptitude mastery",
        "Interview preparation",
        "Resume building",
        "Mock interviews"
      ],
      highlighted: false
    }
  ];

  return (
    <section className="py-24 bg-slate-950 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Our Programs
            </h2>
            <p className="text-xl text-slate-400">
              Choose your path to success
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <div 
                key={index}
                className={`relative p-8 rounded-2xl border transition-all duration-300 ${
                  program.highlighted 
                    ? 'bg-gradient-to-b from-blue-600/10 to-indigo-600/10 border-blue-500/50 shadow-lg shadow-blue-500/20' 
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                {program.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <span className={`inline-block px-3 py-1 ${program.statusColor} text-white text-sm rounded-full mb-4`}>
                      {program.status}
                    </span>
                    <h3 className="text-2xl font-bold text-white">{program.title}</h3>
                  </div>

                  <ul className="space-y-3">
                    {program.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 group ${
                    program.highlighted
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                  }`}>
                    {program.status === "Available Now" ? "Enroll Now" : "Join Waitlist"}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
