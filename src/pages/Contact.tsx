import React, { useState } from 'react';
import SEO from '../components/SEO';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl">
      <SEO 
        title="Contact Us" 
        description="Get in touch with the Luma Labs team. We're here to help with your QR Code Generation needs."
      />
      <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
      <p className="text-muted-foreground mb-8">Have a question or feedback? We'd love to hear from you.</p>
      
      {submitted ? (
        <div className="bg-secondary/50 p-6 rounded-lg text-center border">
          <h2 className="text-2xl font-semibold mb-2">Message Sent</h2>
          <p className="text-muted-foreground">Thank you for reaching out. We will get back to you shortly.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 bg-card border p-6 md:p-8 rounded-xl shadow-sm">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input required type="text" className="w-full p-3 rounded-md border bg-background focus:ring-2 focus:ring-primary outline-none" placeholder="Your Name" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input required type="email" className="w-full p-3 rounded-md border bg-background focus:ring-2 focus:ring-primary outline-none" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Message</label>
            <textarea required rows={5} className="w-full p-3 rounded-md border bg-background focus:ring-2 focus:ring-primary outline-none" placeholder="How can we help?"></textarea>
          </div>
          <button type="submit" className="w-full py-3 px-4 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 transition-colors">
            Send Message
          </button>
        </form>
      )}
    </div>
  );
}
