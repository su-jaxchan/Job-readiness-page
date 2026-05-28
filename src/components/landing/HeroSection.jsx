import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Star, Users, ShieldCheck, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { useLang } from "@/lib/LanguageContext";
import { t } from "@/lib/translations";
import { SITE_HEADER_CONFIG } from "@/lib/site-header-config";
import { cn } from "@/lib/utils";

const HERO_IMAGE = "/__generated_images__/img_554a3de1c32f.png";

const SectionNavLink = ({ link, active }) => (
  <a
    href={link.href}
    className={cn(
      "inline-flex items-center justify-center rounded-full px-4 py-2 text-[13px] font-medium tracking-[0.01em] transition-all duration-200 sm:px-5 sm:py-2.5 sm:text-[14px]",
      active
        ? "border border-white/14 bg-white/16 text-white shadow-[0_10px_24px_rgba(0,0,0,0.16)] backdrop-blur-xl"
        : "text-white hover:bg-white/12 hover:text-white"
    )}
  >
    {link.label}
  </a>
);

export default function HeroSection() {
  const { lang } = useLang();
  const [count, setCount] = useState(227000);
  const location = useLocation();
  const { platformNavLinks } = SITE_HEADER_CONFIG;

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => prev + Math.floor(Math.random() * 3));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-start overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={HERO_IMAGE} alt="Young professionals ready for their careers" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-primary/40" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-secondary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/15 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[72px] pb-16 md:pt-[56px] md:pb-16">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-10 hidden lg:flex w-full justify-center"
          >
            <div className="inline-flex max-w-full rounded-full border border-white/10 bg-white/8 px-1.5 py-1 shadow-[0_14px_40px_rgba(0,0,0,0.12)] backdrop-blur-2xl sm:px-2 sm:py-1.5">
              <div className="flex flex-wrap items-center justify-center gap-1">
                {platformNavLinks.map((link) => {
                  const hashTarget = link.href.replace("/", "");
                  const active = hashTarget !== "#courses" && location.hash === hashTarget;
                  return <SectionNavLink key={link.label} link={link} active={active} />;
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-3 bg-secondary/20 text-secondary border-secondary/30 px-3 py-1 text-xs sm:text-sm font-medium">
              <Zap className="w-3 h-3 mr-1.5" />
              {t(lang, "hero_badge")}
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
          >
            {t(lang, "hero_h1_a")}{" "}
            <span className="text-secondary">{t(lang, "hero_h1_highlight")}</span>{" "}
            {t(lang, "hero_h1_b")}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-base md:text-xl text-white/80 leading-relaxed max-w-2xl"
          >
            {t(lang, "hero_desc_1")}<br />
            {t(lang, "hero_desc_2")} <strong className="text-secondary">$59</strong>{" "}
            <span className="line-through text-white/50">{t(lang, "hero_save")}</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 flex flex-col gap-3"
          >
            <a href="#pricing" className="w-full">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-base sm:text-lg px-6 py-5 sm:py-6 rounded-full font-bold animate-pulse-glow shadow-lg shadow-secondary/25 w-full">
                {t(lang, "hero_cta")}
                <ArrowRight className="ml-2 w-5 h-5 flex-shrink-0" />
              </Button>
            </a>
            <a href="#courses" className="w-full">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 text-base sm:text-lg px-6 py-5 rounded-full w-full">
                {t(lang, "hero_courses_btn")}
              </Button>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-3 sm:gap-6"
          >
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-secondary flex-shrink-0" />
              <span className="text-white/90 text-sm font-medium">{count.toLocaleString()}+ {t(lang, "hero_students")}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <span className="text-white/90 text-sm font-medium">{t(lang, "hero_rating")}</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-secondary flex-shrink-0" />
              <span className="text-white/90 text-sm font-medium">{t(lang, "hero_guarantee")}</span>
            </div>
          </motion.div>

          {/* Partner logos strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-8 pt-6 border-t border-white/10"
          >
            <p className="text-white/50 text-xs uppercase tracking-widest mb-3">{t(lang, "hero_trusted")}</p>
            <div className="flex flex-wrap items-center gap-5 sm:gap-8">
              {[
                { name: "IBM", logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg" },
                { name: "AWS", logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg" },
                { name: "Deloitte", logo: "https://media.base44.com/images/public/6a16ac4e8c01e1b0b44f77e7/79dd447d2_DeloitteLogoWhite.png" },
                { name: "TPQI", logo: null },
                { name: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
              ].map(({ name, logo }) => (
                logo
                  ? <img key={name} src={logo} alt={name} className={`w-auto object-contain opacity-70 ${name === "Deloitte" ? "h-[18px] sm:h-[18px]" : "h-5 sm:h-6 brightness-0 invert"}`} />
                  : <span key={name} className="text-white/60 font-heading font-bold text-base sm:text-lg tracking-wide">{name}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}