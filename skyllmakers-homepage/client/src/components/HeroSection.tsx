import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Globe, Briefcase, GraduationCap } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const heroImages = [
  "https://private-us-east-1.manuscdn.com/sessionFile/pS5QBRzbTmCCMLuC5rZPBf/sandbox/FUBQz12rQfGSfhEIBDu0MZ-img-1_1770434256000_na1fn_aGVyby1haS1sZWFybmluZw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvcFM1UUJSemJUbUNDTUx1QzVyWlBCZi9zYW5kYm94L0ZVQlF6MTJyUWZHU2ZoRUlCRHUwTVotaW1nLTFfMTc3MDQzNDI1NjAwMF9uYTFmbl9hR1Z5YnkxaGFTMXNaV0Z5Ym1sdVp3LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=PafmlurH-SLrR3UtfkzXt-iUzBftRv8sFb2f-3~as3PVE-DIEWE~2BgI3iEFZHgr3MckiuS0FyGwmjtCk0tN4gd1jK7ICnI506ynCK8z3MAgEqPbYWJHzOOh005QlcGUf5CLJY93EggQ83I5Ir3RnvuwzuCLy-HjKM6pHwLQ~TbXFumWmusWFDYhPm6m0-oDQTigeWwfeURLzub2s1shZ-cyJ6bICDi1Q-BziOoeFHSFoeKyYXOw2gaqz5MtenK8iNWyxd79NPwev7j4M~mDSzkKwQRoQbJ-M~vTGelMQjTGjKSM8t3wpu1QwOTP5dIM8PVfi005-5WjuX1UDnpFWg__",
  "https://private-us-east-1.manuscdn.com/sessionFile/pS5QBRzbTmCCMLuC5rZPBf/sandbox/FUBQz12rQfGSfhEIBDu0MZ-img-5_1770434255000_na1fn_aGVyby1haS1ob2xvZ3JhbQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvcFM1UUJSemJUbUNDTUx1QzVyWlBCZi9zYW5kYm94L0ZVQlF6MTJyUWZHU2ZoRUlCRHUwTVotaW1nLTVfMTc3MDQzNDI1NTAwMF9uYTFmbl9hR1Z5YnkxaGFTMW9iMnh2WjNKaGJRLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=JeWOj7FxBYJsV1eEoEkKPC6l3wX-~fGYKpwcQP8w8Evx10N3rscqUyP4rOv~dBL3RBFhtNNe9pCD-JhyIZr7fTkcyiGKy-ev8fwgUTXUTWrBIaYeo6XUZGES7b6f0Fy-MzhAwhxF2zKzHmRbZp~23EWUbmkfXYx6i9yRrGv8PVDOPCBZFaXxemSGvDl21rTleqGMNsIZwei6FZ8lSIqU2Fmkx2~eMcq1EfEt0r38CkBCsKFplYmuxZmZ2UP1hdB~R75XNUjwGEmGCHTiPC0JIGPLoV3eYE2taDO6CkjZ69k7MZP~aDFwVEuXSnqNICodGWv0fY8g~dHsf1nm67E66w__",
  "https://private-us-east-1.manuscdn.com/sessionFile/pS5QBRzbTmCCMLuC5rZPBf/sandbox/FUBQz12rQfGSfhEIBDu0MZ-img-2_1770434255000_na1fn_aGVyby1jbG91ZC1pbmZyYXN0cnVjdHVyZQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvcFM1UUJSemJUbUNDTUx1QzVyWlBCZi9zYW5kYm94L0ZVQlF6MTJyUWZHU2ZoRUlCRHUwTVotaW1nLTJfMTc3MDQzNDI1NTAwMF9uYTFmbl9hR1Z5YnkxamJHOTFaQzFwYm1aeVlYTjBjblZqZEhWeVpRLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=udY3fQDwl93FVh46VQ6A7pn-52jwfH-IufqYZCJwH~EloYJ6eKxFde0NiV6WOby88SY4I6Wv7~NXXcnck8aSCdhOATUW1uACEXrm9-cN5audxmT78gp~Y1qvE7xd3gbzdmuwRhNIo5XBOMj4KzSVA4oU-iqbHcUjjkpp9pQC03J1V2M8jWTOVzB19fi9HH8H-xx~QLQkWasYR3tlVOiBWaFx4mN0GhS4NtLLBKZEg--62BetPAJ~hgJ86~QfILP8UkU-w9GH52XVF69TWQ8mO~Xp~vsCVqO3VpNV329Yao44MA7IE7jEtiYUOIapJ4jWaaYf6iTfgORez~tioEJOkw__",
  "https://private-us-east-1.manuscdn.com/sessionFile/pS5QBRzbTmCCMLuC5rZPBf/sandbox/FUBQz12rQfGSfhEIBDu0MZ-img-3_1770434254000_na1fn_aGVyby1kYXRhLWFuYWx5dGljcw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvcFM1UUJSemJUbUNDTUx1QzVyWlBCZi9zYW5kYm94L0ZVQlF6MTJyUWZHU2ZoRUlCRHUwTVotaW1nLTNfMTc3MDQzNDI1NDAwMF9uYTFmbl9hR1Z5Ynkxa1lYUmhMV0Z1WVd4NWRHbGpjdy5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Oz81xWAoVCmbNhSND4~f7oLsbSzrFMACq7KFV1EJNK8vRJOF~8kgRwYAjHhAyOgMubQQXKcjEA~2UYeXjLS~zBNS6pjIAUefgZ27b3JeUCRZMa6NOusiduceKVz9Dmpwt0Nq-KkQXqJkL79zTNiQMNzP-cpkifk~iej4TQz9Is5Iw9mKFcXnbOeHAz0N2r3aoWckPyfvb8xhHVAmSNkMfqwtv5nt8~ThFZVW~7~bFsI4uahO1CTL3qPg7Jl~X3uGRe61ZC52SjVPXQjYOUqfE8ZsRrvKqkpixlVappe0vphdBngEWABvh2vanNZUgZIuAI4kGSOecOvCfxk33h-jnA__",
  "https://private-us-east-1.manuscdn.com/sessionFile/pS5QBRzbTmCCMLuC5rZPBf/sandbox/FUBQz12rQfGSfhEIBDu0MZ-img-4_1770434257000_na1fn_aGVyby1nbG9iYWwtbGVhcm5pbmc.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvcFM1UUJSemJUbUNDTUx1QzVyWlBCZi9zYW5kYm94L0ZVQlF6MTJyUWZHU2ZoRUlCRHUwTVotaW1nLTRfMTc3MDQzNDI1NzAwMF9uYTFmbl9hR1Z5YnkxbmJHOWlZV3d0YkdWaGNtNXBibWMucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=jVDHrD2p1WewWSwzVoPS~uMwRckEXp0Ol7mzaIhslEIodUUkros0NpnVYGuYtRR3PDYH2wTc3uEgTTp7RMsUf9Is0CzHE-bP1QYpoIcGg~E2IYhKd7aqE4syDIzzH5DCeyF-pNoAVsQlgLxIrI2G~afkDLhgQlL3ZkEIfULzwMtk6n6k5nNF5dm4FDIUeeUgmwsWzPE75Sl5V4W-4JWaNPrxyoqeZ5OoQLtlDA5UnFFFkac75khwRksSK-fpBP~z8QXHEl5CufoA2jduDeNwG--q9bZXEfZ-YWF953WhihThlp59uT8F8j2chZs9C6f~w5dpntr2jk2IMzoV6b3DlQ__",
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
              className="w-full h-full object-cover"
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
