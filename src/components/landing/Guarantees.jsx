import React from "react";
import { motion } from "framer-motion";
import { Bot, Award, FileText, Building2, ShieldCheck, Headphones } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";
import { t } from "@/lib/translations";



export default function Guarantees() {
  const { lang } = useLang();
  const guarantees = [
    { icon: Bot, title: t(lang, "g_1_title"), desc: t(lang, "g_1_desc"), highlight: true },
    { icon: Award, title: t(lang, "g_2_title"), desc: t(lang, "g_2_desc") },
    { icon: FileText, title: t(lang, "g_3_title"), desc: t(lang, "g_3_desc") },
    { icon: Building2, title: t(lang, "g_4_title"), desc: t(lang, "g_4_desc") },
    { icon: ShieldCheck, title: t(lang, "g_5_title"), desc: t(lang, "g_5_desc") },
    { icon: Headphones, title: t(lang, "g_6_title"), desc: t(lang, "g_6_desc") },
  ];
  return (
    <section className="py-20 md:py-28 bg-muted/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">{t(lang, "guarantees_label")}</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            {t(lang, "guarantees_h2_a")} <span className="text-accent">{t(lang, "guarantees_h2_student")}</span> {t(lang, "guarantees_h2_to")} <span className="text-secondary">{t(lang, "guarantees_h2_pro")}</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guarantees.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className={`rounded-2xl p-7 transition-all duration-300 hover:shadow-lg ${
                item.highlight
                  ? "bg-primary text-white border-2 border-secondary/30"
                  : "bg-card border border-border hover:border-primary/20"
              }`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                item.highlight ? "bg-secondary/20" : "bg-primary/5"
              }`}>
                <item.icon className={`w-6 h-6 ${item.highlight ? "text-secondary" : "text-primary"}`} />
              </div>
              <h3 className={`font-heading font-semibold text-lg ${item.highlight ? "text-white" : "text-foreground"}`}>
                {item.title}
              </h3>
              <p className={`text-sm mt-2 leading-relaxed ${item.highlight ? "text-white/70" : "text-muted-foreground"}`}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}