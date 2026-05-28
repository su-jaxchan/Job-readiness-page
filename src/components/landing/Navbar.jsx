import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "@/lib/LanguageContext";
import { t } from "@/lib/translations";

export default function Navbar() {
  const { lang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: t(lang, "nav_courses"), href: "#courses" },
    { label: t(lang, "nav_pricing"), href: "#pricing" },
    { label: t(lang, "nav_partners"), href: "#partners" },
    { label: t(lang, "nav_success"), href: "#proof" },
  ];

  const { setLang } = useLang();

  const LangToggle = () => (
    <button
      onClick={() => setLang(lang === "en" ? "th" : "en")}
      className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border transition-colors ${scrolled ? "border-border text-muted-foreground hover:text-foreground" : "border-white/30 text-white/70 hover:text-white"}`}
      title="Toggle language"
    >
      <span>{lang === "en" ? "🇬🇧" : "🇹🇭"}</span>
      <span>{lang === "en" ? "EN" : "TH"}</span>
    </button>
  );

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-3">
            <a href="#">
              <img
                src="https://media.base44.com/images/public/6a16ac4e8c01e1b0b44f77e7/df4dcbb2b_SKillUp-Logo_WG.png"
                alt="SkillUp Global"
                className="h-8 sm:h-10 w-auto"
              />
            </a>
            <a
              href="https://www.skillup.global"
              target="_blank"
              rel="noopener noreferrer"
              className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${scrolled ? "border-border text-muted-foreground hover:text-foreground hover:border-foreground/40" : "border-white/30 text-white/70 hover:text-white hover:border-white/60"}`}
            >
              ← skillup.global
            </a>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {links.map(link => (
              <a key={link.href} href={link.href} className={`text-sm font-medium transition-colors hover:text-secondary ${scrolled ? "text-muted-foreground" : "text-white/80"}`}>
                {link.label}
              </a>
            ))}
            <LangToggle />
            <a href="#pricing">
              <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold px-6 rounded-full">
                {t(lang, "nav_enrol")}
              </Button>
            </a>
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <LangToggle />
            <button onClick={() => setMobileOpen(!mobileOpen)} className={`${scrolled ? "text-foreground" : "text-white"}`}>
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-border"
          >
            <div className="px-4 py-4 space-y-3">
              {links.map(link => (
                <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-foreground py-2">
                  {link.label}
                </a>
              ))}
              <a href="#pricing" onClick={() => setMobileOpen(false)}>
                <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold rounded-full">
                  {t(lang, "nav_enrol")}
                </Button>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}