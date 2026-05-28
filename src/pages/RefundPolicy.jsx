import React from "react";
import { Link } from "react-router-dom";

export default function RefundPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-8">
          <Link to="/" className="text-primary hover:underline text-sm">← Back to Home</Link>
        </div>

        <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">Refund Policy</h1>
        <p className="text-muted-foreground text-sm mb-8">Effective Date: 1st January 2025</p>

        <hr className="border-border mb-8" />

        <div className="space-y-6 text-foreground">

          <section>
            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">30-Day Money-Back Guarantee</h2>
            <p>
              At SkillUp, we are committed to providing high-quality, industry-aligned online courses that deliver real skills and career value. To give you complete peace of mind when purchasing, we offer a <strong>30-day money-back guarantee</strong> on eligible individual self-paced courses.
            </p>
            <p className="mt-3">
              Because our courses are digital products that grant immediate access to valuable content, resources, and learning tools, this guarantee is subject to clear eligibility criteria. These conditions protect the integrity of our platform, our partners, and the learning experience for all students.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">Eligibility Criteria</h2>
            <p>You may request a full refund only if <strong>all</strong> of the following conditions are met:</p>
            <ol className="list-decimal list-inside mt-3 space-y-2 text-muted-foreground">
              <li>The refund request is submitted within <strong className="text-foreground">30 calendar days</strong> of the original purchase date.</li>
              <li>You have not completed more than <strong className="text-foreground">10% of the course content</strong> (including video lessons watched, modules progressed, or quizzes attempted).</li>
              <li>You have not been issued any <strong className="text-foreground">certificate, badge, credential, or partner certification</strong> (e.g., from AWS, Google, Microsoft, CompTIA, or other providers).</li>
              <li>You have not <strong className="text-foreground">downloaded any course materials</strong>, resources, PDFs, templates, workbooks, or supplementary files.</li>
              <li>The purchase was for a <strong className="text-foreground">single individual self-paced course only</strong>. Bundles, multi-course programs, Job Readiness Bundles, subscription plans, and any live or cohort-based programs are not eligible.</li>
              <li>This is your <strong className="text-foreground">first refund request</strong> associated with your account or email address on the SkillUp platform.</li>
            </ol>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">How to Request a Refund</h2>
            <p>To request a refund, please follow these steps:</p>
            <ol className="list-decimal list-inside mt-3 space-y-2 text-muted-foreground">
              <li>Log in to your SkillUp account.</li>
              <li>Navigate to the <strong className="text-foreground">Support or Help</strong> section and submit a Refund Request (or email <a href="mailto:support@skillup.global" className="text-primary hover:underline">support@skillup.global</a> with the subject line: <em>"Refund Request – [Your Order Number]"</em>).</li>
              <li>
                In your request, provide:
                <ul className="list-disc list-inside mt-2 ml-4 space-y-1">
                  <li>Your order number or transaction ID</li>
                  <li>A detailed written explanation (minimum 150–200 words) describing why the course did not meet your expectations and the specific issues you encountered</li>
                  <li>Confirmation that you meet all the eligibility criteria listed above</li>
                </ul>
              </li>
            </ol>
            <p className="mt-4">Our team will review your request within <strong>5 business days</strong>. We may contact you to request additional information, screenshots of your progress, or further clarification.</p>
            <p className="mt-3">If your request is approved, a full refund will be issued to your original payment method within <strong>7–14 business days</strong> (processing times vary depending on your payment provider and bank).</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">What Happens If a Refund Is Approved</h2>
            <ul className="list-disc list-inside mt-2 space-y-2 text-muted-foreground">
              <li>Access to the course, all associated materials, progress tracking, leaderboards, AI-powered job matching, and any other features will be <strong className="text-foreground">immediately and permanently revoked</strong>.</li>
              <li>Any progress, certificates, or data linked to the course will be <strong className="text-foreground">lost and cannot be recovered</strong>.</li>
              <li>You will <strong className="text-foreground">not be permitted to re-enrol</strong> in the same course without purchasing it again at the current price.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">Exclusions – Non-Refundable Items</h2>
            <p>Refunds will <strong>not</strong> be issued in the following situations (this list is not exhaustive):</p>
            <ul className="list-disc list-inside mt-3 space-y-2 text-muted-foreground">
              <li>Any course where a certificate, badge, or partner credential has been generated or claimed</li>
              <li>Bundled packages, multi-course programs, or Job Readiness Bundles</li>
              <li>Subscription plans (monthly or annual) after the initial 30-day period or where significant usage has occurred</li>
              <li>Partner certification preparation courses once an exam voucher has been claimed or the exam has been attempted</li>
              <li>Live events, Earth 2.0 Camps, webinars, or any time-bound cohort-based programs</li>
              <li>Purchases made using promotional codes, heavy discounts, or as part of institutional/group licenses (at our discretion)</li>
              <li>Requests submitted after notable engagement with the course content</li>
              <li>Any request we determine, at our sole discretion, constitutes abuse of this policy (including multiple refund requests, excessive refunds, or suspected fraudulent activity)</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">Our Commitment and Policy Protection</h2>
            <p>
              We genuinely want every student to succeed. Before submitting a refund request, we strongly encourage you to contact our support team. In many cases, we can help resolve technical issues, provide additional guidance, or offer suitable alternatives.
            </p>
            <p className="mt-3">
              SkillUp reserves the right, at its sole discretion, to approve or deny any refund request that does not fully meet the eligibility criteria or that we believe is made in bad faith or represents an abuse of this guarantee. This policy exists to ensure fairness for all students and to protect our instructors and partners.
            </p>
            <p className="mt-3">
              This Refund Policy does not affect your statutory rights under applicable consumer protection laws in England and Wales or your country of residence.
            </p>
            <p className="mt-4">
              For questions about this policy or to discuss your learning experience, please contact us at <a href="mailto:support@skillup.global" className="text-primary hover:underline">support@skillup.global</a>.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}