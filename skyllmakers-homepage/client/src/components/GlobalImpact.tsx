import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { MapPin } from "lucide-react";

const stats = [
  { label: "Learners", value: 15000, suffix: "+" },
  { label: "Cohorts", value: 60, suffix: "+" },
  { label: "Hiring Partners", value: 120, suffix: "+" },
];

const locations = [
  { name: "North America", left: "20%", top: "30%", delay: 0 },
  { name: "Europe", left: "48%", top: "25%", delay: 0.2 },
  { name: "India", left: "65%", top: "40%", delay: 0.4 },
  { name: "Southeast Asia", left: "72%", top: "50%", delay: 0.6 },
  { name: "Middle East", left: "55%", top: "45%", delay: 0.8 },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 2000;
          const increment = value / (duration / 16);

          const timer = setInterval(() => {
            start += increment;
            if (start >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);

          return () => clearInterval(timer);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <div ref={ref} className="text-5xl md:text-6xl font-extrabold">
      {count.toLocaleString()}
      {suffix}
    </div>
  );
}

export default function GlobalImpact() {
  return (
    <section className="py-24 bg-gradient-to-b from-muted/30 to-background relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-ocean-radial opacity-10" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Global Learning Community
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Join thousands of learners across continents transforming their careers
          </p>
        </motion.div>

        {/* World Map Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto mb-20"
        >
          <div className="glass rounded-3xl p-8 md:p-12 border border-white/20">
            <div className="relative w-full aspect-[2/1] bg-gradient-to-br from-[var(--ocean-deep)]/20 to-[var(--cyan-electric)]/20 rounded-2xl overflow-hidden">
              {/* Simplified world map background */}
              <svg
                viewBox="0 0 1000 500"
                className="w-full h-full opacity-30"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M150,150 Q200,100 300,150 T500,150 Q600,100 700,150 T900,150 L900,350 Q800,300 700,350 T500,350 Q400,300 300,350 T100,350 Z"
                  fill="currentColor"
                  className="text-[var(--cyan-electric)]"
                />
              </svg>

              {/* Location pins */}
              {locations.map((location) => (
                <motion.div
                  key={location.name}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: location.delay }}
                  className="absolute"
                  style={{ left: location.left, top: location.top }}
                >
                  <div className="relative group">
                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: location.delay,
                      }}
                      className="w-4 h-4 bg-[var(--coral-warm)] rounded-full"
                    />
                    <div className="absolute top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                      <div className="glass px-3 py-1 rounded-lg text-xs font-semibold">
                        {location.name}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Animated Stats */}
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="glass rounded-3xl p-8 border border-white/20">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <div className="text-xl font-semibold text-foreground/70 mt-2">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
