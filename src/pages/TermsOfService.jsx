import React from "react";
import { Link } from "react-router-dom";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-8">
          <Link to="/" className="text-primary hover:underline text-sm">← Back to Home</Link>
        </div>

        <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">Terms & Conditions</h1>
        <p className="text-muted-foreground text-sm mb-8">1st Jan 2025</p>

        <hr className="border-border mb-8" />

        <div className="prose prose-slate max-w-none space-y-6 text-foreground">
          <p>
            Welcome to <a href="https://www.skillup.global" className="text-primary hover:underline">www.skillup.global</a>. This website is operated by <strong>The Starlight Foundation T/A The SkillUp Foundation</strong>, registered at <strong>128 City Road, London, UK EC1V 2NX</strong>. By accessing or using our website, you agree to comply with the following Terms and Conditions. If you do not agree with these terms, please do not use our website.
          </p>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">1. General Conditions</h2>
            <p>1.1. The Starlight Foundation T/A The SkillUp Foundation reserves the right to refuse service to anyone for any reason at any time.</p>
            <p className="mt-2">1.2. The content on this website (excluding payment information) may be transferred unencrypted over various networks and adapted to technical requirements. Payment information is always encrypted during transfer.</p>
            <p className="mt-2">1.3. You agree not to reproduce, duplicate, copy, sell, resell, or exploit any part of the website or services without express written permission from The Starlight Foundation T/A The SkillUp Foundation.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">2. Use of the Website</h2>
            <p>2.1. The website is intended for individuals aged 13 and above.</p>
            <p className="mt-2">2.2. You agree to use the website only for lawful purposes and in a manner that does not infringe on the rights of, restrict, or inhibit the use and enjoyment of the website by any third party.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">3. Accuracy, Completeness, and Timeliness of Information</h2>
            <p>3.1. We are not responsible if the information provided on this site is inaccurate, incomplete, or outdated. The material is for general information purposes only and should not be relied upon solely for decision-making.</p>
            <p className="mt-2">3.2. Any reliance on the information on this site is at your own risk.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">4. Modifications to the Service and Prices</h2>
            <p>4.1. Prices and services offered on this website are subject to change without notice.</p>
            <p className="mt-2">4.2. We reserve the right to modify or discontinue any part of the service without prior notice.</p>
            <p className="mt-2">4.3. The Starlight Foundation T/A The SkillUp Foundation shall not be liable for any modifications, price changes, suspensions, or discontinuations.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">5. User Accounts</h2>
            <p>5.1. You are responsible for maintaining the confidentiality of your account information, including your username and password.</p>
            <p className="mt-2">5.2. You agree to provide accurate, current, and complete information during registration and to promptly update any changes.</p>
            <p className="mt-2">5.3. The Starlight Foundation T/A The SkillUp Foundation reserves the right to suspend or terminate your account for violations of these terms.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">6. Intellectual Property</h2>
            <p>6.1. All content, including text, graphics, logos, and software, is the property of The Starlight Foundation T/A The SkillUp Foundation or its licensors and is protected by intellectual property laws.</p>
            <p className="mt-2">6.2. You may not use, reproduce, or distribute any content from the website without explicit permission.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">7. Third-Party Links and Tools</h2>
            <p>7.1. This website may include links to third-party websites or tools. These are provided for convenience only, and The Starlight Foundation T/A The SkillUp Foundation does not endorse or take responsibility for their content or availability.</p>
            <p className="mt-2">7.2. Use of third-party tools or links is at your own risk and subject to the terms and conditions of those third parties.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">8. Payment and Refunds</h2>
            <p>8.1. Payments made through the website are subject to our payment processing provider's terms.</p>
            <p className="mt-2">8.2. Refunds for services will be processed in accordance with our Refund Policy, available on the website.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">9. Prohibited Uses</h2>
            <p>You agree not to use the website for:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-muted-foreground">
              <li>Any unlawful purpose.</li>
              <li>Harassment, abuse, or discrimination based on gender, race, religion, or other factors.</li>
              <li>Uploading malicious code, viruses, or software designed to disrupt functionality.</li>
              <li>Collecting or tracking personal information without consent.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">10. Limitation of Liability</h2>
            <p>10.1. The Starlight Foundation T/A The SkillUp Foundation does not guarantee uninterrupted or error-free operation of the website.</p>
            <p className="mt-2">10.2. To the maximum extent permitted by law, The Starlight Foundation T/A The SkillUp Foundation shall not be held liable for any indirect, incidental, or consequential damages arising from the use or inability to use the website.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">11. Indemnification</h2>
            <p>You agree to indemnify and hold The Starlight Foundation T/A The SkillUp Foundation harmless from any claims, damages, or expenses arising from your breach of these Terms and Conditions or your violation of any law or third-party rights.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">12. Termination</h2>
            <p>12.1. We reserve the right to terminate your access to the website without notice if you breach these terms.</p>
            <p className="mt-2">12.2. Upon termination, your obligations under these terms, including payment obligations, will survive.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">13. Governing Law</h2>
            <p>These Terms and Conditions are governed by and construed in accordance with the laws of England and Wales.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">14. Changes to Terms and Conditions</h2>
            <p>The Starlight Foundation T/A The SkillUp Foundation reserves the right to update or modify these Terms and Conditions at any time. Changes will be posted on this page, and continued use of the website constitutes acceptance of those changes.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mt-8 mb-3">15. Contact Information</h2>
            <p>For questions or concerns regarding these Terms and Conditions, please contact us at:</p>
            <div className="mt-3 text-muted-foreground">
              <p><strong className="text-foreground">The Starlight Foundation T/A The SkillUp Foundation</strong></p>
              <p>128 City Road, London, UK EC1V 2NX</p>
              <p><a href="mailto:contact@skillup.global" className="text-primary hover:underline">contact@skillup.global</a></p>
              <p><a href="mailto:contact@theskillupfoundation.org" className="text-primary hover:underline">contact@theskillupfoundation.org</a></p>
            </div>
            <p className="mt-4">Thank you for using <a href="https://www.skillup.global" className="text-primary hover:underline">www.skillup.global</a></p>
          </section>
        </div>
      </div>
    </div>
  );
}