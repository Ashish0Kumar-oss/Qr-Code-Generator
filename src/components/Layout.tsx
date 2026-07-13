import { Link, Outlet } from 'react-router-dom';
import { QrCode, Moon, Sun, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../hooks/useTheme';

export default function Layout() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col relative z-0">
      <div className="absolute inset-0 bg-dot-pattern -z-10"></div>
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
        <div className="container mx-auto px-4 md:px-8 h-16 flex items-center justify-between max-w-7xl">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-foreground flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-background"></div>
            </div>
            <span className="text-xl font-extrabold tracking-tighter uppercase">Luma Labs</span>
          </Link>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-widest">
            <a href="/#generator" className="transition-colors hover:text-foreground/80">Home</a>
            <a href="/#features" className="transition-colors hover:text-foreground/80">Features</a>
            <a href="/#how-it-works" className="transition-colors hover:text-foreground/80">How It Works</a>
            <a href="/#faq" className="transition-colors hover:text-foreground/80">FAQ</a>
            <Link to="/blog" className="transition-colors hover:text-foreground/80">Blog</Link>
            <Link to="/contact" className="transition-colors hover:text-foreground/80">Contact</Link>
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="w-10 h-10 border border-border rounded-full flex items-center justify-center hover:bg-foreground hover:text-background transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
            <button
              className="md:hidden w-10 h-10 border border-border rounded-full flex items-center justify-center hover:bg-foreground hover:text-background transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-border bg-background p-4 flex flex-col gap-4 text-xs font-semibold uppercase tracking-widest">
          <a href="/#generator" onClick={() => setMobileMenuOpen(false)}>Home</a>
          <a href="/#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
          <a href="/#how-it-works" onClick={() => setMobileMenuOpen(false)}>How It Works</a>
          <a href="/#faq" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
          <Link to="/blog" onClick={() => setMobileMenuOpen(false)}>Blog</Link>
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
        </div>
      )}

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="h-auto md:h-12 border-t border-border flex flex-col md:flex-row items-center justify-between px-4 md:px-8 py-4 md:py-0 text-[10px] font-bold uppercase tracking-[0.2em] bg-background z-20 mt-auto">
        <div className="mb-4 md:mb-0">&copy; {new Date().getFullYear()} LUMA LABS - ALL RIGHTS RESERVED</div>
        <div className="flex gap-4 md:gap-8 flex-wrap justify-center">
          <Link to="/privacy" className="hover:opacity-50 transition-opacity">Privacy</Link>
          <Link to="/terms" className="hover:opacity-50 transition-opacity">Terms</Link>
          <Link to="/about" className="hover:opacity-50 transition-opacity">About</Link>
          <Link to="/contact" className="hover:opacity-50 transition-opacity">Support</Link>
        </div>
      </footer>
    </div>
  );
}
