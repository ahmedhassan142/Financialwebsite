import Link from 'next/link';
import Hero from '@/components/Hero';
import { ArrowRight, TrendingUp, Shield, Users } from 'lucide-react';

export default function HomePage() {
  const services = [
    {
      title: 'Personal Loans',
      description: 'Quick access to funds with competitive interest rates',
      features: ['Up to ₹50L', '10.5% onwards', '24hr approval'],
      image: '/images/services/personal-loans.jpg',
    },
    {
      title: 'Investment Planning',
      description: 'Expert guidance for wealth growth',
      features: ['15% avg returns', 'Diversified', 'Regular reviews'],
      image: '/images/services/investment.jpg',
    },
    {
      title: 'Tax Consulting',
      description: 'Optimize your tax planning',
      features: ['Save up to 30%', 'ITR filing', 'GST consulting'],
      image: '/images/services/tax.jpg',
    },
    {
      title: 'Insurance',
      description: 'Comprehensive coverage for your family',
      features: ['1Cr+ coverage', 'Term plans', 'Health cover'],
      image: '/images/services/insurance.jpg',
    },
    {
      title: 'Retirement Planning',
      description: 'Secure your golden years',
      features: ['Pension plans', 'NPS', 'Estate planning'],
      image: '/images/services/retirement.jpg',
    },
    {
      title: 'Debt Management',
      description: 'Get out of debt faster',
      features: ['Consolidation', 'Credit counseling', '0% options'],
      image: '/images/services/debt.jpg',
    },
  ];

  const stats = [
    { label: 'Assets Managed', value: '₹10B+' },
    { label: 'Happy Clients', value: '50K+' },
    { label: 'Satisfaction Rate', value: '98%' },
    { label: 'Years Experience', value: '15+' },
  ];

  return (
    <>
      <Hero
        title="Your Trusted Partner for Financial Success"
        subtitle="Expert financial advice and personalized solutions to help you achieve your goals. Join thousands of satisfied clients who trust us with their financial future."
        ctaText="Start Free Consultation"
        height='large'
      />

      {/* Stats Section */}
      <section className="py-16 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive financial solutions tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="h-48 bg-gray-200 relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {service.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/services/${service.title.toLowerCase().replace(' ', '-')}`}
                    className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center text-sm"
                  >
                    Learn More
                    <ArrowRight className="ml-1 w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-900 rounded-lg p-8 md:p-12">
            <div className="max-w-3xl">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Ready to start your financial journey?
              </h2>
              <p className="text-gray-300 mb-6">
                Get a free consultation with our expert advisors today.
              </p>
              {/* <Link
                href="/signup"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                Get Started
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link> */}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}