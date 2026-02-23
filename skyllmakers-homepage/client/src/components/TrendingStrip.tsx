import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Flame, Clock, TrendingUp, Calendar } from "lucide-react";
import { useEffect, useRef } from "react";

const trendingCourses = [
  {
    title: "AI for Sales Leaders",
    badge: "NEW",
    duration: "8 weeks",
    level: "Intermediate",
    salary: "$95K - $140K",
    startDate: "Mar 15, 2026",
    color: "from-orange-500 to-red-500",
  },
  {
    title: "Generative AI Engineer Bootcamp",
    badge: "LIVE COHORT",
    duration: "12 weeks",
    level: "Advanced",
    salary: "$120K - $180K",
    startDate: "Mar 1, 2026",
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Data Analytics with GenAI",
    badge: "LAUNCHING SOON",
    duration: "10 weeks",
    level: "Beginner",
    salary: "$80K - $120K",
    startDate: "Mar 22, 2026",
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Cloud DevOps Accelerator",
    badge: "NEW",
    duration: "8 weeks",
    level: "Intermediate",
    salary: "$100K - $150K",
    startDate: "Mar 8, 2026",
    color: "from-green-500 to-teal-500",
  },
  {
    title: "MLOps in Production",
    badge: "LIVE COHORT",
    duration: "10 weeks",
    level: "Advanced",
    salary: "$130K - $190K",
    startDate: "Mar 5, 2026",
    color: "from-indigo-500 to-blue-500",
  },
];

export default function TrendingStrip() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollAmount = 0;
    const scrollSpeed = 0.5;

    const scroll = () => {
      scrollAmount += scrollSpeed;
      if (scrollAmount >= scrollContainer.scrollWidth / 2) {
        scrollAmount = 0;
      }
      scrollContainer.scrollLeft = scrollAmount;
    };

    const intervalId = setInterval(scroll, 20);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <section id="programs" className="py-8 bg-gradient-to-r from-[var(--coral-warm)] to-[var(--ocean-deep)] relative overflow-hidden">
      <div className="container">
        <div className="flex items-center gap-3 mb-6">
          <Flame className="w-6 h-6 text-white animate-pulse" />
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">
            New & Trending Programs — Enrollments Filling Fast
          </h2>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-hidden px-4 md:px-8"
        style={{ scrollBehavior: "auto" }}
      >
        {/* Duplicate courses for seamless loop */}
        {[...trendingCourses, ...trendingCourses].map((course, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-80 bg-white/95 backdrop-blur-sm rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
          >
            <div className="flex items-start justify-between mb-4">
              <Badge
                variant="secondary"
                className={`bg-gradient-to-r ${course.color} text-white border-0 font-bold px-3 py-1`}
              >
                {course.badge}
              </Badge>
              {course.badge === "LIVE COHORT" && (
                <div className="flex items-center gap-1 text-xs font-semibold text-red-600">
                  <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
                  LIVE
                </div>
              )}
            </div>

            <h3 className="text-xl font-extrabold text-foreground mb-4 line-clamp-2">
              {course.title}
            </h3>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-sm text-foreground/70">
                <Clock className="w-4 h-4" />
                <span>{course.duration}</span>
                <span className="mx-2">•</span>
                <span className="font-semibold">{course.level}</span>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="font-bold text-green-600">{course.salary}</span>
              </div>

              <div className="flex items-center gap-2 text-sm text-foreground/70">
                <Calendar className="w-4 h-4" />
                <span>Starts {course.startDate}</span>
              </div>
            </div>

            <Button className="w-full font-semibold bg-[var(--ocean-deep)] hover:bg-[var(--cyan-electric)] text-white rounded-xl">
              View Program
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}
