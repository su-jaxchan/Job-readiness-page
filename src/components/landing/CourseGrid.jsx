import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { useLang } from "@/lib/LanguageContext";
import { t } from "@/lib/translations";
import { useLocation } from "react-router-dom";
import {
  Brain, BarChart3, Shield, Monitor, Mic,
  FileText, Users, Rocket, Globe, Code, Database,
  Lightbulb, Target, Presentation, BookOpen, Award
} from "lucide-react";

const courses = [
  { icon: Brain, title: "AI Foundations & Responsible Use", partner: "AWS" },
  { icon: Users, title: "Teamwork & Communication", partner: "Tessa Grint" },
  { icon: Lightbulb, title: "Conflict Resolution", partner: "Tessa Grint" },
  { icon: Globe, title: "Emotional Intelligence", partner: "Tessa Grint" },
  { icon: FileText, title: "Professional Email Writing", partner: "SkillUp" },
  { icon: Monitor, title: "Google Sheets", partner: "SkillUp" },
  { icon: Rocket, title: "Google Workspace", partner: "SkillUp" },
  { icon: Target, title: "Time Management", partner: "SkillUp" },
  { icon: Shield, title: "Cybersecurity", partner: "IBM" },
  { icon: Code, title: "How to Spot a Phishing Campaign", partner: "Deloitte" },
  { icon: BarChart3, title: "Data Analytics & Visualization", partner: "AWS" },
  { icon: Presentation, title: "Deloitte Modern Work", partner: "Deloitte" },
  { icon: Award, title: "From Student to Professional", partner: "SkillUp" },
  { icon: Database, title: "Resume Building", partner: "SkillUp" },
  { icon: Mic, title: "Interview Preparations", partner: "SkillUp" },
  { icon: BookOpen, title: "Job-Search Strategies", partner: "SkillUp" },
  { icon: Globe, title: "Personal Branding", partner: "SkillUp" },
];

const partnerLogos = {
  IBM: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
  AWS: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
  Deloitte: "https://media.base44.com/images/public/6a16ac4e8c01e1b0b44f77e7/79dd447d2_DeloitteLogoWhite.png",
  Google: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
};

function PartnerLogo({ name }) {
  const logo = partnerLogos[name];
  if (logo) {
    return (
      <div className="flex items-center gap-1.5 mt-1">
        <span className="text-white/30 text-xs">by</span>
        <img src={logo} alt={name} className={`w-auto object-contain opacity-40 ${name === "Deloitte" ? "h-[11px]" : "h-3.5 brightness-0 invert"}`} />
      </div>
    );
  }
  return <p className="text-white/40 text-xs mt-1">by {name}</p>;
}

const tagColors = {
  Hot: "bg-destructive text-destructive-foreground",
  Popular: "bg-accent text-accent-foreground",
  New: "bg-secondary text-secondary-foreground",
};

export default function CourseGrid() {
  const { lang } = useLang();
  const location = useLocation();
  const searchTerm = useMemo(() => new URLSearchParams(location.search).get("search")?.trim().toLowerCase() ?? "", [location.search]);
  const visibleCourses = useMemo(() => {
    if (!searchTerm) return courses;
    return courses.filter((course) => {
      const titleMatch = course.title.toLowerCase().includes(searchTerm);
      const partnerMatch = course.partner.toLowerCase().includes(searchTerm);
      return titleMatch || partnerMatch;
    });
  }, [searchTerm]);

  return (
    <section id="courses" className="py-20 md:py-28 bg-primary relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/40 to-transparent" />
      <div className="absolute top-20 right-10 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-60 h-60 bg-secondary/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">{t(lang, "courses_label")}</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            {t(lang, "courses_h2_a")}<br />
            <span className="text-secondary">{t(lang, "courses_h2_b")}</span>
          </h2>
          <p className="mt-4 text-white/60 text-lg">
            {t(lang, "courses_sub")}
          </p>
        </motion.div>

        {searchTerm && (
          <p className="mb-6 text-center text-sm text-white/70">
            Showing results for <strong className="text-white">"{searchTerm}"</strong>
          </p>
        )}

        {visibleCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {visibleCourses.map((course, index) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.03 }}
                className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:bg-white/10 hover:border-secondary/30 transition-all duration-300"
              >
                {course.tag && (
                  <Badge className={`absolute top-3 right-3 text-xs ${tagColors[course.tag]}`}>
                    {course.tag}
                  </Badge>
                )}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-secondary/15 flex items-center justify-center group-hover:bg-secondary/25 transition-colors">
                    <course.icon className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-white text-sm">{course.title}</h3>
                    <PartnerLogo name={course.partner} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-white/10 bg-white/5 p-8 text-center text-white/80">
            No courses matched your search. Try a different keyword.
          </div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-white/50 text-sm">
            {t(lang, "courses_cert")} <strong className="text-white/80">{t(lang, "courses_cert_bold")}</strong> {t(lang, "courses_cert_end")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}