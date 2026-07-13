import React from 'react';
import SEO from '../components/SEO';

export default function CookiePolicy() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <SEO 
        title="Cookie Policy" 
        description="Cookie policy and tracking information for Luma Labs QR Code Generator."
      />
      <h1 className="text-4xl font-bold mb-8">Cookie Policy</h1>
      <div className="prose prose-neutral dark:prose-invert">
        <p className="text-sm text-muted-foreground">Last Updated: October 2026</p>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">What Are Cookies</h2>
        <p>As is common practice with almost all professional websites, this site uses cookies, which are tiny files that are downloaded to your computer, to improve your experience. This page describes what information they gather, how we use it, and why we sometimes need to store these cookies.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">How We Use Cookies</h2>
        <p>We use cookies for a variety of reasons detailed below. Unfortunately, in most cases, there are no industry standard options for disabling cookies without completely disabling the functionality and features they add to this site.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">The Cookies We Set</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Site preferences cookies:</strong> In order to provide you with a great experience on this site, we provide the functionality to set your preferences for how this site runs when you use it (such as Light/Dark mode).</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Third-Party Cookies</h2>
        <p>In some special cases, we also use cookies provided by trusted third parties. The following section details which third party cookies you might encounter through this site.</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>This site may use Google Analytics to help us understand how you use the site and ways that we can improve your experience.</li>
          <li>We may use Google AdSense to serve ads. The DoubleClick cookie is used by Google in the ads served on the websites of its partners.</li>
        </ul>
      </div>
    </div>
  );
}
