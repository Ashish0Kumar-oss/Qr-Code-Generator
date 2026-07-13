import React from 'react';
import SEO from '../components/SEO';

export default function Privacy() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <SEO 
        title="Privacy Policy" 
        description="Privacy policy and data handling practices for Luma Labs QR Code Generator."
      />
      <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
      <div className="prose prose-neutral dark:prose-invert">
        <p className="text-sm text-muted-foreground">Last Updated: October 2026</p>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">1. Introduction</h2>
        <p>At Luma Labs, we prioritize your privacy. This Privacy Policy explains how we collect, use, and protect your information when you use our QR Code Generator.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">2. Data Processing</h2>
        <p>The core functionality of our QR Code Generator processes your input data locally within your web browser. We do not transmit, save, or store the contents of your generated QR codes on our servers.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">3. Information We Collect</h2>
        <p>We may collect minimal analytics data to ensure the performance and security of our platform. This includes:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Browser type and version</li>
          <li>Operating system</li>
          <li>Basic usage metrics</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">4. Third-Party Services</h2>
        <p>We may use third-party analytics (such as Google Analytics) or advertising networks (such as Google AdSense). These services may use cookies to serve personalized content or ads based on your previous visits to our website.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">5. Contact Us</h2>
        <p>If you have any questions about this Privacy Policy, please contact us at privacy@lumalabs.ai.</p>
      </div>
    </div>
  );
}
