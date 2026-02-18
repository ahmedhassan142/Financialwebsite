import Link from 'next/link';
import Hero from '@/components/Hero';
import { CheckCircle, ArrowRight } from 'lucide-react';

export default function ServicesPage() {
  const services = [
    {
      title: 'Personal Loans',
      description: 'Quick access to funds for your personal needs with competitive interest rates.',
      features: [
        'Loan amounts up to ₹50 lakhs',
        'Interest rates starting from 10.5%',
        'Flexible tenure up to 5 years',
        'Minimal documentation',
        'Quick disbursal within 24 hours',
      ],
      icon: '💰',
      image: '/images/services/personal-loans.jpg',
    },
    {
      title: 'Investment Planning',
      description: 'Grow your wealth with expert investment strategies tailored to your goals.',
      features: [
        'Portfolio diversification',
        'Stock market investments',
        'Mutual funds advisory',
        'Retirement planning',
        'Regular portfolio reviews',
      ],
      icon: '📈',
      image: '/images/services/investment.jpg',
    },
    {
      title: 'Tax Consulting',
      description: 'Optimize your taxes and maximize your returns with expert guidance.',
      features: [
        'Tax planning strategies',
        'ITR filing assistance',
        'Tax saving investments',
        'GST consulting',
        'Corporate tax planning',
      ],
      icon: '📊',
      image: '/images/services/tax.jpg',
    },
    {
      title: 'Insurance',
      description: 'Comprehensive coverage to protect what matters most.',
      features: [
        'Life insurance plans',
        'Health insurance',
        'Term insurance',
        'Critical illness cover',
        'Claim assistance',
      ],
      icon: '🛡️',
      image: '/images/services/insurance.jpg',
    },
    {
      title: 'Retirement Planning',
      description: 'Secure your future with comprehensive retirement solutions.',
      features: [
        'Pension plans',
        'Annuity options',
        'NPS investments',
        'Retirement corpus calculation',
        'Estate planning',
      ],
      icon: '🏖️',
      image: '/images/services/retirement.jpg',
    },
    {
      title: 'Debt Management',
      description: 'Get out of debt faster with proven strategies.',
      features: [
        'Debt consolidation',
        'Balance transfer',
        'Credit counseling',
        'Debt repayment plans',
        'Credit score improvement',
      ],
      icon: '💳',
      image: '/images/services/debt.jpg',
    },
  ];

  return (
    <>
      <Hero
        title="Financial Services"
        subtitle="Comprehensive solutions designed to help you achieve your financial goals at every stage of life."
        ctaText="Schedule Consultation"
        ctaLink="/Contact"
        imagePath="/images/hero/services-bg.jpg"
        height='large'
      />

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {services.map((service, index) => (
              <div
                key={index}
                className={`bg-white rounded-lg border border-gray-200 overflow-hidden ${
                  index % 2 === 1 ? 'md:flex-row-reverse' : ''
                } md:flex`}
              >
                <div className="md:w-1/3 h-64 md:h-auto">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 md:w-2/3">
                  <div className="flex items-center mb-4">
                    <span className="text-3xl mr-3">{service.icon}</span>
                    <h2 className="text-2xl font-bold text-gray-900">{service.title}</h2>
                  </div>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <div className="grid md:grid-cols-2 gap-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                  {/* <Link
                    href="/contact"
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                  >
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}