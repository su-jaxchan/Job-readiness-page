import React from "react";
import { motion } from "framer-motion";

const partners = [
  { name: "IBM", sub: "Technology", logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg", dark: true },
  { name: "AWS", sub: "Cloud", logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg", dark: true },
  { name: "Deloitte", sub: "Consulting", logo: "https://upload.wikimedia.org/wikipedia/commons/5/56/Deloitte.svg", dark: true },
  { name: "TPQI", sub: "Qualifications", logo: null },
  { name: "SkillUp", sub: "Global", logo: null },
];

export default function PartnersSection() {
  return (
    <section id="partners" className="py-20 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">
            Backed by the Best
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">
            Trusted by World-Class Organizations
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Our courses are developed in partnership with leading global companies and education bodies to ensure every skill you learn is valued by employers.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6">
          {partners.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-background rounded-2xl border border-border p-6 flex flex-col items-center justify-center hover:border-primary/20 hover:shadow-md transition-all duration-300 w-36 h-24"
            >
              {p.logo ? (
                <img src={p.logo} alt={p.name} className="w-auto h-8 object-contain" />
              ) : (
                <>
                  <span className="font-heading font-bold text-2xl text-foreground">{p.name}</span>
                  <span className="text-xs text-muted-foreground mt-1">{p.sub}</span>
                </>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}