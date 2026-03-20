import { ArrowRight, Calendar, Users } from 'lucide-react';

export function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950 relative overflow-hidden">
      {/* Animated background effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-600/20 to-indigo-600/20 border border-blue-500/30 rounded-3xl p-12 md:p-16 text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Start Your Journey to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Job-Readiness</span>
              </h2>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                Don't just learn — become completely ready to land your dream tech job
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="group px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all duration-200 flex items-center gap-3 shadow-lg shadow-blue-600/50">
                <Users className="w-5 h-5" />
                Join Upcoming Batch
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="group px-8 py-4 bg-white text-slate-900 hover:bg-slate-100 rounded-lg font-semibold transition-all duration-200 flex items-center gap-3">
                <Calendar className="w-5 h-5" />
                Register for Free Session
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-6 pt-8">
              <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
                <div className="text-3xl font-bold text-blue-400 mb-2">6 Weeks</div>
                <p className="text-slate-300">Structured Program</p>
              </div>
              <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
                <div className="text-3xl font-bold text-blue-400 mb-2">4 Pillars</div>
                <p className="text-slate-300">Complete Training</p>
              </div>
              <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
                <div className="text-3xl font-bold text-blue-400 mb-2">100%</div>
                <p className="text-slate-300">Job-Ready Focus</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
