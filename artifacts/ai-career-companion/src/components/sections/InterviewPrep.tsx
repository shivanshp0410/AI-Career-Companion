import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ChevronDown, ChevronUp, Lightbulb } from "lucide-react";

const tips = [
  "Use the STAR method (Situation, Task, Action, Result) for behavioral questions.",
  "Research the company and role thoroughly before every interview.",
  "Prepare 3–5 thoughtful questions to ask your interviewer.",
  "Practice answering questions out loud, not just in your head.",
  "Follow up with a thank-you email within 24 hours of your interview.",
  "Quantify your achievements wherever possible — numbers stand out.",
];

const qas = [
  {
    role: "General",
    color: "bg-violet-50 text-violet-700 border-violet-200",
    questions: [
      {
        q: "Tell me about yourself.",
        a: "Keep it professional and structured: who you are, what you've studied or done, and why you're excited about this role. Aim for 60–90 seconds. End with enthusiasm for the opportunity.",
      },
      {
        q: "What is your greatest weakness?",
        a: "Pick a real but non-critical weakness, explain what you've done to address it, and show growth. Avoid clichés like 'I work too hard.' Honest and self-aware wins every time.",
      },
    ],
  },
  {
    role: "Technical",
    color: "bg-blue-50 text-blue-700 border-blue-200",
    questions: [
      {
        q: "Explain how you would design a URL shortener.",
        a: "Walk through your reasoning step by step: requirements gathering, high-level architecture (API, database, hashing), scalability considerations, and trade-offs. Show that you think before you code.",
      },
      {
        q: "What is the difference between SQL and NoSQL databases?",
        a: "SQL is relational, structured, and ACID-compliant — great for complex queries. NoSQL is flexible, schema-less, and horizontally scalable — better for large-scale, varied data. Choose based on your data model and scale needs.",
      },
    ],
  },
  {
    role: "Behavioral",
    color: "bg-amber-50 text-amber-700 border-amber-200",
    questions: [
      {
        q: "Describe a time you faced a conflict with a teammate.",
        a: "Use STAR. Focus on how you communicated openly, sought to understand their perspective, and found a constructive path forward. Emphasize the outcome and what you learned.",
      },
      {
        q: "Tell me about a project you're proud of.",
        a: "Pick something with real impact. Describe the challenge, your specific contribution, and the measurable result. If it was a team project, credit others while highlighting your unique role.",
      },
    ],
  },
];

function QAItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left bg-card hover:bg-muted/50 transition-colors"
        data-testid="button-qa-toggle"
      >
        <span className="font-semibold text-sm pr-4">{q}</span>
        {open ? <ChevronUp size={16} className="flex-shrink-0 text-muted-foreground" /> : <ChevronDown size={16} className="flex-shrink-0 text-muted-foreground" />}
      </button>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.2 }}
          className="px-5 pb-4 bg-muted/30 border-t"
        >
          <p className="text-sm text-muted-foreground leading-relaxed pt-3">{a}</p>
        </motion.div>
      )}
    </div>
  );
}

export default function InterviewPrep() {
  return (
    <section id="interview" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Interview Preparation
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Walk in ready. Walk out confident.
          </h2>
          <p className="text-lg text-muted-foreground">
            Most interviews test the same things. Learn the patterns and you'll never be caught off guard.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <Lightbulb size={20} className="text-amber-500" />
              <h3 className="text-xl font-bold">Essential Tips</h3>
            </div>
            <ul className="space-y-4">
              {tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-3" data-testid={`text-tip-${i}`}>
                  <CheckCircle2 size={18} className="text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 p-5 bg-primary/5 border border-primary/20 rounded-2xl">
              <p className="text-sm font-semibold text-primary mb-1">Pro tip from CareerBot</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Interviewers are not looking for perfection. They're looking for how you think, communicate under pressure, and handle uncertainty. Practice thinking out loud.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {qas.map((group) => (
              <div key={group.role}>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border mb-3 ${group.color}`}>
                  {group.role}
                </span>
                <div className="space-y-3">
                  {group.questions.map((item) => (
                    <QAItem key={item.q} q={item.q} a={item.a} />
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
