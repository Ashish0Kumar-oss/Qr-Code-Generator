import React, { useState } from 'react';
import QRGenerator from '../components/QRGenerator';
import SEO from '../components/SEO';
import { 
  Zap, 
  ShieldCheck, 
  Smartphone, 
  Printer, 
  DownloadCloud, 
  Infinity, 
  Image as ImageIcon,
  UserCheck,
  MousePointer2,
  Settings,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function Home() {
  const schema = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "Luma Labs QR Code Generator",
        "operatingSystem": "All",
        "applicationCategory": "UtilitiesApplication",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqs.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.a
          }
        }))
      }
    ]
  });

  return (
    <div className="flex flex-col min-h-screen">
      <SEO 
        title="Free Professional QR Code Generator" 
        description="Create high-quality QR codes instantly for URLs, text, email, phone numbers, WiFi, SMS, locations, and more. No registration required."
        schema={schema}
      />
      {/* Hero Section */}
      <section id="generator" className="py-16 md:py-24 px-4 bg-background">
        <div className="container mx-auto max-w-5xl text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-none mb-6 tracking-tighter uppercase">
            Free QR Code<br className="hidden md:block"/> Generator
          </h1>
          <p className="text-sm md:text-base text-muted-foreground uppercase tracking-widest max-w-2xl mx-auto mb-8 font-semibold">
            Create professional-grade, high-resolution QR codes instantly. Secure, private, and unlimited usage for Luma Labs users.
          </p>
        </div>
        <div className="container mx-auto max-w-6xl">
          <QRGenerator />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 border-t border-border bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tighter mb-4">Why Luma Labs?</h2>
            <p className="text-muted-foreground text-[10px] md:text-xs uppercase font-bold tracking-widest">Built for professionals. Simple, fast, and reliable.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div key={i} className="p-6 border border-border bg-card hover:bg-secondary transition-colors">
                <feature.icon className="h-6 w-6 mb-4 text-foreground" />
                <h3 className="text-xs font-bold uppercase tracking-widest mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-20 border-t border-border bg-secondary">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tighter mb-4">How It Works</h2>
          </div>
          
          <div className="flex gap-12 py-6 border-b border-border mb-12 overflow-x-auto no-scrollbar">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col gap-2 min-w-[120px]">
                <span className="text-xs font-bold uppercase tracking-widest">Step {i + 1}</span>
                <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-[0.2em]">{step.title}</span>
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={i}>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Long Form SEO Content */}
      <section className="py-20 border-t border-border bg-background">
        <article className="container mx-auto px-4 max-w-4xl prose prose-neutral dark:prose-invert">
          <h2 className="text-3xl font-bold mb-6">The Ultimate Guide to QR Codes in 2026</h2>
          
          <p className="text-lg leading-relaxed mb-6">
            Quick Response (QR) codes have become an invisible yet essential thread connecting our physical and digital worlds. Originally designed in 1994 for tracking automotive parts in Japan, the technology has exploded globally. Today, they are ubiquitous—found on everything from restaurant tables to national television advertisements.
          </p>

          <h3 className="text-2xl font-semibold mt-10 mb-4">What is a QR Code?</h3>
          <p className="mb-4">
            A QR code is a two-dimensional barcode that stores information as a series of pixels in a square grid. Unlike traditional 1D barcodes that can only hold a few dozen characters and be read in one direction, QR codes can hold thousands of characters and be read from any angle by a smartphone camera or dedicated scanner.
          </p>
          <p className="mb-6">
            The distinct pattern of black squares on a white background (though customizable today) allows devices to quickly align and decode the underlying data, which can range from a simple web URL to complex vCard contact information, Wi-Fi credentials, or payment processing details.
          </p>

          <div className="bg-card border rounded-lg p-6 my-8">
            <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
              <Zap className="h-5 w-5" /> Expert Tip
            </h4>
            <p className="text-sm m-0">Always ensure high contrast between your QR code and its background. Pure black on pure white yields the fastest scanning speeds.</p>
          </div>

          <h3 className="text-2xl font-semibold mt-10 mb-4">Dynamic vs. Static QR Codes</h3>
          <p className="mb-4">Understanding the difference between static and dynamic codes is crucial for any business strategy.</p>
          
          <div className="overflow-x-auto my-6">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-border">
                  <th className="py-3 px-4 font-semibold">Feature</th>
                  <th className="py-3 px-4 font-semibold">Static QR Codes</th>
                  <th className="py-3 px-4 font-semibold">Dynamic QR Codes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <td className="py-3 px-4">Data Storage</td>
                  <td className="py-3 px-4">Embedded directly in the pattern</td>
                  <td className="py-3 px-4">Uses a short URL redirect</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-3 px-4">Editability</td>
                  <td className="py-3 px-4">Cannot be changed once printed</td>
                  <td className="py-3 px-4">URL destination can be updated anytime</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-3 px-4">Tracking</td>
                  <td className="py-3 px-4">No scan metrics available</td>
                  <td className="py-3 px-4">Tracks scans, locations, and devices</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-3 px-4">Pattern Density</td>
                  <td className="py-3 px-4">More data = denser, harder to scan</td>
                  <td className="py-3 px-4">Always clean and easy to scan</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-2xl font-semibold mt-10 mb-4">Business & Marketing Uses</h3>
          <p className="mb-4">From local cafes to global enterprises, businesses leverage QR codes to reduce friction in the customer journey.</p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li><strong>Restaurant Menus:</strong> Replace physical menus with a hygienic, instantly updatable digital version.</li>
            <li><strong>Retail Packaging:</strong> Link to instructional videos, warranty registrations, or sustainability transparency reports.</li>
            <li><strong>Real Estate:</strong> Place codes on "For Sale" signs linking directly to 3D virtual tours and agent contact info.</li>
            <li><strong>Event Management:</strong> Streamline ticketing, provide venue maps, and share digital schedules.</li>
            <li><strong>Networking:</strong> Generate vCard QR codes for seamless contact sharing at conferences.</li>
          </ul>

          <h3 className="text-2xl font-semibold mt-10 mb-4">Best Practices for Maximum Scans</h3>
          <ol className="list-decimal pl-6 mb-8 space-y-3">
            <li><strong>Size Matters:</strong> A QR code printed on a business card should be at least 2x2 cm. If on a billboard, it must be massive enough to scan from a distance. The general rule is a 10:1 distance-to-size ratio.</li>
            <li><strong>Provide a Call to Action (CTA):</strong> Don't just place a naked QR code. Frame it with a reason to scan, such as "Scan to Win," "Download Menu," or "Get 15% Off."</li>
            <li><strong>Test Before Printing:</strong> Always test your generated code using multiple devices (iOS, Android, older models) before committing to a massive print run.</li>
            <li><strong>Mind the Quiet Zone:</strong> QR codes require a "quiet zone"—a blank margin around the code itself. Without it, scanners cannot distinguish where the code begins and ends.</li>
          </ol>

          <h3 className="text-2xl font-semibold mt-10 mb-4">Security Tips</h3>
          <p className="mb-4">
            While the technology itself is secure, the destination URL might not be. "Quishing" (QR Phishing) involves malicious actors placing fake QR stickers over legitimate ones to steal credentials. 
            As a consumer, always verify the URL preview on your device before tapping to open. As a business, routinely check your physical QR codes to ensure they haven't been tampered with.
          </p>

          <h3 className="text-2xl font-semibold mt-10 mb-4">The Future</h3>
          <p className="mb-6">
            The integration of Augmented Reality (AR), App Clips (iOS), and Instant Apps (Android) means that QR codes will continue to serve as the ultimate bridge. Luma Labs provides this free utility to help you connect these worlds effortlessly.
          </p>

        </article>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 border-t border-border bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tighter mb-4">FAQ</h2>
            <p className="text-muted-foreground text-[10px] md:text-xs uppercase font-bold tracking-widest">Everything you need to know.</p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const AccordionItem: React.FC<{ question: string, answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-border bg-card">
      <button 
        className="w-full px-6 py-4 text-left font-bold uppercase tracking-widest text-xs flex justify-between items-center hover:bg-secondary transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{question}</span>
        {isOpen ? <ChevronUp className="h-4 w-4 text-foreground" /> : <ChevronDown className="h-4 w-4 text-foreground" />}
      </button>
      {isOpen && (
        <div className="px-6 py-4 text-muted-foreground border-t border-border bg-background text-sm leading-relaxed">
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
};

const features = [
  { icon: Zap, title: "Fast Generation", desc: "Create your QR codes instantly in real-time as you type. No waiting, no loading screens." },
  { icon: Infinity, title: "Unlimited Scans", desc: "Your generated QR codes have absolutely no scan limits. Free forever." },
  { icon: UserCheck, title: "No Registration", desc: "Start generating immediately. We don't force you to create an account or give up your email." },
  { icon: Smartphone, title: "Mobile Friendly", desc: "Our generator and the codes it produces work flawlessly across all devices and screen sizes." },
  { icon: ShieldCheck, title: "Privacy Focused", desc: "We don't store the data you enter. Your information is processed locally on your device." },
  { icon: DownloadCloud, title: "Instant Download", desc: "Export your high-resolution QR codes in PNG or JPEG format with a single click." },
  { icon: ImageIcon, title: "High Quality", desc: "Generated images are crisp, vector-quality, and maintain perfect clarity at any scale." },
  { icon: Printer, title: "Print Ready", desc: "Perfect for business cards, billboards, menus, and marketing materials." },
];

const steps = [
  { title: "Choose Type", desc: "Select URL, Text, WiFi, or any other supported data format from the menu." },
  { title: "Enter Data", desc: "Input your information. The preview updates instantly as you type." },
  { title: "Generate", desc: "Review your QR code. It's automatically generated in high resolution." },
  { title: "Download", desc: "Save as PNG/JPG or copy it directly to your clipboard to use anywhere." }
];

const faqs = [
  { q: "Is this QR Code Generator completely free?", a: "Yes. Our tool is 100% free to use. There are no hidden fees, no subscriptions, and no scan limits on the codes you generate here." },
  { q: "Do these QR codes expire?", a: "No. The static QR codes generated by our tool are permanent. As long as the destination URL or information remains active, the QR code will work." },
  { q: "Do I need to create an account?", a: "No account is required. We respect your privacy and time. You can generate and download as many codes as you need immediately." },
  { q: "What data formats are supported?", a: "We support Website URLs, Plain Text, Phone numbers, SMS messages, Email addresses, and WiFi network configurations." },
  { q: "Can I use these for commercial purposes?", a: "Absolutely. You can print them on your product packaging, business cards, billboards, or use them in digital marketing campaigns." },
  { q: "Why won't my QR code scan?", a: "Ensure there is high contrast (black on white is best), make sure the printed size is large enough for the scanning distance, and verify there is a quiet zone (white border) around the code." },
  { q: "What is the best format for printing?", a: "For the highest quality in professional printing, download the High-Res PNG format. It maintains clarity without pixelation." },
  { q: "Is my data secure?", a: "Yes. The QR codes are generated entirely within your browser. We do not transmit or store the data you enter into our forms on any server." }
];
