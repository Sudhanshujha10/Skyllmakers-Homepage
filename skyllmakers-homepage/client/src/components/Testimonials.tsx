import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "AI Consultant",
    country: "India 🇮🇳",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    quote: "I switched from sales ops to AI consultant in 10 weeks. The live cohort format and real-world projects made all the difference.",
    company: "Accenture",
  },
  {
    name: "Sarah Mitchell",
    role: "Data Analyst",
    country: "UK 🇬🇧",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    quote: "SkyllMakers helped me crack analytics interviews at global firms. The career coaching and interview prep were invaluable.",
    company: "Deloitte",
  },
  {
    name: "Miguel Rodriguez",
    role: "GenAI Engineer",
    country: "USA 🇺🇸",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    quote: "The live GenAI labs were insane value. I built 5 production-ready projects that landed me multiple job offers.",
    company: "Google",
  },
  {
    name: "Priya Patel",
    role: "Cloud Engineer",
    country: "Singapore 🇸🇬",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    quote: "From zero cloud knowledge to AWS certified in 8 weeks. The instructors were industry veterans who really cared.",
    company: "Amazon",
  },
];

const companies = [
  { name: "Google", logo: "https://cdn.cdnlogo.com/logos/g/35/google-icon.svg" },
  { name: "Amazon", logo: "https://cdn.cdnlogo.com/logos/a/19/amazon.svg" },
  { name: "Deloitte", logo: "https://cdn.cdnlogo.com/logos/d/83/deloitte.svg" },
  { name: "Accenture", logo: "https://cdn.cdnlogo.com/logos/a/71/accenture.svg" },
  { name: "Salesforce", logo: "https://cdn.cdnlogo.com/logos/s/75/salesforce.svg" },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-background to-muted/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--sky-bright)] rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--coral-warm)] rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Learners From 42+ Countries Are Upskilling with SkyllMakers
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Real stories from professionals who transformed their careers
          </p>
        </motion.div>

        {/* Testimonial Slider */}
        <div className="max-w-5xl mx-auto mb-20">
          <div className="relative">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="glass rounded-3xl p-8 md:p-12 border border-white/20"
            >
              <Quote className="w-12 h-12 text-[var(--cyan-electric)] mb-6" />

              <p className="text-2xl md:text-3xl font-semibold mb-8 leading-relaxed">
                "{testimonials[currentIndex].quote}"
              </p>

              <div className="flex items-center gap-6">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-[var(--cyan-electric)]"
                />
                <div>
                  <div className="font-extrabold text-xl">
                    {testimonials[currentIndex].name}
                  </div>
                  <div className="text-foreground/70">
                    {testimonials[currentIndex].role} at {testimonials[currentIndex].company}
                  </div>
                  <div className="text-sm text-foreground/60">
                    {testimonials[currentIndex].country}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Navigation Buttons */}
            <div className="flex justify-center gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prevTestimonial}
                className="rounded-full w-12 h-12"
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={nextTestimonial}
                className="rounded-full w-12 h-12"
              >
                <ChevronRight className="w-6 h-6" />
              </Button>
            </div>

            {/* Dots indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-[var(--cyan-electric)] w-8"
                      : "bg-border"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Company Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm font-semibold text-foreground/60 mb-8 uppercase tracking-wider">
            Our Graduates Work At
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16">
            {companies.map((company) => (
              <div
                key={company.name}
                className="grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100"
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  className="h-8 md:h-10 w-auto"
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
