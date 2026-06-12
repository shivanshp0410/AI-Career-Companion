import React from 'react';
import { motion } from 'framer-motion';
import { Target, Map, Trophy } from 'lucide-react';

const features = [
  {
    icon: <Target size={32} className="text-primary" />,
    title: "Discover Paths",
    description: "Explore high-growth tech careers tailored to your interests and strengths."
  },
  {
    icon: <Map size={32} className="text-secondary" />,
    title: "Build Your Roadmap",
    description: "Follow clear, step-by-step skill progressions from beginner to advanced."
  },
  {
    icon: <Trophy size={32} className="text-primary" />,
    title: "Prep for Success",
    description: "Master interviews with role-specific tips and common Q&A practices."
  }
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Clarity in a noisy world</h2>
          <p className="text-lg text-muted-foreground">
            Figuring out your career shouldn't feel like guessing. We cut through the noise to give you exactly what you need: clear paths, practical roadmaps, and actionable advice.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card p-8 rounded-2xl shadow-sm border hover:shadow-md transition-shadow"
            >
              <div className="bg-muted w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
