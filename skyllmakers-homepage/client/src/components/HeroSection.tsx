import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Globe, Briefcase, GraduationCap } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const heroImages = [
  "https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663377941049/zHXKRJsrJoeUdBoz.jpg?Expires=1803414321&Signature=g99NMfkwCpsNhIFMMakZmwpq74OAYohVpQVsqu-LfsJI6Ao2Vh0Xrh4ctHI4-4K129vfOVgVGz9~P44whs-1D3DFjbxHfVeHpoC3gqtjUugVAfC6Bsy4nCbt9HIhpM9yVdTbz87yav2o~-DXuJ~HIRtYCU2vpbAKP9A2ccKJBiI1qXkC2ewFk8HDbbrmFeuWN1duRyfeH22yLNPKwttppDnb7TzPjyIzogvKcJrjDelCITxm7f2XRYvKvMvp5OBSQc7S1L4NT02HFSkunLEg2d8t87~ddF6rDHeS31q1nbZNrnAIZtTnFtJg1gBQRwquIHlYhrYK~ZAysXgHESftxQ__&Key-Pair-Id=K2HSFNDJXOU9YS",
  "https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663377941049/DzGAgygNMpbTvOhZ.jpg?Expires=1803414323&Signature=SmLO8eVB3hIVPZryayX0iTgaR5YbfOsbsN83V3kTK1SzY0RZp-D~Ddo90CXZVgy2aqqAHXhc8tMKbTMD8vILXu~48nxxiDUDcgxXVA6TjMIiCZv7-im4PfBazFX9CaIcHu9un1rdJonbT2RR0xVvLEbM2FJNdk1gSf7uP~MzDhu5aFn~tMDRB98p~7MUAo132~R7AYMTg7OX2OrlTSrXdwqEO1nvNQV8G-i1PmZrY90A25BKUy9rXF~xRIVVsdaQzuE8~c27n0VHsKFTJHAl1jBVysnyhzUSm~jsNki8VqyGMt4kdS1RUNocGj4fC310d7ozDzDPFqAyhcPzii7WYQ__&Key-Pair-Id=K2HSFNDJXOU9YS",
  "https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663377941049/WUIfqObIkuaEpiGJ.jpg?Expires=1803414325&Signature=IHcFgmt8VLpC8If~D82pz0wYn5XAiiQBFSiUUILwLaMndKVeNvCMiWfoDsWTiKGt8R5fH7svdxzYPHKMsTrRyLvsHPhUSp1RBGjjg0V6mdFY~qfLmlkClQ0PHbgPHR6YMtZZ8xaBy6VmvDsgeUWfV0jA5dMRy7Up-GzqXxX5S0PxBbItTVE9aGC0SuvYWS9Npap70qRYp0WLPpyfEl2cfyQn5UbuCxo-CZxlDDT~g4D-bquxHbJ9IGXE6e81z5U8npSDtCWNf~4Zyyf6RYwz-XFIaefzfRNEQQ~UxjezhSesTNh0s15yvbrPUQg0nYvP8C6GlQo-dZnZOyyfFaER~A__&Key-Pair-Id=K2HSFNDJXOU9YS",
  "https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663377941049/zOOEDlMQLCRefnrB.jpg?Expires=1803414327&Signature=h5bUZvcuth5XhWVUo-nMCfXKA1hQRkMKX6lCF6FT7xDXLm~AQF2aaRuoVJhYcCT5qgE23z0msijPfM38PUVjvQG-MOnQ5SU1-jU9sUX3oCO0qv19qCUAuIQtY~7EoZPwtnsFjKJGePmKuFA1UIKsDGd4QhVwLfvEMVosAKgWiUgzp3TUCM9DWuaNdKEia-u~ZjGiocM1nMqJk08oLTBAdEfeHu0lvwn4ORAgxuOGcMN4BUlG-9aPV9Rrsc-6nh58Bw-~EjurxWAx5ZHhHsaSN1W-FizlRt0oRIoHusBrkC3htLzzmAnpXSzdmktxlntiM2tQT0WhYLi6hgVE7in29A__&Key-Pair-Id=K2HSFNDJXOU9YS",
  "https://private-us-east-1.manuscdn.com/user_upload_by_module/session_file/310519663377941049/qWOEHBhcIpKoMEiW.jpg?Expires=1803414331&Signature=RdtvW5-0NOHoc2hcCYLjsbYNou6uxZv1D2HInciXWdpjdcmia5IXlnB0kmWGLWkcuTPOKfDfPZ~rRntXUhjvoIbu~j2Pd-12P4Wn9WEf5CXM1Conwr7ze3vdbSphrQMKb7DiA0uUNi9cV7NT2WKM4Cvr-Cbqvq6KnElQzGxR8k~JMVp4Zckm9A7dFaS-7gdtLB8BUGMULaVMVuLHvmS3AZDP0s66NVAujarzkDA1W9EhEbv2CLLjkbYIXsius~qUAu~E1hbWDz3aYPJcBcwSiChzD5IqhGxrRxlssApLEXSLze652bOvWyOLKkamq9~cfL8tMbjWiJXQY2MLuLsDAA__&Key-Pair-Id=K2HSFNDJXOU9YS",
];

const stats = [
  { icon: Star, label: "4.8/5 Learner Rating", value: "4.8/5" },
  { icon: Globe, label: "15,000+ Learners", value: "15K+" },
  { icon: Briefcase, label: "1,200+ Career Transitions", value: "1.2K+" },
  { icon: GraduationCap, label: "Industry Mentors", value: "Expert" },
];

export default function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const fullText = "Future-Proof Your Career with AI, Cloud & Data.";

  useEffect(() => {
    const imageInterval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 3500);

    return () => clearInterval(imageInterval);
  }, []);

  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTypedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 50);

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img
              src={heroImages[currentImageIndex]}
              alt="Hero background"
              className="w-full h-full object-cover blur-[3px] scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/60" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
              {typedText}
              <span className="animate-pulse">|</span>
            </h1>

            <p className="text-xl md:text-2xl text-foreground/80 font-medium">
              Live programs. Industry mentors. Job-ready skills in 8 weeks.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="text-lg font-semibold bg-[var(--cyan-electric)] hover:bg-[var(--ocean-deep)] text-white px-8 py-6 rounded-2xl"
              >
                Explore Programs
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg font-semibold border-2 px-8 py-6 rounded-2xl"
              >
                Talk to an Advisor
              </Button>
            </div>
          </motion.div>

          {/* Floating Stat Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="glass p-6 rounded-3xl hover:scale-105 transition-transform duration-300"
              >
                <stat.icon className="w-8 h-8 text-[var(--cyan-electric)] mb-3" />
                <div className="text-3xl font-extrabold mb-1">{stat.value}</div>
                <div className="text-sm text-foreground/70">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="lg:hidden grid grid-cols-2 gap-4 mt-12"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="glass p-4 rounded-2xl text-center"
            >
              <stat.icon className="w-6 h-6 text-[var(--cyan-electric)] mx-auto mb-2" />
              <div className="text-xl font-extrabold mb-1">{stat.value}</div>
              <div className="text-xs text-foreground/70">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Curved Bottom Divider */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="var(--background)"
          />
        </svg>
      </div>
    </section>
  );
}
