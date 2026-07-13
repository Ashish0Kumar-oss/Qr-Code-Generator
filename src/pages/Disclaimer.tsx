import React from 'react';
import SEO from '../components/SEO';

export default function Disclaimer() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <SEO 
        title="Disclaimer" 
        description="General disclaimer for the Luma Labs QR Code Generator website."
      />
      <h1 className="text-4xl font-bold mb-8">Disclaimer</h1>
      <div className="prose prose-neutral dark:prose-invert">
        <p className="text-sm text-muted-foreground">Last Updated: October 2026</p>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">General Disclaimer</h2>
        <p>The information provided by Luma Labs ("we," "us," or "our") on our website is for general informational purposes only. All information on the site is provided in good faith, however, we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the site.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">External Links Disclaimer</h2>
        <p>Our website may contain links to other websites or content belonging to or originating from third parties. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability, or completeness by us.</p>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">QR Code Usage</h2>
        <p>Users are solely responsible for the content and destinations of the QR codes they generate using our tool. We do not verify, endorse, or monitor the URLs or data encoded within the generated images. Always ensure the safety and legality of the links you create.</p>
      </div>
    </div>
  );
}
