import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "How do I choose the right career path?",
    a: "Start by mapping your natural interests and strengths. Think about whether you prefer working with data, building things, designing experiences, leading strategy, or teaching machines to think. Try small projects in 2–3 areas before committing. Talk to people doing those roles — real conversations are worth more than any quiz.",
  },
  {
    q: "What skills are most in-demand right now?",
    a: "Across tech roles, the most consistently in-demand skills are: Python, SQL, cloud basics (AWS/GCP), and communication. For AI/ML specifically, math fundamentals matter a lot. For web dev, React and TypeScript are dominant. Soft skills like problem-solving, documentation, and collaboration remain irreplaceable.",
  },
  {
    q: "How long does it take to become job-ready?",
    a: "With consistent effort (15–20 hours/week), most students reach an entry-level job-ready state in 6 to 9 months. If you already have a technical background, it can be less. The key is project-based learning — employers care more about what you've built than what you've watched.",
  },
  {
    q: "Do I need a computer science degree to get a tech job?",
    a: "No. Many successful engineers, designers, and analysts are self-taught or completed bootcamps. A degree helps — especially at large tech companies — but a strong portfolio and demonstrable skills can open the same doors. Focus on building real projects you can show to employers.",
  },
  {
    q: "What are the best free resources to learn tech skills?",
    a: "freeCodeCamp (web dev), fast.ai (AI/ML), Kaggle (data science), Coursera audit mode (structured courses from top universities), YouTube channels like Traversy Media and 3Blue1Brown, and The Odin Project for full-stack development. Start with one resource and go deep before jumping around.",
  },
  {
    q: "How do I build a portfolio without work experience?",
    a: "Personal projects are your portfolio. Build apps that solve real problems you care about. Contribute to open-source projects on GitHub. Participate in hackathons. For design, create case studies of redesigns you've done on existing products. For data, analyze a public dataset you find interesting. Quality beats quantity every time.",
  },
];

function FAQItem({ faq, index }: { faq: { q: string; a: string }; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="border-b last:border-b-0"
      data-testid={`faq-item-${index}`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between py-5 text-left gap-4 hover:text-primary transition-colors"
        data-testid={`button-faq-${index}`}
      >
        <span className="font-semibold text-base leading-snug">{faq.q}</span>
        <span className="flex-shrink-0 mt-0.5">
          {open ? (
            <Minus size={18} className="text-primary" />
          ) : (
            <Plus size={18} className="text-muted-foreground" />
          )}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="text-muted-foreground text-sm leading-relaxed pb-5 pr-8">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Frequently Asked
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Questions we hear all the time
          </h2>
          <p className="text-lg text-muted-foreground">
            Honest answers to the questions every student has but is sometimes afraid to ask.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto bg-card border rounded-2xl px-6 md:px-10 shadow-sm">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
