import { motion } from "framer-motion";
import { Brain, BarChart3, Cloud, Cpu, Shield, Briefcase } from "lucide-react";
import { useState } from "react";

const categories = [
  {
    icon: Brain,
    title: "GenAI & Prompting",
    description: "Master generative AI and prompt engineering",
    roles: ["AI Engineer", "Prompt Specialist", "ML Engineer"],
    tools: ["ChatGPT", "Claude", "Midjourney", "LangChain"],
    salaryUplift: "+45%",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    description: "Transform data into actionable insights",
    roles: ["Data Analyst", "Business Analyst", "BI Developer"],
    tools: ["Python", "SQL", "Tableau", "Power BI"],
    salaryUplift: "+38%",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description: "Build and scale cloud infrastructure",
    roles: ["DevOps Engineer", "Cloud Architect", "SRE"],
    tools: ["AWS", "Docker", "Kubernetes", "Terraform"],
    salaryUplift: "+42%",
    gradient: "from-green-500 to-teal-500",
  },
  {
    icon: Cpu,
    title: "AIML",
    description: "Deep learning and machine learning mastery",
    roles: ["ML Engineer", "Data Scientist", "AI Researcher"],
    tools: ["TensorFlow", "PyTorch", "Scikit-learn", "Keras"],
    salaryUplift: "+50%",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Protect systems and secure infrastructure",
    roles: ["Security Analyst", "Pentester", "Security Engineer"],
    tools: ["Wireshark", "Metasploit", "Nmap", "Burp Suite"],
    salaryUplift: "+40%",
    gradient: "from-red-500 to-pink-500",
  },
  {
    icon: Briefcase,
    title: "Business AI",
    description: "AI for sales, marketing, and operations",
    roles: ["AI Consultant", "RevOps Manager", "Growth Analyst"],
    tools: ["Salesforce", "HubSpot", "Zapier", "Make"],
    salaryUplift: "+35%",
    gradient: "from-indigo-500 to-purple-500",
  },
];

export default function ProgramCategories() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="categories" className="py-24 bg-gradient-to-b from-background to-muted/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Explore Program Categories
          </h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Choose your path to career transformation with industry-leading programs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="relative group"
            >
              <div className="bg-card rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full border border-border hover:border-transparent overflow-hidden">
                {/* Gradient overlay on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-3xl`}
                />

                <div className="relative z-10">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <category.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-extrabold mb-3">{category.title}</h3>
                  <p className="text-foreground/70 mb-6">{category.description}</p>

                  {/* Hover content */}
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{
                      opacity: hoveredIndex === index ? 1 : 0,
                      height: hoveredIndex === index ? "auto" : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4 overflow-hidden"
                  >
                    <div>
                      <h4 className="font-bold text-sm mb-2 text-foreground/80">
                        Top Roles
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {category.roles.map((role) => (
                          <span
                            key={role}
                            className="text-xs bg-muted px-3 py-1 rounded-full font-medium"
                          >
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-bold text-sm mb-2 text-foreground/80">
                        Tools Taught
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {category.tools.map((tool) => (
                          <span
                            key={tool}
                            className="text-xs bg-muted px-3 py-1 rounded-full font-medium"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2">
                      <span className="text-sm font-bold text-green-600">
                        Avg Salary Uplift: {category.salaryUplift}
                      </span>
                    </div>
                  </motion.div>

                  {/* Static preview when not hovered */}
                  {hoveredIndex !== index && (
                    <div className="text-sm text-foreground/60 mt-4">
                      Hover to see details →
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
