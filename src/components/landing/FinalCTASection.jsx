import React from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Clock, Sparkles } from "lucide-react";
import { useCheckout } from "@/lib/useCheckout";

export default function FinalCTASection() {
  const { handleCheckout, loading } = useCheckout();
  return (
    <section className="py-20 md:py-28 bg-card">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 bg-destructive/10 text-destructive font-semibold text-sm px-4 py-2 rounded-full mb-6">
            <Clock className="w-4 h-4" />
            Price goes back to $99 in 7 days — don't miss out
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            Your Future Self Will{" "}
            <span className="text-secondary">Thank You</span>
          </h2>

          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Every day you wait is another day someone else lands the job you deserve. For the price of a dinner, you can unlock 17 courses, professional certificates, and AI-powered job matching. The only risk is not trying.
          </p>

          <div className="mt-10 space-y-4">
            <Button
              size="lg"
              onClick={handleCheckout}
              disabled={loading}
              className="bg-secondary text-secondary-foreground font-bold text-lg px-12 py-7 rounded-xl animate-pulse-glow hover:bg-secondary/90"
            >
              {!loading && <Sparkles className="w-5 h-5 mr-2" />}
              {loading ? "Redirecting..." : "Yes, I Want to Get Job-Ready for Only $59"}
              {!loading && <ArrowRight className="w-5 h-5 ml-2" />}
            </Button>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-secondary" />
                30-Day Money-Back Guarantee
              </div>
              <span className="hidden sm:inline">·</span>
              <span>Instant Access After Payment</span>
              <span className="hidden sm:inline">·</span>
              <span>Lifetime Course Access</span>
            </div>
          </div>

          {/* Social proof nudge */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-12 inline-flex items-center gap-3 bg-muted rounded-full px-6 py-3"
          >
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="w-8 h-8 rounded-full bg-primary/10 border-2 border-card flex items-center justify-center text-xs font-bold text-primary"
                >
                  {String.fromCharCode(64 + n)}
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">1,247 students</strong> enrolled this week
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}