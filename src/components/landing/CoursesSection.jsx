import React from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import {
  BrainCircuit, BarChart3, ShieldCheck, FileSpreadsheet,
  Presentation, Mic2, Briefcase, Code, Cloud, Globe,
  MessageSquare, Target, Lightbulb, Laptop, BookOpen,
  Rocket, Award
} from "lucide-react";

const courses = [
  { icon: BrainCircuit, name: "AI Foundations", tag: "IBM" },
  { icon: BarChart3, name: "Data Analytics Essentials", tag: "IBM" },
  { icon: ShieldCheck, name: "Cybersecurity Fundamentals", tag: "IBM" },
  { icon: FileSpreadsheet, name: "Excel & Office Mastery", tag: "Core" },
  { icon: Presentation, name: "From Student to Professional", tag: "Deloitte" },
  { icon: Mic2, name: "Interview Mastery", tag: "SkillUp" },
  { icon: Briefcase, name: "Resume & LinkedIn Optimization", tag: "SkillUp" },
  { icon: Code, name: "Web Development Basics", tag: "Core" },
  { icon: Cloud, name: "Cloud Computing Essentials", tag: "AWS" },
  { icon: Globe, name: "Digital Marketing Fundamentals", tag: "Core" },
  { icon: MessageSquare, name: "Business Communication", tag: "Deloitte" },
  { icon: Target, name: "Project Management Basics", tag: "Core" },
  { icon: Lightbulb, name: "Design Thinking & Innovation", tag: "Core" },
  { icon: Laptop, name: "Remote Work & Productivity", tag: "SkillUp" },
  { icon: BookOpen, name: "Financial Literacy for Grads", tag: "Core" },
  { icon: Rocket, name: "Entrepreneurship Essentials", tag: "Core" },
  { icon: Award, name: "Leadership & Soft Skills", tag: "Deloitte" },
];

const tagColors = {
  IBM: "bg-blue-100 text-blue-700",
  AWS: "bg-orange-100 text-orange-700",
  Deloitte: "bg-green-100 text-green-700",
  Core: "bg-purple-100 text-purple-700",
  SkillUp: "bg-emerald-100 text-emerald-700",
};

export default function CoursesSection() {
  return (
    <section id="courses" className="py-20 md:py-28 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">
            The Complete Bundle
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            17 Premium Courses.{" "}
            <span className="text-secondary">One Unstoppable You.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Each course is designed by industry leaders to give you the exact skills employers are hiring for right now.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {courses.map((course, i) => (
            <motion.div
              key={course.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="flex items-start gap-3 bg-background rounded-xl p-4 border border-border hover:border-secondary/40 hover:shadow-md transition-all duration-300 group"
            >
              <div className="w-10 h-10 shrink-0 rounded-lg bg-primary/5 flex items-center justify-center group-hover:bg-secondary/10 transition-colors">
                <course.icon className="w-5 h-5 text-primary group-hover:text-secondary transition-colors" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-sm text-foreground leading-tight">{course.name}</p>
                <Badge variant="secondary" className={`mt-1.5 text-[10px] px-2 py-0 ${tagColors[course.tag]}`}>
                  {course.tag}
                </Badge>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}