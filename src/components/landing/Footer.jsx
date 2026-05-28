import React from "react";
import { Link } from "react-router-dom";
import { useLang } from "@/lib/LanguageContext";
import { t } from "@/lib/translations";

export default function Footer() {
  const { lang } = useLang();
  return (
    <footer className="bg-foreground py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="mb-4">
              <img
                src="https://media.base44.com/images/public/6a16ac4e8c01e1b0b44f77e7/df4dcbb2b_SKillUp-Logo_WG.png"
                alt="SkillUp Global"
                className="h-10 w-auto"
              />
            </div>
            <p className="text-white/40 text-sm leading-relaxed">
              {t(lang, "footer_tagline")}
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-4">{t(lang, "footer_links")}</h4>
            <div className="space-y-2">
              {[
                { label: t(lang, "footer_nav_courses"), href: "#courses" },
                { label: t(lang, "footer_nav_pricing"), href: "#pricing" },
                { label: t(lang, "footer_nav_partners"), href: "#partners" },
                { label: t(lang, "footer_nav_success"), href: "#success-stories" },
                { label: t(lang, "footer_nav_faq"), href: "#faq" },
              ].map(link => (
                <a key={link.href} href={link.href} className="block text-white/40 text-sm hover:text-secondary transition-colors">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-4">{t(lang, "footer_contact")}</h4>
            <div className="space-y-2 text-white/40 text-sm">
              <p>contact@skillup.global</p>
              <p>{t(lang, "footer_address")}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col items-center gap-4 md:flex-row md:justify-between text-center md:text-left">
          <p className="text-white/30 text-xs">{t(lang, "footer_copyright")}</p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-white/30 text-xs">
            <Link to="/privacy" className="hover:text-white/60 transition-colors">{t(lang, "footer_privacy")}</Link>
            <Link to="/terms" className="hover:text-white/60 transition-colors">{t(lang, "footer_terms")}</Link>
            <Link to="/refund-policy" className="hover:text-white/60 transition-colors">{t(lang, "footer_refund")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}