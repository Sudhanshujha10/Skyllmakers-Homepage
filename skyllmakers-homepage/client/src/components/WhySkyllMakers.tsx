import { motion } from "framer-motion";
import { Users, Rocket, FileCheck, Award, Handshake, HeartHandshake } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Live Instructor-Led Cohorts",
    description: "Learn with peers in real-time sessions guided by industry experts",
  },
  {
    icon: Rocket,
    title: "Real-World Projects",
    description: "Build portfolio-worthy projects that showcase your skills to employers",
  },
  {
    icon: FileCheck,
    title: "Resume + Interview Prep",
    description: "Get personalized career coaching to land your dream role",
  },
  {
    icon: Award,
    title: "Industry Certification",
    description: "Earn recognized certificates that validate your expertise",
  },
  {
    icon: Handshake,
    title: "Hiring Partner Network",
    description: "Direct access to 120+ companies actively hiring our graduates",
  },
  {
    icon: HeartHandshake,
    title: "Dedicated Career Coaches",
    description: "One-on-one mentorship to accelerate your career transition",
  },
];

export default function WhySkyllMakers() {
  return (
    <section className="py-24 bg-gradient-to-b from-muted/30 to-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[var(--cyan-electric)] rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[var(--ocean-deep)] rounded-full blur-3xl" />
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
            Why Choose SkyllMakers?
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            We don't just teach skills—we transform careers with comprehensive support at every step
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="glass rounded-3xl p-8 h-full hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-white/20">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--cyan-electric)] to-[var(--ocean-deep)] flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl font-extrabold mb-3">{feature.title}</h3>
                <p className="text-foreground/70 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
