import { useState } from "react";
import { motion } from "framer-motion";
import { Star, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Course {
  id: string;
  title: string;
  instructor: string;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  price: number;
  badge?: string;
  badgeColor?: string;
}

const courses: Record<string, Course[]> = {
  "Artificial Intelligence (AI)": [
    {
      id: "1",
      title: "Complete AI Automation And Agentic AI Bootcamp",
      instructor: "KRISHAI Technologies Private Limited",
      image: "https://private-us-east-1.manuscdn.com/sessionFile/pS5QBRzbTmCCMLuC5rZPBf/sandbox/EnXSilHtyArmFcMyLPiwH5-img-1_1770496973000_na1fn_Y291cnNlLWFpLWF1dG9tYXRpb24.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvcFM1UUJSemJUbUNDTUx1QzVyWlBCZi9zYW5kYm94L0VuWFNpbEh0eUFybUZjTXlMUGl3SDUtaW1nLTFfMTc3MDQ5Njk3MzAwMF9uYTFmbl9ZMjkxY25ObExXRnBMV0YxZEc5dFlYUnBiMjQucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=omB-2hm73N6hax6BvcYQsOX49IaB0dcOW2UUG75gJ0CahqJOExHYyMlC8Vy78bDrmhGeLwozKO-Iqs4GkFWhNclcgw~Aq6x1yJdFn900YeHAuuieGHF91yrvK6-WQHGhv49kih9gZNBAi0M7FyA8ejxMgNrm3OfNSnUxhNX7wULcPPicSOCVeh94I8LSeWHZAG-W5GGtab2D5lvhQGTUJ7k1fctSUNANZ8usWucx06B8ogylNZk5ByHTs0loLNhNHLYbmrpLg5SOftxfbPvRKnPCQacfHlhLvunvY5XhU6k3EWCg8m4jgaI~xYR50rjJxDyHbH5Q3LSFE093gLwXLw__",
      category: "Artificial Intelligence (AI)",
      rating: 4.5,
      reviews: 453,
      price: 799,
      badge: "Bestseller",
      badgeColor: "bg-teal-500",
    },
    {
      id: "2",
      title: "The AI Engineer Course 2026: Complete AI Engineer Bootcamp",
      instructor: "365 Careers",
      image: "https://private-us-east-1.manuscdn.com/sessionFile/pS5QBRzbTmCCMLuC5rZPBf/sandbox/EnXSilHtyArmFcMyLPiwH5-img-2_1770496974000_na1fn_Y291cnNlLWFpLWVuZ2luZWVy.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvcFM1UUJSemJUbUNDTUx1QzVyWlBCZi9zYW5kYm94L0VuWFNpbEh0eUFybUZjTXlMUGl3SDUtaW1nLTJfMTc3MDQ5Njk3NDAwMF9uYTFmbl9ZMjkxY25ObExXRnBMV1Z1WjJsdVpXVnkucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=g5gSPYcr0cY-1cSSPAS5N-r05nfmZgyUKXP8UCVK7VHFZYJGtfo1Bn4WQIGMjBNgqoR1g~BaalyClUikTUXZjSCn2RPgmOk3xQX2c8uY~vCHo~9aoZS7K7KFkmgwWS3sjzPPFeisL6HolLcD-THebXYhDmf2zc~g-230E02xqmHuanIbj6OWUCufWjd1pIVY~3v5WtvQPFs15sOVkhEW13DxwsI8h4KRPrua~zh7TEPTGS5gHbP1SgoUyPsI5jKsNJJZwbVcKtPQBXVVgPfTVjKXhuZQ6D2UzFqw4z7A8pVahuDYGCHvQ1MAYwTJgfAiV8FiQzCrqRhAKlr6VNt~rQ__",
      category: "Artificial Intelligence (AI)",
      rating: 4.6,
      reviews: 15825,
      price: 3009,
      badge: "Bestseller",
      badgeColor: "bg-teal-500",
    },
    {
      id: "3",
      title: "Intro to AI Agents and Agentic AI",
      instructor: "365 Careers",
      image: "https://private-us-east-1.manuscdn.com/sessionFile/pS5QBRzbTmCCMLuC5rZPBf/sandbox/EnXSilHtyArmFcMyLPiwH5-img-3_1770496976000_na1fn_Y291cnNlLWFpLWFnZW50cw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvcFM1UUJSemJUbUNDTUx1QzVyWlBCZi9zYW5kYm94L0VuWFNpbEh0eUFybUZjTXlMUGl3SDUtaW1nLTNfMTc3MDQ5Njk3NjAwMF9uYTFmbl9ZMjkxY25ObExXRnBMV0ZuWlc1MGN3LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=VzyuQ626LsRs1HERw-uLFCIHdqIXAY1gzp1mKgqE~B4q4L3nwvYDNtI~Ahl4bJEpthSyrp-IYw~GeY7fsorqM~Q0krbto5Nfqdr7U7uDe35tRpN6LJrCp66PQuv6yUk4xkyuBrg60nH1CsTjHef5J7EvEsaWNUIj5lb9kmiRN9bAikjmoNVPd1sADfUm29tWOtaxo44tdEHWmWDPC-umpgTUoWiXCiwqp1T9j4~9N~GG0VC9JeM4E42w2JjsVHhmDldv1hQmR8pPDhc-o3gI6rT45GN0KwHWI7SsTlCCjf~l8~0WOguQwnsRZlUuZyoA7QGVerCqHBxso6UM-cBZRw__",
      category: "Artificial Intelligence (AI)",
      rating: 4.5,
      reviews: 30456,
      price: 799,
      badge: "Bestseller",
      badgeColor: "bg-teal-500",
    },
    {
      id: "4",
      title: "Business AI: ChatGPT, Microsoft Copilot, Claude & Perplexity",
      instructor: "LearnersCare LLC",
      image: "https://private-us-east-1.manuscdn.com/sessionFile/pS5QBRzbTmCCMLuC5rZPBf/sandbox/EnXSilHtyArmFcMyLPiwH5-img-4_1770496977000_na1fn_Y291cnNlLWJ1c2luZXNzLWFp.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvcFM1UUJSemJUbUNDTUx1QzVyWlBCZi9zYW5kYm94L0VuWFNpbEh0eUFybUZjTXlMUGl3SDUtaW1nLTRfMTc3MDQ5Njk3NzAwMF9uYTFmbl9ZMjkxY25ObExXSjFjMmx1WlhOekxXRnAucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=cQaZxFzSH7~Cr2pcGeBAHsHvodtCCUR5021pHBQb-lkeVlpOgzgJnu~Jg9OApnGmDIXKKZS9F2lp9M9E20UcTSoXMwoNK4G0~n~ns7Vl0bt58Mg8OWS5LjSVMb2U4XjrqECj1ru-I8lQuZJmXVS1~b8ZLh~yG0FeQHUVCjnvgnZ6lvr23GQkCwgYORdBL5Eruvk8FoiM8xtYqCErt5LWGnj1UpjRh0zLlTG3k9g6fu-p4Jivkl37T~7oiAF1EXNHng2xgnAWcynLLByH5RvXb2praMqN8uEE13lfnJp9hG25BMAcqMMAKd4FTLMVIf9JQnqrWzEd1zgwXKT0mrIYCw__",
      category: "Artificial Intelligence (AI)",
      rating: 4.6,
      reviews: 178,
      price: 799,
    },
  ],
  "Python": [
    {
      id: "5",
      title: "Python for Data Science Masterclass",
      instructor: "Tech Academy",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
      category: "Python",
      rating: 4.7,
      reviews: 5200,
      price: 599,
      badge: "Bestseller",
      badgeColor: "bg-teal-500",
    },
  ],
  "Microsoft Excel": [
    {
      id: "6",
      title: "Excel Advanced: Data Analysis & Visualization",
      instructor: "Business Skills Pro",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop",
      category: "Microsoft Excel",
      rating: 4.4,
      reviews: 2100,
      price: 399,
    },
  ],
  "AI Agents & Agentic AI": [
    {
      id: "7",
      title: "Advanced AI Agents Development",
      instructor: "AI Institute",
      image: "https://images.unsplash.com/photo-1677442d019cecf8e5c1a86563e557173?w=500&h=300&fit=crop",
      category: "AI Agents & Agentic AI",
      rating: 4.8,
      reviews: 1200,
      price: 1299,
      badge: "Bestseller",
      badgeColor: "bg-teal-500",
    },
  ],
  "Digital Marketing": [
    {
      id: "8",
      title: "Digital Marketing Mastery 2026",
      instructor: "Marketing Pro Academy",
      image: "https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=500&h=300&fit=crop",
      category: "Digital Marketing",
      rating: 4.5,
      reviews: 3400,
      price: 699,
    },
  ],
  "Amazon AWS": [
    {
      id: "9",
      title: "AWS Solutions Architect Associate",
      instructor: "Cloud Experts",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
      category: "Amazon AWS",
      rating: 4.6,
      reviews: 4500,
      price: 899,
      badge: "Bestseller",
      badgeColor: "bg-teal-500",
    },
  ],
};

const categories = Object.keys(courses);

export default function ProgramCatalog() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  const activeCourses = courses[activeCategory];

  return (
    <section className="py-20 bg-background" id="programs">
      <div className="container">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Skills to transform your career and life
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl">
            From critical skills to technical topics, SkyllMakers supports your professional development.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mb-12 border-b border-border overflow-x-auto">
          <div className="flex gap-8 pb-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap font-semibold transition-all duration-300 pb-4 border-b-2 ${
                  activeCategory === category
                    ? "text-foreground border-[var(--ocean-deep)]"
                    : "text-foreground/60 border-transparent hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {activeCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group rounded-2xl overflow-hidden bg-card border border-border hover:border-[var(--cyan-electric)] transition-all duration-300 hover:shadow-xl"
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden bg-muted">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {course.badge && (
                  <div className={`absolute bottom-3 right-3 ${course.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                    {course.badge}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Title */}
                <h3 className="font-bold text-base mb-2 line-clamp-2 group-hover:text-[var(--cyan-electric)] transition-colors">
                  {course.title}
                </h3>

                {/* Instructor */}
                <p className="text-sm text-foreground/60 mb-4 line-clamp-1">
                  {course.instructor}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-sm">{course.rating}</span>
                  </div>
                  <span className="text-xs text-foreground/60">
                    {course.reviews.toLocaleString()} ratings
                  </span>
                </div>

                {/* Price */}
                <div className="text-xl font-bold text-foreground">
                  ₹{course.price.toLocaleString()}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Link */}
        <div className="flex justify-center">
          <button className="text-[var(--ocean-deep)] font-bold hover:text-[var(--cyan-electric)] transition-colors flex items-center gap-2">
            Show all {activeCategory} courses <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
