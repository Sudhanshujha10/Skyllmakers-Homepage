import { motion } from "framer-motion";
import { Star, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SkillsCourse {
  id: string;
  title: string;
  instructor: string;
  image: string;
  rating: number;
  reviews: number;
  price: number;
  originalPrice?: number;
  badge?: string;
  badgeColor?: string;
  seatsFilling?: boolean;
  seatsText?: string;
  comingSoon?: boolean;
}

const skillsCourses: SkillsCourse[] = [
  {
    id: "s0",
    title: "Prompt Engineering Bootcamp",
    instructor: "SkyllMakers Academy",
    image: "https://private-us-east-1.manuscdn.com/sessionFile/pS5QBRzbTmCCMLuC5rZPBf/sandbox/KFi7twvVAU9ohxB2Rjmi6q-img-1_1771870109000_na1fn_Y291cnNlLXByb21wdC1lbmdpbmVlcmluZw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvcFM1UUJSemJUbUNDTUx1QzVyWlBCZi9zYW5kYm94L0tGaTd0d3ZWQVU5b2h4QjJSam1pNnEtaW1nLTFfMTc3MTg3MDEwOTAwMF9uYTFmbl9ZMjkxY25ObExYQnliMjF3ZEMxbGJtZHBibVZsY21sdVp3LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=kY7XSTzy0iJ6IYJb6ywDMS6vUXyiTcJBRZCKg-ucQstOSHXk05rZU4ux~hQNlvP3pgdvTinCT13qVD35SRGTmnCOMHKjb6URDrQE9mOdvgXkuxFvGN5Sd-uFIsN8xpeKvIDr5EY3VExxPxZPDNOpgMh1hx~EMtlw4LvjXhm5o5hG32C8nnUB6T87a5bUcq2PoQWRMp3IKNE9YTc8OdiEK46UBJeh9VCGi0cwRdCBgQ5rZixjtMqic-zf5rdCI9hoLedqrMZostPd~r1kztYDT3MTYMgydjY9nIS8t8HqlNtDHU8dRtd01AsmPh4itO8Npexb90Ig3GGafiivr9aNAg__",
    rating: 4.9,
    reviews: 3200,
    price: 599,
    badge: "COMING SOON",
    badgeColor: "bg-gradient-to-r from-purple-600 to-pink-600",
    seatsFilling: true,
    seatsText: "Seats filling fast",
    comingSoon: true,
  },
  {
    id: "s1",
    title: "AI In Sales and Marketing",
    instructor: "SkyllMakers Academy",
    image: "https://private-us-east-1.manuscdn.com/sessionFile/pS5QBRzbTmCCMLuC5rZPBf/sandbox/E7N8SWyfZsG21M6hMYSziW-img-1_1770497603000_na1fn_Y291cnNlLWFpLXNhbGVzLW1hcmtldGluZw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvcFM1UUJSemJUbUNDTUx1QzVyWlBCZi9zYW5kYm94L0U3TjhTV3lmWnNHMjFNNmhNWVN6aVctaW1nLTFfMTc3MDQ5NzYwMzAwMF9uYTFmbl9ZMjkxY25ObExXRnBMWE5oYkdWekxXMWhjbXRsZEdsdVp3LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=YmAO2KED4Q~xy8qh9JKzonfyT~TfnioRnt9FkJv5Mh0DovamSgc8Ddc3n3ikGAszNDjBuJCp1l5MuyEX5DINemVrhCS0kR9Lp2zM6oXg790B4qIurMvnMOqcU3mtncpxh-W2Lg6oayWAW9oth9Qlmfe8tjQsahH4d7MWt9ec~eVfLudskWkC3uYF5ODu7Vcs8YeilUg19kLztyKeofzuNnXfLIYYtOCITK47V0zKuMILK6P0myiDxGWL7FEhDRN1XK67ecvAs1Q09oiF9T3HpBY9ICc1kN9iTuxohCktSzylN7MVtGYu0c73lg1MwKu4HBp2WYh4EizMak25Z5Yg1Q__",
    rating: 4.8,
    reviews: 2450,
    price: 549,
    originalPrice: 599,
    badge: "NEWLY LAUNCHED",
    badgeColor: "bg-gradient-to-r from-orange-500 to-red-500",
    seatsFilling: true,
    seatsText: "Seats filling fast",
  },
  {
    id: "s2",
    title: "Data Analytics Using GenAI",
    instructor: "SkyllMakers Academy",
    image: "https://private-us-east-1.manuscdn.com/sessionFile/pS5QBRzbTmCCMLuC5rZPBf/sandbox/KFi7twvVAU9ohxB2Rjmi6q-img-2_1771870108000_na1fn_Y291cnNlLWRhdGEtYW5hbHl0aWNzLWdlbmFp.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvcFM1UUJSemJUbUNDTUx1QzVyWlBCZi9zYW5kYm94L0tGaTd0d3ZWQVU5b2h4QjJSam1pNnEtaW1nLTJfMTc3MTg3MDEwODAwMF9uYTFmbl9ZMjkxY25ObExXUmhkR0V0WVc1aGJIbDBhV056TFdkbGJtRnAucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Y4HgDc7ok6W246YCHwzjAKoO31GFdGpKp3hakDToefZh-KeVnfXj6dppHzlxdJuDL8m9DzCCpdjYPTAlE9lYRs7djHLKbU8bYZus-YZEHl7MGoTmv3k7TL~xoe4aDroS3K7oT9dBOQOCZSra6REU0qm-k89Wkce2mQLXEc56ijs7~Pv-JwRaf1B~nYsJagnwQ3XQDRDS7scSS7anJGxm9lW1KKWSnQheU9Ww6MUJNkbwUZnY8NjW8CZ4qA5kbvRp2G9hpf0KWKmWJmKgreGxPyjR2EybT1XIqp6Tys7dRC41IDZkqiASYiJzLHCugSMVljRY2E7KOtApyv66sgrSrw__",
    rating: 4.7,
    reviews: 1890,
    price: 599,
    badge: "POPULAR",
    badgeColor: "bg-blue-500",
  },
  {
    id: "s3",
    title: "ML/OPS using Generative AI",
    instructor: "SkyllMakers Academy",
    image: "https://private-us-east-1.manuscdn.com/sessionFile/pS5QBRzbTmCCMLuC5rZPBf/sandbox/E7N8SWyfZsG21M6hMYSziW-img-3_1770497594000_na1fn_Y291cnNlLW1sb3Bz.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvcFM1UUJSemJUbUNDTUx1QzVyWlBCZi9zYW5kYm94L0U3TjhTV3lmWnNHMjFNNmhNWVN6aVctaW1nLTNfMTc3MDQ5NzU5NDAwMF9uYTFmbl9ZMjkxY25ObExXMXNiM0J6LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=JURmbre-O5vcYjCWB-9NeDynHhLCH8~Jtv6V63bg9BV2svAdMOgtn2xD1ov4FAvRB4fBmMtBSpHcMKWsNz2pDLuCPmks-Zzpf56fgbN6QSg4euKxKclivZIRjdPYGR54nbEc8G7w5n8cosQZFB3gRGKSpjafOjUTmp3WBB~rV3PC7StRHFhj5bUZBCtoG0-LFBdjHjBLWQOq93Ukxqq1YI7YKZtc6PGSNQWNV7L2WGsdW1Gq4Y64BtfaJ5kkjrWD7BiixeqhiaqUpNMADdaVCMi-6Es9K02AocTbaoI0LdcNKJe64SUwFBVe5HXYaDIi1yI993gPf-aRfsX5xDtQ__",
    rating: 4.6,
    reviews: 1240,
    price: 599,
    badge: "TRENDING",
    badgeColor: "bg-purple-500",
  },
  {
    id: "s4",
    title: "Cloud Engineering with AI",
    instructor: "SkyllMakers Academy",
    image: "https://private-us-east-1.manuscdn.com/sessionFile/pS5QBRzbTmCCMLuC5rZPBf/sandbox/KFi7twvVAU9ohxB2Rjmi6q-img-3_1771870108000_na1fn_Y291cnNlLWNsb3VkLWVuZ2luZWVyaW5nLWFp.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvcFM1UUJSemJUbUNDTUx1QzVyWlBCZi9zYW5kYm94L0tGaTd0d3ZWQVU5b2h4QjJSam1pNnEtaW1nLTNfMTc3MTg3MDEwODAwMF9uYTFmbl9ZMjkxY25ObExXTnNiM1ZrTFdWdVoybHVaV1Z5YVc1bkxXRnAucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=oxPO~1b1zFIl1ABMSx0jg5tjMjHJh2iWhFPTXAmvvtShq0QCdMqRUx6AhVmCpMWj-0h46zTWDDPgBOSJ94KO92jadpUn94aWHLRtsWO04fgdVKeaXLalEDS0gnVxHImv2l~8TBN6J-NS~0vyMawXeO0jKip~lvlcUSB42ai1Td2hKqwlK9Wiz2BOQL31PxTL0Hb4GA5LJDswnhTTzuTcmp31YO5YrW7n-MG9R~gzwsZgMxFbwInShVnC0jOb8msjLc0HGnNjyM3BMFa2dvCJ3DBxFyWfiHdsJYSieDEPt6r5XINC6~AhBDzxi8R8TS55dknCwXM0T5jNpLHVLLuMxA__",
    rating: 4.5,
    reviews: 980,
    price: 599,
    badge: "NEW",
    badgeColor: "bg-green-500",
  },
];

export default function SkillsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-white via-blue-50 to-white">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">
            Skills to transform your career and life
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            From critical skills to technical topics, SkyllMakers supports your professional development.
          </p>
        </motion.div>

        {/* Course Cards Grid - Uniform Size */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 bg-white flex flex-col h-full"
            >
              {/* Background Image */}
              <div className="relative h-48 overflow-hidden bg-slate-200">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                {/* Badge */}
                <div className="absolute top-3 left-3">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-white text-xs font-bold ${course.badgeColor}`}
                  >
                    {course.badge}
                  </span>
                </div>

                {/* Seats Filling Fast */}
                {course.seatsFilling && (
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold"
                  >
                    🔥 {course.seatsText}
                  </motion.div>
                )}
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-base font-bold mb-2 line-clamp-2 text-slate-900 h-14">
                  {course.title}
                </h3>

                <p className="text-xs mb-3 text-slate-600 line-clamp-1">
                  {course.instructor}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={`${
                          i < Math.floor(course.rating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-slate-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-slate-600">
                    {course.rating} ({course.reviews.toLocaleString()})
                  </span>
                </div>

                {/* Pricing */}
                <div className="mb-4 flex items-center gap-2">
                  <span className="text-xl font-bold text-slate-900">
                    ${course.price}
                  </span>
                  {course.originalPrice && (
                    <span className="text-sm text-slate-500 line-through">
                      ${course.originalPrice}
                    </span>
                  )}
                </div>

                {/* CTA Button */}
                <Button
                  className={`w-full mt-auto font-semibold py-2 text-sm ${
                    course.comingSoon
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                      : "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
                  }`}
                >
                  {course.comingSoon ? "Notify Me" : "Enroll Now"}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Show all courses link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 text-lg font-semibold text-blue-600 hover:text-blue-700 transition-colors"
          >
            Show all courses
            <ChevronRight size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
