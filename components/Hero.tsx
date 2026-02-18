'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  title: string;
  subtitle: string;
  ctaText?: string;
  ctaLink?: string;
  imagePath?: string;
  height:string;
}

export default function Hero({ 
  title, 
  subtitle, 
  ctaText = "Get Started", 
  ctaLink = "/services",
  imagePath = "/images/hero/hero-bg.jpg"
}: HeroProps) {
  return (
    <div className="relative bg-gray-900 min-h-[500px] flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={imagePath}
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gray-900/70"></div>
      </div>
      
      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            {title}
          </h1>
          
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            {subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href={ctaLink}
              className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center justify-center"
            >
              {ctaText}
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            
            {/* <Link
              href="/services"
              className="px-6 py-3 border border-gray-300 text-gray-300 font-medium rounded-lg hover:bg-white/10 transition-colors inline-flex items-center justify-center"
            >
              Learn More
            </Link> */}
          </div>
        </div>
      </div>
    </div>
  );
}