'use client';

import Link from 'next/link';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: '/About', label: 'About Us' },
    { href: '/services', label: 'Services' },
    { href: '/blog', label: 'Blog' },
    { href: '/Contact', label: 'Contact' },
    { href: '/Privacy-Policy', label: 'Privacy' }
  ];

  const services = [
    { href: '/services', label: 'Personal Loans' },
    { href: '/services', label: 'Investment' },
    { href: '/services', label: 'Tax Consulting' },
    { href: '/services', label: 'Insurance' },
  ];

  const socialLinks = [
    { Icon: Facebook, href: 'https://facebook.com/finwise', label: 'Facebook' },
    { Icon: Twitter, href: 'https://twitter.com/finwise', label: 'Twitter' },
    { Icon: Linkedin, href: 'https://linkedin.com/company/finwise', label: 'LinkedIn' },
    { Icon: Instagram, href: 'https://instagram.com/finwise', label: 'Instagram' },
  ];

  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <span className="text-lg font-bold text-white">FinTese</span>
            </Link>
            <p className="text-sm text-gray-400">
              Your trusted partner for financial success.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.href}>
                  <Link href={service.href} className="text-sm hover:text-white transition-colors">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="text-sm">California,United States</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <a href="tel:+911234567890" className="text-sm hover:text-white transition-colors">
                  +91 12345 67890
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a href="mailto:info@finwise.com" className="text-sm hover:text-white transition-colors">
                  info@fintese.com
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex space-x-3 mt-4">
              {socialLinks.map((social) => {
                const Icon = social.Icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm">
              © {currentYear} FinTese. All rights reserved.
            </div>
            
            <div className="flex space-x-4 text-xs">
              <Link href="/Privacy-Policy" className="hover:text-white transition-colors">
                Privacy
              </Link>
              <Link href="/Privacy-Policy" className="hover:text-white transition-colors">
                Terms
              </Link>
              
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}