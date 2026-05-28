import React from "react";
import { motion } from "framer-motion";
import { Frown, MailX, HelpCircle, TrendingDown } from "lucide-react";

const painPoints = [
  {
    icon: MailX,
    title: "Endless Rejection Emails",
    description: "You've applied to 50+ jobs and only get automated \"We'll keep your resume on file\" replies.",
  },
  {
    icon: Frown,
    title: "Feeling Lost & Anxious",
    description: "Everyone around you seems to have a plan. You're stuck wondering — what am I even qualified for?",
  },
  {
    icon: TrendingDown,
    title: "Degree Isn't Enough Anymore",
    description: "Employers want practical skills, certifications, and experience — not just a diploma.",
  },
  {
    icon: HelpCircle,
    title: "No Clear Direction",
    description: "You don't know which skills to learn, which jobs to target, or how to even start.",
  },
];

export default function ProblemSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">
            Sound Familiar?
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            Graduating Was Supposed to Be{" "}
            <span className="text-accent">the Beginning…</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            But instead, you're stuck in an endless loop of job applications, ghosting, and self-doubt. You're not alone — millions of graduates across Southeast Asia feel the exact same way.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {painPoints.map((point, i) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card rounded-2xl p-6 border border-border hover:border-destructive/30 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mb-4 group-hover:bg-destructive/20 transition-colors">
                <point.icon className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="font-heading font-bold text-foreground text-lg mb-2">
                {point.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-14"
        >
          <p className="text-xl font-heading font-bold text-foreground">
            What if there was a faster, proven way to{" "}
            <span className="text-secondary">bridge the gap</span>?
          </p>
        </motion.div>
      </div>
    </section>
  );
}