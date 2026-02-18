'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X, LogOut, LayoutDashboard, Info, Mail } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    checkAuth();
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/auth/me');
      setIsLoggedIn(res.ok);
    } catch {
      setIsLoggedIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setIsLoggedIn(false);
    router.push('/');
    router.refresh();
  };

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/blog', label: 'Insights' },
    { href: '/calculator', label: 'Calculators' },
    { href: '/About', label: 'About', icon: Info },
    { href: '/Contact', label: 'Contact', icon: Mail },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">F</span>
            </div>
            <span className={`text-2xl font-bold ${
              scrolled ? 'text-gray-900' : 'text-white'
            }`}>FinTese</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${
                  pathname === link.href
                    ? 'text-blue-600 font-semibold'
                    : scrolled 
                      ? 'text-gray-700 hover:text-blue-600' 
                      : 'text-white/90 hover:text-white'
                } transition-colors text-sm uppercase tracking-wider font-medium`}
              >
                {link.label}
              </Link>
            ))}
            
            {/* User Menu - Only visible when logged in */}
            {isLoggedIn && (
              <div className="flex items-center space-x-2 ml-2">
                <Link
                  href="/dashboard"
                  className={`p-2 rounded-xl transition-all ${
                    scrolled
                      ? 'hover:bg-gray-100'
                      : 'hover:bg-white/10'
                  }`}
                >
                  <LayoutDashboard className={`w-5 h-5 ${
                    scrolled ? 'text-gray-700' : 'text-white'
                  }`} />
                </Link>
                <button
                  onClick={handleLogout}
                  className={`p-2 rounded-xl transition-all ${
                    scrolled
                      ? 'hover:bg-gray-100 text-gray-700'
                      : 'hover:bg-white/10 text-white'
                  }`}
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden p-2 rounded-xl transition-all ${
              scrolled
                ? 'hover:bg-gray-100 text-gray-700'
                : 'hover:bg-white/10 text-white'
            }`}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center px-4 py-3 rounded-xl ${
                    pathname === link.href
                      ? 'bg-blue-50 text-blue-600 font-semibold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {Icon && <Icon className="w-4 h-4 mr-3 text-blue-600" />}
                  {link.label}
                </Link>
              );
            })}
            
            {/* User Menu in Mobile - Only visible when logged in */}
            {isLoggedIn && (
              <div className="pt-2 border-t border-gray-100 mt-2">
                <Link
                  href="/dashboard"
                  className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-xl"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <LayoutDashboard className="w-4 h-4 mr-3 text-blue-600" />
                  <span>Dashboard</span>
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl"
                >
                  <LogOut className="w-4 h-4 mr-3" />
                  <span>Logout</span>
                </button>
              </div>
            )}

            {/* For non-logged in users, show contact info */}
            {!isLoggedIn && (
              <div className="pt-4 px-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-600 mb-2">Need assistance?</p>
                  <a 
                    href="tel:+911234567890" 
                    className="text-sm font-medium text-blue-600 hover:text-blue-700 block mb-1"
                  >
                    +91 12345 67890
                  </a>
                  <a 
                    href="mailto:info@finwise.com" 
                    className="text-sm font-medium text-blue-600 hover:text-blue-700 block"
                  >
                    info@finwise.com
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}