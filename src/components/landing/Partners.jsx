import React from "react";
import { motion } from "framer-motion";
import { useLang } from "@/lib/LanguageContext";
import { t } from "@/lib/translations";

const partnerData = [
  { name: "IBM", descKey: "partner_ibm_desc", logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg", dark: false },
  { name: "AWS", descKey: "partner_aws_desc", logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg", dark: false },
  { name: "TPQI", descKey: "partner_tpqi_desc", logo: null, dark: false },
  { name: "Deloitte", descKey: "partner_deloitte_desc", logo: "https://media.base44.com/images/public/6a16ac4e8c01e1b0b44f77e7/f5644d464_DeloitteLogoBlack.png", dark: false },
  { name: "Google", descKey: "partner_google_desc", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg", dark: false },
];

export default function Partners() {
  const { lang } = useLang();
  return (
    <section id="partners" className="py-20 md:py-24 bg-muted/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">{t(lang, "partners_label")}</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
            {t(lang, "partners_h2")}
          </h2>
          <p className="mt-4 text-muted-foreground">
            {t(lang, "partners_sub")}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {partnerData.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-card rounded-xl border border-border p-6 text-center hover:border-primary/20 hover:shadow-md transition-all duration-300"
            >
              {partner.logo ? (
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className={`h-7 w-auto mx-auto object-contain ${partner.name === "Deloitte" ? "mix-blend-multiply" : ""}`}
                  style={partner.name === "Deloitte" ? { maxHeight: "28px" } : {}}
                />
              ) : (
                <p className="font-heading font-bold text-xl text-foreground">{partner.name}</p>
              )}
              <p className="text-muted-foreground text-xs mt-2">{t(lang, partner.descKey)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}