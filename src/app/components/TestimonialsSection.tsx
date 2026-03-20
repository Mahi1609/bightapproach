import { Star, Quote } from 'lucide-react';

export function TestimonialsSection() {
  // Placeholder testimonials - can be updated with real ones later
  const testimonials = [
    {
      name: "Student Name",
      role: "Placed at Tech Company",
      content: "Student testimonial will go here. Share their transformation story and how the program helped them land their dream job.",
      rating: 5,
      avatar: "https://ui-avatars.com/api/?name=Student+Name&background=3b82f6&color=fff"
    },
    {
      name: "Student Name",
      role: "Software Engineer",
      content: "Another student success story highlighting the comprehensive learning approach and real-world project experience.",
      rating: 5,
      avatar: "https://ui-avatars.com/api/?name=Student+Two&background=6366f1&color=fff"
    },
    {
      name: "Student Name",
      role: "AI/ML Engineer",
      content: "Testimonial emphasizing the unique multi-trainer model and how it helped build both technical and soft skills.",
      rating: 5,
      avatar: "https://ui-avatars.com/api/?name=Student+Three&background=8b5cf6&color=fff"
    }
  ];

  return (
    <section className="py-24 bg-slate-950 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Student Transformations
            </h2>
            <p className="text-xl text-slate-400">
              Real stories from students who became job-ready
            </p>
            <div className="inline-block px-4 py-2 bg-yellow-600/10 border border-yellow-500/30 rounded-lg">
              <p className="text-yellow-400 font-semibold">
                Add real testimonials when available
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="relative p-8 bg-white/5 border border-white/10 rounded-2xl hover:border-white/20 transition-all duration-300"
              >
                <Quote className="absolute top-6 right-6 w-12 h-12 text-blue-600/20" />
                
                <div className="relative space-y-6">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  <p className="text-slate-300 leading-relaxed">
                    "{testimonial.content}"
                  </p>

                  <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                    <img 
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <h4 className="font-semibold text-white">{testimonial.name}</h4>
                      <p className="text-sm text-slate-400">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
