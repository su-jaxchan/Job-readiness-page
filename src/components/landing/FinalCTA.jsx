import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Clock, CheckCircle } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";
import { t } from "@/lib/translations";
import { useCheckout } from "@/lib/useCheckout";
export default function FinalCTA() {
  const { lang } = useLang();
  const { handleCheckout, loading } = useCheckout();
  return (
    <section className="py-20 md:py-28 bg-primary relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 mb-8">
            <Clock className="w-4 h-4 text-secondary" />
            <span className="text-white/80 text-sm font-medium">{t(lang, "cta_urgency")}</span>
          </div>

          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
            {t(lang, "cta_h2_a")}<br />
            <span className="text-secondary">{t(lang, "cta_h2_b")}</span>
          </h2>

          <p className="mt-5 text-white/70 text-base sm:text-lg max-w-xl mx-auto">
            {t(lang, "cta_sub")}
          </p>

          <div className="mt-7 flex flex-col items-stretch sm:items-center gap-4 px-2 sm:px-0">
            <Button
              size="lg"
              onClick={handleCheckout}
              disabled={loading}
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-base sm:text-lg px-8 py-6 rounded-full font-bold animate-pulse-glow shadow-xl shadow-secondary/30 w-full sm:w-auto"
            >
              {loading ? "Redirecting..." : t(lang, "cta_btn")}
              {!loading && <ArrowRight className="ml-2 w-5 h-5 flex-shrink-0" />}
            </Button>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-white/60 text-sm">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-secondary" />
              {t(lang, "cta_guarantee")}
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-secondary" />
              {t(lang, "cta_access")}
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-secondary" />
              {t(lang, "cta_fees")}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}