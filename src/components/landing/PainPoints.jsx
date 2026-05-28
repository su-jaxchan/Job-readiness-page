import React from "react";
import { motion } from "framer-motion";
import { Frown, MailX, HelpCircle, Clock } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";
import { t } from "@/lib/translations";

const PAIN_IMAGE = "https://media.base44.com/images/public/6a16ac4e8c01e1b0b44f77e7/b6e1dabeb_generated_image.png";



export default function PainPoints() {
  const { lang } = useLang();
  const pains = [
    { icon: MailX, title: t(lang, "pain_1_title"), desc: t(lang, "pain_1_desc") },
    { icon: Frown, title: t(lang, "pain_2_title"), desc: t(lang, "pain_2_desc") },
    { icon: HelpCircle, title: t(lang, "pain_3_title"), desc: t(lang, "pain_3_desc") },
    { icon: Clock, title: t(lang, "pain_4_title"), desc: t(lang, "pain_4_desc") },
  ];
  return (
    <section className="py-20 md:py-28 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">{t(lang, "pain_label")}</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            {t(lang, "pain_h2")} <span className="text-accent">{t(lang, "pain_h2_highlight")}</span>{t(lang, "pain_h2_end")}
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img src={PAIN_IMAGE} alt="Graduate feeling anxious about career" className="w-full h-auto" />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-destructive text-destructive-foreground rounded-xl p-4 shadow-lg">
              <p className="font-heading font-bold text-2xl">73%</p>
              <p className="text-sm opacity-90">{t(lang, "pain_stat")}</p>
            </div>
          </motion.div>

          <div className="space-y-6">
            {pains.map((pain, index) => (
              <motion.div
                key={pain.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-4 p-5 rounded-xl bg-card border border-border hover:border-accent/30 hover:shadow-md transition-all duration-300"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
                  <pain.icon className="w-6 h-6 text-destructive" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground text-lg">{pain.title}</h3>
                  <p className="text-muted-foreground text-sm mt-1 leading-relaxed">{pain.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-xl md:text-2xl font-heading font-semibold text-foreground">
            {t(lang, "pain_footer")}<br />
            <span className="text-secondary">{t(lang, "pain_footer_highlight")}</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}