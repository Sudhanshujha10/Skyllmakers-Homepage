import { motion } from "framer-motion";
import { Calendar, Clock, Users, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export default function UpcomingWebinars() {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 32,
    seconds: 45,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-gradient-to-b from-muted/30 to-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="gradient-ocean rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <Video className="w-8 h-8" />
                <Badge className="bg-white/20 text-white border-0 font-bold px-4 py-1">
                  FREE MASTERCLASS
                </Badge>
              </div>

              <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
                Free Live Masterclass This Weekend
              </h2>

              <p className="text-xl mb-8 opacity-90">
                "Building Your First AI Agent: From Zero to Production in 90 Minutes"
              </p>

              {/* Countdown Timer */}
              <div className="grid grid-cols-4 gap-4 mb-8">
                {[
                  { label: "Days", value: timeLeft.days },
                  { label: "Hours", value: timeLeft.hours },
                  { label: "Minutes", value: timeLeft.minutes },
                  { label: "Seconds", value: timeLeft.seconds },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="glass rounded-2xl p-4 text-center border border-white/20"
                  >
                    <div className="text-3xl md:text-4xl font-extrabold mb-1">
                      {String(item.value).padStart(2, "0")}
                    </div>
                    <div className="text-xs md:text-sm opacity-80">{item.label}</div>
                  </div>
                ))}
              </div>

              {/* Event Details */}
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5" />
                  <div>
                    <div className="text-sm opacity-80">Date</div>
                    <div className="font-bold">Feb 9, 2026</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5" />
                  <div>
                    <div className="text-sm opacity-80">Time</div>
                    <div className="font-bold">10:00 AM EST</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5" />
                  <div>
                    <div className="text-sm opacity-80">Seats</div>
                    <div className="font-bold">247 left</div>
                  </div>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full md:w-auto bg-white text-[var(--ocean-deep)] hover:bg-white/90 font-bold text-lg px-8 py-6 rounded-xl"
              >
                Save My Seat — It's Free
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full text-xs ${className}`}>
      {children}
    </span>
  );
}
