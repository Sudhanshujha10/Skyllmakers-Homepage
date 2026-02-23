import { motion } from "framer-motion";
import { TrendingUp, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const outcomes = [
  {
    role: "AI Consultant",
    before: "$65K",
    after: "$115K",
    increase: "+77%",
    time: "10 weeks",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    role: "Data Analyst",
    before: "$55K",
    after: "$95K",
    increase: "+73%",
    time: "8 weeks",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    role: "Cloud Engineer",
    before: "$70K",
    after: "$125K",
    increase: "+79%",
    time: "12 weeks",
    gradient: "from-green-500 to-teal-500",
  },
  {
    role: "RevOps Manager",
    before: "$60K",
    after: "$105K",
    increase: "+75%",
    time: "8 weeks",
    gradient: "from-orange-500 to-red-500",
  },
];

const stories = [
  {
    name: "Alex Chen",
    before: "Marketing Coordinator",
    after: "AI Sales Consultant",
    company: "Salesforce",
    story: "Transitioned from traditional marketing to AI-powered sales strategy",
  },
  {
    name: "Maria Garcia",
    before: "Junior Analyst",
    after: "Senior Data Analyst",
    company: "Deloitte",
    story: "Promoted twice within 6 months after completing the program",
  },
  {
    name: "James Wilson",
    before: "IT Support",
    after: "Cloud DevOps Engineer",
    company: "Amazon AWS",
    story: "From helpdesk to building scalable cloud infrastructure",
  },
];

export default function CareerOutcomes() {
  return (
    <section id="outcomes" className="py-24 bg-gradient-to-b from-background to-muted/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Career Transformation Outcomes
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Real salary increases and career transitions from our graduates
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Salary Graphs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="glass rounded-3xl p-8 border border-white/20">
              <div className="flex items-center gap-3 mb-8">
                <TrendingUp className="w-6 h-6 text-green-600" />
                <h3 className="text-2xl font-extrabold">Salary Increases</h3>
              </div>

              <div className="space-y-6">
                {outcomes.map((outcome, index) => (
                  <motion.div
                    key={outcome.role}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-lg">{outcome.role}</div>
                      <Badge
                        variant="secondary"
                        className={`bg-gradient-to-r ${outcome.gradient} text-white border-0 font-bold`}
                      >
                        {outcome.increase}
                      </Badge>
                    </div>

                    <div className="relative">
                      {/* Before bar */}
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm text-foreground/60 w-16">Before</span>
                        <div className="flex-1 h-8 bg-muted rounded-lg overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: "45%" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            className="h-full bg-foreground/30 flex items-center justify-end pr-3"
                          >
                            <span className="text-xs font-bold">{outcome.before}</span>
                          </motion.div>
                        </div>
                      </div>

                      {/* After bar */}
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-foreground/60 w-16">After</span>
                        <div className="flex-1 h-8 bg-muted rounded-lg overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: "85%" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.1 + 0.2 }}
                            className={`h-full bg-gradient-to-r ${outcome.gradient} flex items-center justify-end pr-3`}
                          >
                            <span className="text-xs font-bold text-white">
                              {outcome.after}
                            </span>
                          </motion.div>
                        </div>
                      </div>
                    </div>

                    <div className="text-xs text-foreground/60 text-right">
                      Achieved in {outcome.time}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Placement Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass rounded-3xl p-8 border border-white/20"
            >
              <h4 className="text-xl font-extrabold mb-6">Placement Success</h4>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-4xl font-extrabold text-[var(--cyan-electric)] mb-2">
                    87%
                  </div>
                  <div className="text-sm text-foreground/70">
                    Placed within 90 days
                  </div>
                </div>
                <div>
                  <div className="text-4xl font-extrabold text-[var(--coral-warm)] mb-2">
                    3.2x
                  </div>
                  <div className="text-sm text-foreground/70">
                    Average salary multiplier
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Story Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="glass rounded-3xl p-8 border border-white/20">
              <h3 className="text-2xl font-extrabold mb-6">Success Stories</h3>

              <div className="space-y-6">
                {stories.map((story, index) => (
                  <motion.div
                    key={story.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-muted/50 rounded-2xl p-6 hover:bg-muted transition-colors duration-300"
                  >
                    <div className="font-extrabold text-lg mb-2">{story.name}</div>

                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-sm text-foreground/60">{story.before}</span>
                      <ArrowUpRight className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-bold text-green-600">
                        {story.after}
                      </span>
                    </div>

                    <p className="text-sm text-foreground/70 mb-3">{story.story}</p>

                    <div className="text-xs font-semibold text-[var(--cyan-electric)]">
                      Now at {story.company}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="gradient-ocean rounded-3xl p-8 text-white"
            >
              <h4 className="text-2xl font-extrabold mb-3">Ready to Transform?</h4>
              <p className="mb-6 opacity-90">
                Join our next cohort and start your career transformation journey
              </p>
              <button className="w-full bg-white text-[var(--ocean-deep)] font-bold py-3 px-6 rounded-xl hover:bg-white/90 transition-colors">
                View All Programs
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
