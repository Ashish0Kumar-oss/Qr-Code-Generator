import React from 'react';
import SEO from '../components/SEO';

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <SEO 
        title="About Us" 
        description="Learn more about Luma Labs, our mission, and our premium QR Code Generator."
      />
      <h1 className="text-4xl font-bold mb-8">About Us</h1>
      <div className="prose prose-neutral dark:prose-invert">
        <p className="text-lg">
          Welcome to Luma Labs. We believe that professional-grade tools should be accessible, fast, and secure for everyone.
        </p>
        <p>
          Our QR Code Generator was built with a singular mission: to provide the most reliable, privacy-focused, and premium QR creation experience on the web. In a landscape cluttered with ads, hidden fees, and complex registration processes, we chose a different path.
        </p>
        <h2 className="text-2xl font-semibold mt-8 mb-4">Our Values</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Simplicity:</strong> Tools should do one thing and do it perfectly.</li>
          <li><strong>Privacy:</strong> Your data is yours. We process generation locally whenever possible.</li>
          <li><strong>Quality:</strong> From typography to export resolution, we sweat the details.</li>
        </ul>
        <h2 className="text-2xl font-semibold mt-8 mb-4">Contact</h2>
        <p>
          Luma Labs<br />
          Email: contact@lumalabs.ai
        </p>
      </div>
    </div>
  );
}
