import React from "react";
import { Link } from "react-router-dom";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-8">
          <Link to="/" className="text-primary hover:underline text-sm">← Back to Home</Link>
        </div>

        <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">Privacy Policy</h1>
        <p className="text-muted-foreground text-sm mb-8">28th May 2026</p>

        <hr className="border-border mb-8" />

        <div className="space-y-6 text-foreground">
          <p>
            This Privacy Policy ("Policy") outlines the practices and policies governing the collection, use, and disclosure of personal information on SkillUp ("Platform"), owned and operated by SkillUp Global ("Company"), for users accessing the Platform. We are committed to protecting your privacy and ensuring the security of your personal information. By accessing or using the Platform, you acknowledge and accept the terms of this Policy.
          </p>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">1. Information Collection</h2>
            <p className="font-semibold mb-2">1.1 Personal Information</p>
            <p>We may collect and process the following personal information from users of the Platform:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-muted-foreground">
              <li>Full name</li>
              <li>Contact information (such as email address)</li>
              <li>User preferences and settings</li>
              <li>User-generated content (such as comments, reviews, and messages)</li>
            </ul>

            <p className="font-semibold mt-4 mb-2">1.2 Automatically Collected Information</p>
            <p>When you use the Platform, we may automatically collect certain information, including:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-muted-foreground">
              <li>Device information (such as IP address, browser type, operating system)</li>
              <li>Log data (such as access times, pages viewed, actions taken)</li>
              <li>Cookies and similar technologies</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">2. Use of Information</h2>
            <p>2.1 We may use the collected information for the following purposes:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-muted-foreground">
              <li>Providing and improving our services</li>
              <li>Personalizing user experience</li>
              <li>Communicating with users, including responding to inquiries and providing support</li>
              <li>Processing transactions and fulfilling orders</li>
              <li>Conducting research and analysis to enhance the Platform</li>
              <li>Enforcing our Terms of Service and preventing fraud or illegal activities</li>
              <li>Complying with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">3. Data Sharing and Disclosure</h2>
            <p>3.1 We may share personal information with the following entities:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-muted-foreground">
              <li>Affiliated companies and trusted third-party service providers who assist in operating the Platform and delivering services on our behalf</li>
              <li>Business partners for joint promotions or collaborations</li>
              <li>Law enforcement agencies, government authorities, or other third parties as required by law or to protect our legal rights</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">4. Data Security</h2>
            <p>4.1 We implement reasonable security measures to protect the confidentiality and integrity of personal information. However, no data transmission over the internet or electronic storage method is entirely secure, and we cannot guarantee absolute security.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">5. Data Retention</h2>
            <p>5.1 We retain personal information for as long as necessary to fulfil the purposes outlined in this Policy, unless a longer retention period is required or permitted by law.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">6. User Rights</h2>
            <p>6.1 Users have certain rights regarding their personal information, including the right to access, update, correct, and delete their information. Users may exercise these rights by contacting us using the contact information provided at the end of this Policy.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">7. Third-Party Links</h2>
            <p>7.1 The Platform may contain links to third-party websites or services. We are not responsible for the privacy practices or content of such third parties. We encourage users to review the privacy policies of those third parties before providing any personal information.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">8. Changes to the Policy</h2>
            <p>8.1 We may update this Policy from time to time. We will notify users of any material changes through the Platform or by other means. By continuing to use the Platform after such changes are made, users acknowledge and accept the updated Policy.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">9. Contact Us</h2>
            <p>9.1 If you have any questions, concerns, or requests regarding this Privacy Policy, please contact us at: <a href="mailto:contact@skillup.global" className="text-primary hover:underline">contact@skillup.global</a></p>
          </section>
        </div>
      </div>
    </div>
  );
}