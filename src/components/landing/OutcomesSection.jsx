import React from "react";
import { motion } from "framer-motion";
import { BrainCircuit, Award, FileSearch, Briefcase, Users, Headphones } from "lucide-react";

const outcomes = [
  {
    icon: BrainCircuit,
    title: "AI Job & Internship Matching",
    description: "Our AI engine scans thousands of openings and matches you to roles that fit your new skills — included FREE with your bundle.",
  },
  {
    icon: Award,
    title: "Professional Certificates",
    description: "Earn industry-recognized certificates from IBM, AWS, Deloitte & more that make your resume stand out instantly.",
  },
  {
    icon: FileSearch,
    title: "Resume & LinkedIn Optimization",
    description: "ATS-friendly resume templates and LinkedIn profile optimization to get noticed by top recruiters.",
  },
  {
    icon: Briefcase,
    title: "Interview Preparation",
    description: "Mock interviews, common questions bank, and confidence-building techniques used by career coaches worldwide.",
  },
  {
    icon: Users,
    title: "Community & Networking",
    description: "Join 227,000+ students and alumni. Share opportunities, get referrals, and never job-hunt alone again.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description: "Priority access to our support team. Got stuck? We're here to help you every step of the way.",
  },
];

export default function OutcomesSection() {
  return (
    <section className="py-20 md:py-28 bg-primary relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">
            What You Get
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Everything You Need to{" "}
            <span className="text-secondary">Get Hired</span>
          </h2>
          <p className="mt-5 text-lg text-white/60">
            It's not just courses — it's a complete career launchpad designed to get you from graduate to employed.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {outcomes.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 hover:bg-white/10 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-4">
                <item.icon className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="font-heading font-bold text-white text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-white/60 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}