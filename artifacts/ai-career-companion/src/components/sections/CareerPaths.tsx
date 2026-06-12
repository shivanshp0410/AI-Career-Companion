import { motion } from "framer-motion";
import { Brain, BarChart2, Globe, Layers, Palette, ArrowRight, DollarSign, Briefcase } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const careers = [
  {
    icon: Brain,
    title: "AI Engineer",
    description: "Build intelligent systems that learn, reason, and solve complex problems at scale.",
    industry: "Machine Learning / AI",
    salary: "$95k – $160k",
    skills: ["Python", "TensorFlow", "PyTorch", "ML"],
    color: "from-violet-500/20 to-indigo-500/10",
    accent: "text-violet-600",
    badge: "bg-violet-50 text-violet-700 border-violet-200",
  },
  {
    icon: BarChart2,
    title: "Data Analyst",
    description: "Turn raw data into strategic decisions that shape business direction and growth.",
    industry: "Business Intelligence",
    salary: "$60k – $100k",
    skills: ["SQL", "Python", "Tableau", "Statistics"],
    color: "from-amber-500/20 to-yellow-500/10",
    accent: "text-amber-600",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    icon: Globe,
    title: "Web Developer",
    description: "Create the apps and websites that billions of people use every single day.",
    industry: "Software Engineering",
    salary: "$70k – $120k",
    skills: ["React", "Node.js", "CSS", "APIs"],
    color: "from-emerald-500/20 to-teal-500/10",
    accent: "text-emerald-600",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    icon: Layers,
    title: "Product Manager",
    description: "Lead product vision and strategy, bridging the gap between users and engineering.",
    industry: "Product / Strategy",
    salary: "$90k – $150k",
    skills: ["Agile", "Roadmapping", "Research", "Analytics"],
    color: "from-blue-500/20 to-cyan-500/10",
    accent: "text-blue-600",
    badge: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    icon: Palette,
    title: "UI/UX Designer",
    description: "Design experiences that feel effortless — the invisible architecture of great software.",
    industry: "Design / Product",
    salary: "$65k – $115k",
    skills: ["Figma", "User Research", "Prototyping", "Design Systems"],
    color: "from-rose-500/20 to-pink-500/10",
    accent: "text-rose-600",
    badge: "bg-rose-50 text-rose-700 border-rose-200",
  },
];

const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

export default function CareerPaths() {
  return (
    <section id="career-paths" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Explore Your Options
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Five paths worth knowing
          </h2>
          <p className="text-lg text-muted-foreground">
            Each role below is in high demand and accessible to students. Find the one that fits your strengths.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {careers.map((career, index) => {
            const Icon = career.icon;
            return (
              <motion.div
                key={career.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group relative bg-card border rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                data-testid={`card-career-${index}`}
              >
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${career.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                <div className="relative z-10 flex flex-col flex-1">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-muted mb-4`}>
                    <Icon size={24} className={career.accent} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{career.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">{career.description}</p>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <Briefcase size={14} />
                    <span>{career.industry}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground mb-4">
                    <DollarSign size={14} className={career.accent} />
                    <span>{career.salary}</span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {career.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`text-xs px-2 py-1 rounded-md border font-medium ${career.badge}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => scrollTo("skills")}
                    className={`flex items-center gap-1 text-sm font-semibold ${career.accent} hover:gap-2 transition-all`}
                    data-testid={`button-explore-${index}`}
                  >
                    Explore Path <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
