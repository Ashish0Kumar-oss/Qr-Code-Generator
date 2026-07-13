import React from 'react';
import SEO from '../components/SEO';

export default function Terms() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <SEO 
        title="Terms & Conditions" 
        description="Terms and conditions for using the Luma Labs QR Code Generator service."
      />
      <h1 className="text-4xl font-bold mb-8">Terms & Conditions</h1>
      <div className="prose prose-neutral dark:prose-invert">
        <p className="text-sm text-muted-foreground">Last Updated: October 2026</p>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">1. Acceptance of Terms</h2>
        <p>By accessing and using the Luma Labs QR Code Generator, you agree to be bound by these Terms and Conditions.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">2. Use of Service</h2>
        <p>Our service is provided "as is" for your personal and commercial use. You agree not to use the service for any illegal or unauthorized purpose, including but not limited to generating QR codes that link to malicious software, phishing sites, or illegal content.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">3. Intellectual Property</h2>
        <p>The design, layout, and source code of the Luma Labs website are owned by Luma Labs and are protected by intellectual property laws. The QR codes you generate belong to you.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">4. Limitation of Liability</h2>
        <p>Luma Labs shall not be liable for any direct, indirect, incidental, or consequential damages resulting from the use or inability to use our service, or from any QR codes generated via our platform.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">5. Changes to Terms</h2>
        <p>We reserve the right to modify these terms at any time. Continued use of the service constitutes acceptance of the new terms.</p>
      </div>
    </div>
  );
}
