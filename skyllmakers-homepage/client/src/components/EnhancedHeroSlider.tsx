import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Slide {
  id: string;
  type: "courses" | "live" | "ai2026" | "webinar";
  headline: string;
  subheadline?: string;
  backgroundImage: string;
  content: React.ReactNode;
  cta: {
    text: string;
    action: () => void;
  };
}

const slides: Slide[] = [
  {
    id: "slide-1",
    type: "courses",
    headline: "New & Upcoming Courses",
    subheadline: "Limited Seats Available",
    backgroundImage:
      "https://private-us-east-1.manuscdn.com/sessionFile/pS5QBRzbTmCCMLuC5rZPBf/sandbox/XKj5NsqGMUS5wEbsaQOaPk-img-1_1771867934000_na1fn_aGVyby1sYXRlc3QtY291cnNlcw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvcFM1UUJSemJUbUNDTUx1QzVyWlBCZi9zYW5kYm94L1hLajVOc3FHTVVTNXdFYnNhUU9hUGstaW1nLTFfMTc3MTg2NzkzNDAwMF9uYTFmbl9hR1Z5Ynkxc1lYUmxjM1F0WTI5MWNuTmxjdy5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=N0iKaEIgB44~fnu6FPaR8X1Veom6j-LkLJxWuSBNAr5ZRzKkiUgYLudS3dqutIaAam8J3z4x7dWBNoyjD0m2QCzsvu~ZQMTK3dTapmEkFbp-uypPuEuKLqYCkeJJj-LDyiqXIaQY7lM4tOqNva1aDZ~Io~KEjOBJoB8drkFZC7vm39SZ3i~SbiCE~uqbM3ri1XH259Plli6ZFwoXLl8LxKUAnokvUzdgzftXqULMB1AdPvylCjY5XqpgSeeAz~xa02Hx7keNkge1uPRStz22BLIcMMtZnqiV2W6F33D0Mbf43AN~1MzW2dnyzGiMHvNgXAG3PqC0aOW1VNSah5TSHQ__",
    content: (
      <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-slate-900/80 backdrop-blur-md rounded-xl p-6 border border-cyan-500/30 flex-1 max-w-sm hover:shadow-2xl hover:shadow-cyan-500/20 transition-all"
        >
          <div className="inline-block bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold mb-3">
            LIMITED SEATS
          </div>
          <h3 className="text-white font-bold text-lg mb-2">
            Generative AI Bootcamp
          </h3>
          <p className="text-cyan-300 text-sm mb-4">Mastering AI Creativity</p>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-orange-500 font-bold text-xl">₹9,999</span>
            <span className="text-slate-400 line-through text-sm">₹14,999</span>
            <span className="bg-orange-500 text-white px-2 py-1 rounded text-xs font-bold">
              33% OFF
            </span>
          </div>
          <div className="flex items-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className="fill-yellow-400 text-yellow-400"
              />
            ))}
          </div>
          <p className="text-slate-300 text-sm">👥 8,200 Enrolled</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-slate-900/80 backdrop-blur-md rounded-xl p-6 border border-cyan-500/30 flex-1 max-w-sm hover:shadow-2xl hover:shadow-cyan-500/20 transition-all"
        >
          <div className="inline-block bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold mb-3">
            LIMITED SEATS
          </div>
          <h3 className="text-white font-bold text-lg mb-2">
            DevOps with Kubernetes
          </h3>
          <p className="text-cyan-300 text-sm mb-4">Cloud Infrastructure Mastery</p>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-orange-500 font-bold text-xl">₹7,499</span>
            <span className="text-slate-400 line-through text-sm">₹12,999</span>
            <span className="bg-orange-500 text-white px-2 py-1 rounded text-xs font-bold">
              40% OFF
            </span>
          </div>
          <div className="flex items-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className="fill-yellow-400 text-yellow-400"
              />
            ))}
          </div>
          <p className="text-slate-300 text-sm">👥 5,600 Enrolled</p>
        </motion.div>
      </div>
    ),
    cta: {
      text: "Enroll Now",
      action: () => console.log("Enroll in course"),
    },
  },
  {
    id: "slide-2",
    type: "live",
    headline: "Trending Live Programs",
    subheadline: "Join Interactive Online Classes with Industry Experts",
    backgroundImage:
      "https://private-us-east-1.manuscdn.com/sessionFile/pS5QBRzbTmCCMLuC5rZPBf/sandbox/XKj5NsqGMUS5wEbsaQOaPk-img-2_1771867933000_na1fn_aGVyby10cmVuZGluZy1saXZl.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvcFM1UUJSemJUbUNDTUx1QzVyWlBCZi9zYW5kYm94L1hLajVOc3FHTVVTNXdFYnNhUU9hUGstaW1nLTJfMTc3MTg2NzkzMzAwMF9uYTFmbl9hR1Z5YnkxMGNtVnVaR2x1Wnkxc2FYWmwucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=reKyy8g-q~WTC~sSM~y2yHlCWegyxe1H7TyxjaZ0~KWDkOjQEWesl6XeQs0KM-sgbCyN1FftEd4oGq~sw44zYgNGy5evBiOecbIScfVVCoU8GXL6fy3n5-oNcpBJmX98GnO0LA2W8xlhfse9ALlUirif4lITfRHku3HZZt0c69PEQ0H92O5u5kbBwo1rAcTv3-5fjmbyhJSmIX0KzmC3owv9NsfQFQ6DABA9ciLRJ64WfwnBtI0MRAh~RbE6nYARLIVUnJt3uT91uGoQsx1b5P6zfWDrC5U28K-zcBkmQhD6xl161S9xAVLDMeaLWMM4JtysEu66UOao5J4WWKOylQ__",
    content: (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-900/80 backdrop-blur-md rounded-xl p-8 border border-cyan-500/30 max-w-2xl mx-auto"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
          <span className="text-red-500 font-bold">LIVE NOW</span>
        </div>
        <h3 className="text-white font-bold text-2xl mb-4">
          Advanced AI Engineering Bootcamp
        </h3>
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-slate-800/50 rounded-lg p-4 text-center">
            <p className="text-cyan-400 font-bold text-xl">2000+</p>
            <p className="text-slate-300 text-sm">Learners Enrolled</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4 text-center">
            <p className="text-cyan-400 font-bold text-xl">✓ Certified</p>
            <p className="text-slate-300 text-sm">Industry Certification</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4 text-center">
            <p className="text-cyan-400 font-bold text-xl">🎯 Hands-on</p>
            <p className="text-slate-300 text-sm">Real Projects</p>
          </div>
        </div>
        <p className="text-slate-300 mb-4">
          Learn from industry experts with live mentorship, hands-on projects, and
          industry-recognized certification.
        </p>
      </motion.div>
    ),
    cta: {
      text: "Join Live Program",
      action: () => console.log("Join live program"),
    },
  },
  {
    id: "slide-3",
    type: "ai2026",
    headline: "AI Courses to Learn in 2026",
    subheadline: "Don't Get Left Behind - Future-Proof Your Career",
    backgroundImage:
      "https://private-us-east-1.manuscdn.com/sessionFile/pS5QBRzbTmCCMLuC5rZPBf/sandbox/XKj5NsqGMUS5wEbsaQOaPk-img-3_1771867936000_na1fn_aGVyby1haS0yMDI2.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvcFM1UUJSemJUbUNDTUx1QzVyWlBCZi9zYW5kYm94L1hLajVOc3FHTVVTNXdFYnNhUU9hUGstaW1nLTNfMTc3MTg2NzkzNjAwMF9uYTFmbl9hR1Z5YnkxaGFTMHlNREkyLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Tfn~d9Y7mNXfJ8dALLiXgMDsI5J8erBQhGN144ky8p8pdwUxkg8sx08vRWdqPj6i5laCFeROSBecUSrVYyCE369JxmhZkkqpJcYBPB5XHwmDSkyWIMXjTtvJfTzkxt4ZoI2JaEHquDKC3hVCU1fust61ZxJWmobAVshDvPWPtmiuOOV-hV6HoXE1fp2oa-bCjxF461K3pHM8cgHjz84~Q3KwezOEDYWkkcsdRWNEpYt8dLmrlL4E6TeAUu5tD8RGwwmRqj0Zu4J3GUG5HkjQ0b2a4j8s~wIUr7afrfY0UtPKihSu0qj9sj4hQMtxvm2uxbCk~sS8PYf~4yEQz-yNUw__",
    content: (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto"
      >
        {[
          { title: "Generative AI", icon: "🤖" },
          { title: "AI for Business", icon: "💼" },
          { title: "Cloud + AI", icon: "☁️" },
        ].map((item, idx) => (
          <div
            key={idx}
            className="bg-slate-900/80 backdrop-blur-md rounded-lg p-6 border border-purple-500/30 text-center hover:border-purple-500/60 transition-all"
          >
            <div className="text-4xl mb-3">{item.icon}</div>
            <h4 className="text-white font-bold mb-2">{item.title}</h4>
            <p className="text-slate-300 text-sm">Master cutting-edge skills</p>
          </div>
        ))}
      </motion.div>
    ),
    cta: {
      text: "Explore AI Courses",
      action: () => console.log("Explore AI courses"),
    },
  },
  {
    id: "slide-4",
    type: "webinar",
    headline: "FREE Webinar: AIML Using Generative AI",
    subheadline: "Learn from Industry Experts - Live Interactive Session",
    backgroundImage:
      "https://private-us-east-1.manuscdn.com/sessionFile/pS5QBRzbTmCCMLuC5rZPBf/sandbox/XKj5NsqGMUS5wEbsaQOaPk-img-4_1771867931000_na1fn_aGVyby1haW1sLXdlYmluYXI.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvcFM1UUJSemJUbUNDTUx1QzVyWlBCZi9zYW5kYm94L1hLajVOc3FHTVVTNXdFYnNhUU9hUGstaW1nLTRfMTc3MTg2NzkzMTAwMF9uYTFmbl9hR1Z5YnkxaGFXMXNMWGRsWW1sdVlYSS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=MqPT54R507pLvaa367wY6fpP3N0i7xQ2GXO3UCUeoR9TpGcn4CSfdksUfU5BtxFWc9vbkYbo4CTq4GCjBSnkcEUjtDFBOnnS8lb2qpOE8DWkagXKXLoL0cVhkxxaOhnxMZkGOYBxFuZHn-kZ44IXPph0DpSvVXFOOoqSa~ZeJcp6wsR0jr5VJv17RQSLqgBFTpv3Hjpd6BCdPET2NuGPCbNSKJffumuKeNnx1LumVX4O9dsdJ~h9teSUntDOxVTl7sEux0EhbYLRoqc3-8tNDWc2tOb8vChi2bLrzF1Fou87I5hftsZQMPu-2im1ELW91Yg9cLtNSkke8b~-XmQ-mQ__",
    content: (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-gradient-to-r from-green-900/80 to-slate-900/80 backdrop-blur-md rounded-xl p-8 border border-green-500/30 max-w-2xl mx-auto"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
          <span className="text-red-500 font-bold">LIVE WEBINAR</span>
        </div>
        <div className="inline-block bg-green-500 text-white px-4 py-2 rounded-full font-bold text-lg mb-4">
          🎉 FREE
        </div>
        <h3 className="text-white font-bold text-2xl mb-2">
          AIML Using Generative AI
        </h3>
        <p className="text-green-300 text-lg font-semibold mb-6">
          Learn from Industry Experts - Live Interactive Session
        </p>
        <div className="bg-slate-800/50 rounded-lg p-4 mb-6">
          <p className="text-cyan-400 font-bold text-lg">
            📅 Thursday, May 12 | 2:00 PM - 3:00 PM ET
          </p>
          <p className="text-slate-300 mt-2">
            ✓ Live Q&A with Experts | ✓ Certificate of Attendance | ✓ Exclusive
            Resources
          </p>
        </div>
      </motion.div>
    ),
    cta: {
      text: "Register for Free Webinar",
      action: () => console.log("Register for webinar"),
    },
  },
];

export default function EnhancedHeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [autoplay]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setAutoplay(false);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setAutoplay(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setAutoplay(false);
  };

  const slide = slides[currentSlide];

  return (
    <section className="relative w-full h-screen bg-slate-900 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.backgroundImage})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/70 via-slate-900/50 to-slate-900/70" />
          </div>

          {/* Content */}
          <div className="relative h-full flex flex-col justify-center items-center px-4 md:px-8">
            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-center mb-8 max-w-4xl"
            >
              <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
                {slide.headline}
              </h1>
              {slide.subheadline && (
                <p className="text-lg md:text-xl text-cyan-300 font-semibold">
                  {slide.subheadline}
                </p>
              )}
            </motion.div>

            {/* Slide Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-12 w-full"
            >
              {slide.content}
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Button
                onClick={slide.cta.action}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105"
              >
                {slide.cta.text}
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition-all"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition-all"
      >
        <ChevronRight size={24} />
      </button>

      {/* Slide Indicators (Dots) */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? "bg-cyan-500 w-8 h-3"
                : "bg-white/40 w-3 h-3 hover:bg-white/60"
            }`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute top-8 right-8 bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-semibold z-20">
        {currentSlide + 1} / {slides.length}
      </div>
    </section>
  );
}
