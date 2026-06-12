import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";

const tabs = [
  { id: "webdev", label: "Web Developer" },
  { id: "ai", label: "AI Engineer" },
  { id: "data", label: "Data Analyst" },
  { id: "pm", label: "Product Manager" },
  { id: "ux", label: "UI/UX Designer" },
];

type SkillLevel = { level: string; color: string; bg: string; skills: string[] };

const roadmaps: Record<string, { description: string; levels: SkillLevel[] }> = {
  webdev: {
    description: "From static pages to full-stack applications — web development has a clear, learnable path.",
    levels: [
      {
        level: "Beginner",
        color: "text-emerald-700",
        bg: "bg-emerald-50 border-emerald-200",
        skills: ["HTML Fundamentals", "CSS Styling", "JavaScript Basics", "Responsive Design", "Git & GitHub"],
      },
      {
        level: "Intermediate",
        color: "text-blue-700",
        bg: "bg-blue-50 border-blue-200",
        skills: ["React.js", "Node.js", "REST APIs", "SQL Databases", "Authentication", "Deployment (Vercel/Netlify)"],
      },
      {
        level: "Advanced",
        color: "text-violet-700",
        bg: "bg-violet-50 border-violet-200",
        skills: ["System Design", "CI/CD Pipelines", "Cloud (AWS/GCP)", "Performance Optimization", "Testing (Jest)", "Microservices"],
      },
    ],
  },
  ai: {
    description: "AI Engineering is math + code + creativity. Build the skills progressively and the opportunities follow.",
    levels: [
      {
        level: "Beginner",
        color: "text-emerald-700",
        bg: "bg-emerald-50 border-emerald-200",
        skills: ["Python Programming", "Linear Algebra", "Statistics & Probability", "Pandas & NumPy", "Data Visualization"],
      },
      {
        level: "Intermediate",
        color: "text-blue-700",
        bg: "bg-blue-50 border-blue-200",
        skills: ["Machine Learning (scikit-learn)", "Neural Networks", "TensorFlow / PyTorch", "Feature Engineering", "Model Evaluation"],
      },
      {
        level: "Advanced",
        color: "text-violet-700",
        bg: "bg-violet-50 border-violet-200",
        skills: ["Deep Learning Architectures", "NLP & LLMs", "MLOps & Model Deployment", "Distributed Training", "Research Paper Reading"],
      },
    ],
  },
  data: {
    description: "Data Analysts are the translators between raw numbers and business decisions.",
    levels: [
      {
        level: "Beginner",
        color: "text-emerald-700",
        bg: "bg-emerald-50 border-emerald-200",
        skills: ["Excel & Google Sheets", "SQL Basics", "Data Cleaning", "Basic Statistics", "Chart Creation"],
      },
      {
        level: "Intermediate",
        color: "text-blue-700",
        bg: "bg-blue-50 border-blue-200",
        skills: ["Python (Pandas, Matplotlib)", "Advanced SQL", "Tableau or Power BI", "A/B Testing", "Dashboard Building"],
      },
      {
        level: "Advanced",
        color: "text-violet-700",
        bg: "bg-violet-50 border-violet-200",
        skills: ["Predictive Analytics", "BigQuery / Snowflake", "Business Storytelling", "Statistical Modeling", "Data Pipelines (dbt)"],
      },
    ],
  },
  pm: {
    description: "Product Managers are generalists who lead with insight, not authority.",
    levels: [
      {
        level: "Beginner",
        color: "text-emerald-700",
        bg: "bg-emerald-50 border-emerald-200",
        skills: ["User Research Basics", "Writing User Stories", "Wireframing", "Agile Fundamentals", "Competitive Analysis"],
      },
      {
        level: "Intermediate",
        color: "text-blue-700",
        bg: "bg-blue-50 border-blue-200",
        skills: ["Product Roadmapping", "Stakeholder Management", "Data-Driven Decisions", "A/B Testing", "OKR Setting"],
      },
      {
        level: "Advanced",
        color: "text-violet-700",
        bg: "bg-violet-50 border-violet-200",
        skills: ["Go-to-Market Strategy", "Revenue Modeling", "Cross-Functional Leadership", "Enterprise PM", "Product Vision & Strategy"],
      },
    ],
  },
  ux: {
    description: "Great UX design is invisible — it feels so natural that users never notice it.",
    levels: [
      {
        level: "Beginner",
        color: "text-emerald-700",
        bg: "bg-emerald-50 border-emerald-200",
        skills: ["Figma Basics", "Design Principles", "Color & Typography", "User Interviews", "Sketching & Wireframing"],
      },
      {
        level: "Intermediate",
        color: "text-blue-700",
        bg: "bg-blue-50 border-blue-200",
        skills: ["Prototyping", "Usability Testing", "Information Architecture", "Design Systems", "Interaction Design"],
      },
      {
        level: "Advanced",
        color: "text-violet-700",
        bg: "bg-violet-50 border-violet-200",
        skills: ["Advanced Research Methods", "Accessibility (WCAG)", "Motion Design", "Design Strategy", "Cross-Platform Design"],
      },
    ],
  },
};

export default function SkillsRoadmap() {
  const [activeTab, setActiveTab] = useState("webdev");
  const current = roadmaps[activeTab];

  return (
    <section id="skills" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Skills Roadmap
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Know exactly what to learn next
          </h2>
          <p className="text-lg text-muted-foreground">
            Each role has a structured progression. Pick your path and follow the map.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              data-testid={`tab-skill-${tab.id}`}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 border ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground border-primary shadow-md"
                  : "bg-background text-muted-foreground border-border hover:border-primary hover:text-primary"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
              {current.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {current.levels.map((level, i) => (
                <div
                  key={level.level}
                  className="bg-card border rounded-2xl p-6 shadow-sm"
                  data-testid={`card-skill-level-${i}`}
                >
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold border mb-5 ${level.bg} ${level.color}`}>
                    <span className="w-5 h-5 rounded-full bg-current opacity-20 flex items-center justify-center text-xs font-black text-current">
                      {i + 1}
                    </span>
                    {level.level}
                  </div>

                  <ul className="space-y-3">
                    {level.skills.map((skill) => (
                      <li key={skill} className="flex items-start gap-2">
                        <ChevronRight size={16} className={`mt-0.5 flex-shrink-0 ${level.color}`} />
                        <span className="text-sm font-medium text-foreground">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
