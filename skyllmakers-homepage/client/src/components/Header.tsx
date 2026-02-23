import { Button } from "@/components/ui/button";
import { Menu, X, Search } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <img
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663339140726/ZvUxloiTDtPnfYTl.png"
                alt="SkyllMakers Logo"
                className="h-16 w-auto"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 flex-1 ml-8">
            <a
              href="#programs"
              className="text-slate-700 hover:text-slate-900 font-medium transition-colors"
            >
              Programs
            </a>
            <a
              href="#categories"
              className="text-slate-700 hover:text-slate-900 font-medium transition-colors"
            >
              Categories
            </a>
            <a
              href="#outcomes"
              className="text-slate-700 hover:text-slate-900 font-medium transition-colors"
            >
              Outcomes
            </a>
            <a
              href="#testimonials"
              className="text-slate-700 hover:text-slate-900 font-medium transition-colors"
            >
              Success Stories
            </a>
            <a
              href="#blog"
              className="text-slate-700 hover:text-slate-900 font-medium transition-colors"
            >
              Blog
            </a>
            <a
              href="#contact"
              className="text-slate-700 hover:text-slate-900 font-medium transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex items-center bg-slate-100 rounded-lg px-4 py-2 gap-2 flex-1 max-w-xs mx-4">
            <Search size={18} className="text-slate-500" />
            <input
              type="text"
              placeholder="Search courses..."
              className="bg-transparent outline-none text-slate-700 placeholder-slate-500 w-full"
            />
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" className="font-semibold text-slate-700 hover:text-slate-900">
              Sign In
            </Button>
            <Button className="font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white">
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-slate-700" />
            ) : (
              <Menu className="w-6 h-6 text-slate-700" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-200 bg-white">
            <div className="flex items-center bg-slate-100 rounded-lg px-4 py-2 gap-2 mb-4">
              <Search size={18} className="text-slate-500" />
              <input
                type="text"
                placeholder="Search courses..."
                className="bg-transparent outline-none text-slate-700 placeholder-slate-500 w-full"
              />
            </div>
            <nav className="flex flex-col gap-4">
              <a
                href="#programs"
                className="text-slate-700 hover:text-slate-900 font-medium transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Programs
              </a>
              <a
                href="#categories"
                className="text-slate-700 hover:text-slate-900 font-medium transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Categories
              </a>
              <a
                href="#outcomes"
                className="text-slate-700 hover:text-slate-900 font-medium transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Outcomes
              </a>
              <a
                href="#testimonials"
                className="text-slate-700 hover:text-slate-900 font-medium transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Success Stories
              </a>
              <a
                href="#blog"
                className="text-slate-700 hover:text-slate-900 font-medium transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Blog
              </a>
              <a
                href="#contact"
                className="text-slate-700 hover:text-slate-900 font-medium transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </a>
              <div className="flex flex-col gap-3 pt-4">
                <Button variant="ghost" className="font-semibold w-full text-slate-700 hover:text-slate-900">
                  Sign In
                </Button>
                <Button className="font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white w-full">
                  Get Started
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
