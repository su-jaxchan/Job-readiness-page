import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Check, ArrowRight, Clock, ShieldCheck, CreditCard, Smartphone, Banknote, Zap
} from "lucide-react";
import { useLang } from "@/lib/LanguageContext";
import { t } from "@/lib/translations";
import { useCheckout } from "@/lib/useCheckout";
export default function PricingSection() {
  const { lang } = useLang();
  const { handleCheckout, loading } = useCheckout();
  const [days, setDays] = useState(21);
  const [hours, setHours] = useState(14);
  const [minutes, setMinutes] = useState(32);
  const [seconds, setSeconds] = useState(45);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds(prev => {
        if (prev <= 0) {
          setMinutes(m => {
            if (m <= 0) {
              setHours(h => {
                if (h <= 0) {
                  setDays(d => Math.max(0, d - 1));
                  return 23;
                }
                return h - 1;
              });
              return 59;
            }
            return m - 1;
          });
          return 59;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const includes = [
    t(lang, "pricing_inc_1"),
    t(lang, "pricing_inc_2"),
    t(lang, "pricing_inc_3"),
    t(lang, "pricing_inc_4"),
    t(lang, "pricing_inc_5"),
    t(lang, "pricing_inc_6"),
    t(lang, "pricing_inc_7"),
    t(lang, "pricing_inc_8"),
  ];

  return (
    <section id="pricing" className="py-20 md:py-28 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">{t(lang, "pricing_label")}</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            {t(lang, "pricing_h2")}
          </h2>
        </motion.div>

        {/* Countdown timer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-full mb-12"
        >
          <div className="bg-primary rounded-2xl p-5 sm:p-6 text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Clock className="w-4 h-4 text-secondary" />
              <p className="text-white/80 text-sm font-medium">{t(lang, "pricing_timer_label")}</p>
            </div>
            <div className="flex justify-center gap-2 sm:gap-3">
              {[
                { value: days, label: t(lang, "pricing_days") },
                { value: hours, label: t(lang, "pricing_hours") },
                { value: minutes, label: t(lang, "pricing_min") },
                { value: seconds, label: t(lang, "pricing_sec") },
              ].map(item => (
                <div key={item.label} className="bg-white/10 rounded-xl px-3 sm:px-4 py-3 flex-1 sm:flex-none sm:min-w-[70px]">
                  <p className="font-heading text-2xl sm:text-3xl font-bold text-white">{String(item.value).padStart(2, "0")}</p>
                  <p className="text-white/50 text-xs mt-1">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Pricing card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl mx-auto"
        >
          <div className="relative bg-card rounded-3xl border-2 border-secondary shadow-2xl shadow-secondary/10 overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-secondary via-accent to-secondary" />

            <div className="p-6 sm:p-8 md:p-10">
              <Badge className="bg-secondary/15 text-secondary border-secondary/30 mb-4">
                <Zap className="w-3 h-3 mr-1" />
                {t(lang, "pricing_badge")}
              </Badge>

              <h3 className="font-heading text-2xl font-bold text-foreground">{t(lang, "pricing_title")}</h3>
              <p className="text-muted-foreground mt-2">{t(lang, "pricing_subtitle")}</p>

              <div className="mt-6 flex items-baseline gap-2 sm:gap-3 flex-wrap">
                <span className="text-muted-foreground line-through text-xl sm:text-2xl">$999</span>
                <span className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold text-foreground">$59</span>
                <span className="text-muted-foreground text-sm">{t(lang, "pricing_one_time")}</span>
              </div>

              <p className="mt-2 text-sm text-secondary font-medium flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                {t(lang, "pricing_subsidized")}
              </p>

              <div className="mt-8 space-y-3">
                {includes.map(item => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-secondary/15 flex items-center justify-center mt-0.5">
                      <Check className="w-3 h-3 text-secondary" />
                    </div>
                    <span className="text-foreground text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <Button
                size="lg"
                onClick={handleCheckout}
                disabled={loading}
                className="w-full mt-8 bg-secondary text-secondary-foreground hover:bg-secondary/90 text-base sm:text-lg py-5 sm:py-6 rounded-full font-bold animate-pulse-glow shadow-lg shadow-secondary/25"
              >
                {loading ? "Redirecting..." : t(lang, "pricing_cta")}
                {!loading && <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />}
              </Button>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-muted-foreground text-xs">
                <span className="flex items-center gap-1"><CreditCard className="w-3.5 h-3.5" /> Credit Card</span>
                <span className="flex items-center gap-1"><Smartphone className="w-3.5 h-3.5" /> GrabPay / GCash</span>
                <span className="flex items-center gap-1"><Banknote className="w-3.5 h-3.5" /> Bank Transfer</span>
              </div>

              <p className="mt-4 text-center text-xs text-muted-foreground">
                {t(lang, "pricing_guarantee")}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}