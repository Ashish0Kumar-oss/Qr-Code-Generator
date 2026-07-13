import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const posts = [
  {
    title: "10 Innovative Ways Restaurants Are Using QR Codes",
    excerpt: "Discover how top restaurants are replacing physical menus, enabling table-side ordering, and streamlining the dining experience.",
    date: "Oct 15, 2026",
    readTime: "5 min read"
  },
  {
    title: "The Security Guide to Scanning Unknown QR Codes",
    excerpt: "What is 'Quishing'? Learn how to protect yourself from malicious QR codes and verify destinations before you click.",
    date: "Oct 12, 2026",
    readTime: "7 min read"
  },
  {
    title: "Static vs. Dynamic QR Codes: Which Should You Choose?",
    excerpt: "A comprehensive breakdown of when to use static (permanent) codes vs. dynamic (editable and trackable) codes for your business.",
    date: "Oct 10, 2026",
    readTime: "6 min read"
  },
  {
    title: "How to Create the Perfect VCard QR Code for Networking",
    excerpt: "Ditch the paper business cards. Learn the best format for VCard QR codes so your contacts can save your details instantly.",
    date: "Oct 08, 2026",
    readTime: "4 min read"
  },
  {
    title: "QR Codes in Education: 15 Creative Classroom Ideas",
    excerpt: "From scavenger hunts to instant homework links, see how modern educators are integrating QR technology into learning.",
    date: "Oct 05, 2026",
    readTime: "8 min read"
  },
  {
    title: "Why Your Printed QR Code Isn't Scanning (And How to Fix It)",
    excerpt: "Contrast, size, quiet zones, and density. We cover the top technical reasons your codes are failing in the wild.",
    date: "Oct 01, 2026",
    readTime: "5 min read"
  },
  {
    title: "The Ultimate Guide to Customizing QR Code Designs",
    excerpt: "How to add logos, change colors, and modify patterns without breaking the code's readability and error correction.",
    date: "Sep 28, 2026",
    readTime: "9 min read"
  },
  {
    title: "Using QR Codes for WiFi Sharing in Cafes and Offices",
    excerpt: "Stop printing passwords on a whiteboard. Let your guests connect to your network instantly with a simple scan.",
    date: "Sep 25, 2026",
    readTime: "3 min read"
  },
  {
    title: "Integrating QR Codes into Real Estate Marketing",
    excerpt: "Connect yard signs and brochures directly to 3D virtual tours and agent contact forms.",
    date: "Sep 20, 2026",
    readTime: "6 min read"
  },
  {
    title: "A Brief History of the QR Code",
    excerpt: "Invented in 1994 by Denso Wave for tracking car parts. The fascinating journey of the Quick Response code.",
    date: "Sep 15, 2026",
    readTime: "10 min read"
  },
  {
    title: "How Error Correction Works in QR Codes",
    excerpt: "Level L, M, Q, and H explained. How QR codes can still be read even if 30% of the image is damaged or covered.",
    date: "Sep 12, 2026",
    readTime: "8 min read"
  },
  {
    title: "QR Codes on Product Packaging: Best Practices",
    excerpt: "Provide transparency, warranty info, and user manuals directly on your product packaging.",
    date: "Sep 08, 2026",
    readTime: "5 min read"
  },
  {
    title: "Event Management: Ticketing and Check-ins with QR",
    excerpt: "Streamline your next conference or concert with secure, scan-to-enter digital tickets.",
    date: "Sep 05, 2026",
    readTime: "6 min read"
  },
  {
    title: "The Environmental Impact of Going Digital",
    excerpt: "How replacing physical manuals and brochures with QR codes reduces your company's carbon footprint.",
    date: "Sep 01, 2026",
    readTime: "4 min read"
  },
  {
    title: "Future Tech: AR and QR Code Integration",
    excerpt: "The bridge between physical markers and augmented reality overlays. What's next for spatial computing.",
    date: "Aug 28, 2026",
    readTime: "7 min read"
  }
];

export default function Blog() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-5xl">
      <SEO 
        title="QR Code Resources & Guides" 
        description="Expert insights, tutorials, and best practices for using QR codes in modern businesses."
      />
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">QR Code Resources & Guides</h1>
        <p className="text-xl text-muted-foreground">Expert insights, tutorials, and best practices for modern businesses.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post, i) => (
          <article key={i} className="bg-card border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
            <div className="p-6 flex-1 flex flex-col">
              <div className="text-sm text-muted-foreground mb-3 flex items-center justify-between">
                <span>{post.date}</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="text-xl font-bold mb-3 leading-tight">{post.title}</h2>
              <p className="text-muted-foreground text-sm mb-6 flex-1">{post.excerpt}</p>
              <Link to="/blog" className="text-foreground font-semibold text-sm inline-flex items-center hover:underline mt-auto">
                Read Article →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
