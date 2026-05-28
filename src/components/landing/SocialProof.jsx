import React from "react";
import { motion } from "framer-motion";
import { Star, Quote, TrendingUp, Briefcase, GraduationCap } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";
import { t } from "@/lib/translations";

const SUCCESS_IMAGE = "/__generated_images__/img_bf030fc0a0ed.png";



const testimonialKeys = [
  { name: "Aisha M.", roleKey: "testimonial_1_role", countryKey: "testimonial_1_country", textKey: "testimonial_1_text", rating: 5 },
  { name: "Rizky A.", roleKey: "testimonial_2_role", countryKey: "testimonial_2_country", textKey: "testimonial_2_text", rating: 5 },
  { name: "Thảo N.", roleKey: "testimonial_3_role", countryKey: "testimonial_3_country", textKey: "testimonial_3_text", rating: 5 },
];

export default function SocialProof() {
  const { lang } = useLang();
  const testimonials = testimonialKeys.map(item => ({
    name: item.name,
    role: t(lang, item.roleKey),
    country: t(lang, item.countryKey),
    text: t(lang, item.textKey),
    rating: item.rating,
  }));
  const stats = [
    { icon: Briefcase, value: "12,400+", label: t(lang, "proof_stat_1_label") },
    { icon: TrendingUp, value: "89%", label: t(lang, "proof_stat_2_label") },
    { icon: GraduationCap, value: "227K+", label: t(lang, "proof_stat_3_label") },
  ];
  return (
    <section id="proof" className="py-20 md:py-28 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">{t(lang, "proof_label")}</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            {t(lang, "proof_h2_a")}<br />
            <span className="text-secondary">{t(lang, "proof_h2_b")}</span>
          </h2>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-primary rounded-2xl p-6 text-center"
            >
              <stat.icon className="w-7 h-7 text-secondary mx-auto mb-3" />
              <p className="font-heading text-3xl sm:text-4xl font-bold text-white">{stat.value}</p>
              <p className="text-white/60 text-sm mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-2xl border border-border p-6 hover:shadow-lg transition-shadow duration-300"
            >
              <Quote className="w-8 h-8 text-secondary/30 mb-4" />
              <p className="text-foreground text-sm leading-relaxed">{t.text}</p>
              <div className="flex items-center gap-1 mt-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-border">
                <p className="font-heading font-semibold text-foreground text-sm">{t.name}</p>
                <p className="text-secondary text-xs font-medium">{t.role}</p>
                <p className="text-muted-foreground text-xs mt-0.5">{t.country}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Success story banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden bg-primary"
        >
          {/* Decorative blobs */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-secondary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/2 w-60 h-60 bg-accent/15 rounded-full blur-3xl" />

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 p-7 sm:p-10 md:p-14 text-center md:text-left">
            <div className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-secondary/20 border-4 border-secondary/30 flex items-center justify-center text-2xl sm:text-3xl">
              🎓
            </div>
            <div>
              <p className="font-heading text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight">
                {t(lang, "proof_quote")}
              </p>
              <p className="text-white/60 mt-3 text-sm">{t(lang, "proof_quote_attr")}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}