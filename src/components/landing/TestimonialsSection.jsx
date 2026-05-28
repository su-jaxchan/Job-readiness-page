import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const TESTIMONIAL_1 = "https://media.base44.com/images/public/6a16ac4e8c01e1b0b44f77e7/585c66183_generated_89ffe7a9.png";
const TESTIMONIAL_2 = "https://media.base44.com/images/public/6a16ac4e8c01e1b0b44f77e7/f936f138b_generated_9ba28284.png";
const TESTIMONIAL_3 = "https://media.base44.com/images/public/6a16ac4e8c01e1b0b44f77e7/8015a62b4_generated_bdad7770.png";

const testimonials = [
  {
    name: "Rina Putri",
    role: "Marketing Associate at Grab",
    location: "Jakarta, Indonesia",
    image: TESTIMONIAL_1,
    quote: "I was 8 months unemployed after graduating. After completing the SkillUp bundle, I got 3 interview calls in 2 weeks and landed my dream role at Grab. The AI job matching was a game changer!",
    stat: "Hired in 3 weeks",
  },
  {
    name: "Marcus Tan",
    role: "Data Analyst Intern at Shopee",
    location: "Kuala Lumpur, Malaysia",
    image: TESTIMONIAL_2,
    quote: "The IBM Data Analytics course gave me real skills employers wanted. Combined with the interview prep, I went from zero confidence to landing an internship at Shopee. Best $59 I've ever spent.",
    stat: "3 offers in 1 month",
  },
  {
    name: "Thao Nguyen",
    role: "Junior Developer at FPT Software",
    location: "Ho Chi Minh City, Vietnam",
    image: TESTIMONIAL_3,
    quote: "I almost gave up. 100+ applications, no replies. SkillUp didn't just teach me skills — it taught me how to market myself. The resume optimization module alone was worth 10x the price.",
    stat: "From 0 to hired in 6 weeks",
  },
];

const stats = [
  { value: "87%", label: "Got hired or interned within 3 months" },
  { value: "227K+", label: "Students already trained" },
  { value: "4.8★", label: "Average student rating" },
  { value: "56+", label: "Countries represented" },
];

export default function TestimonialsSection() {
  return (
    <section id="results" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">
            Real Results
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            Graduates Who{" "}
            <span className="text-secondary">Changed Their Story</span>
          </h2>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-card rounded-2xl border border-border p-5 text-center">
              <p className="font-heading font-black text-3xl text-primary">{s.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-card rounded-2xl border border-border p-6 hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              <Quote className="w-8 h-8 text-secondary/30 mb-4" />
              <p className="text-sm text-foreground leading-relaxed flex-1">
                "{t.quote}"
              </p>
              <div className="mt-6 flex items-center gap-2 mb-4">
                {Array(5).fill(0).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-secondary text-secondary" />
                ))}
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-sm text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                  <p className="text-xs text-muted-foreground">{t.location}</p>
                </div>
              </div>
              <div className="mt-4 bg-secondary/10 rounded-lg px-3 py-2 text-center">
                <p className="text-xs font-bold text-secondary">{t.stat}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}