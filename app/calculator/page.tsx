'use client';

import { useState } from 'react';
import Hero from '@/components/Hero';
import Calculator from '@/components/Calculator';
import { Calculator as CalcIcon } from 'lucide-react';

export default function CalculatorPage() {
  const [activeCalculator, setActiveCalculator] = useState('emi');

  const calculators = [
    { id: 'emi', name: 'EMI Calculator', description: 'Calculate loan EMI' }
    // { id: 'fd', name: 'Fixed Deposit', description: 'FD returns calculator' },
    // { id: 'rd', name: 'Recurring Deposit', description: 'RD maturity calculator' },
    // { id: 'sip', name: 'SIP Calculator', description: 'SIP returns estimator' },
    // { id: 'loan', name: 'Loan Eligibility', description: 'Check loan amount' },
    // { id: 'retirement', name: 'Retirement', description: 'Retirement planning' },
  ];

  return (
    <>
      <Hero
        title="Financial Calculators"
        subtitle="Plan your finances better with our easy-to-use calculators. Get instant results and make informed decisions."
        ctaText="Start Calculating"
        ctaLink="#calculator"
        imagePath="/images/hero/calculator-bg.jpg"
        height='large'
      />

      <section id="calculator" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Calculator Tabs */}
          <div className="bg-white rounded-lg border border-gray-200 p-1 inline-flex flex-wrap mb-8">
            {calculators.map((calc) => (
              <button
                key={calc.id}
                onClick={() => setActiveCalculator(calc.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeCalculator === calc.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {calc.name}
              </button>
            ))}
          </div>

          {/* Calculator Display */}
          <div className="max-w-2xl mx-auto">
            {activeCalculator === 'emi' && <Calculator />}
            
            {activeCalculator !== 'emi' && (
              <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CalcIcon className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Coming Soon
                </h3>
                <p className="text-gray-600 text-sm">
                  This calculator is under development. Please check back later.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}