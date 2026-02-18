import Link from 'next/link';
import Hero from '@/components/Hero';
import Image from 'next/image';
import { 
  Target, Eye, Heart, Users, Award, TrendingUp, 
  Shield, Clock, CheckCircle, ArrowRight 
} from 'lucide-react';

export default function AboutPage() {
  const stats = [
    { value: '10+', label: 'Years of Excellence' },
    { value: '50K+', label: 'Happy Clients' },
    { value: '₹10B+', label: 'Assets Managed' },
    { value: '98%', label: 'Client Satisfaction' },
  ];

  const values = [
    {
      icon: Shield,
      title: 'Trust & Integrity',
      description: 'We believe in complete transparency and ethical practices in all our dealings.'
    },
    {
      icon: Users,
      title: 'Client First',
      description: 'Your financial goals are our priority. We tailor solutions to your unique needs.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Striving for the highest standards in service and financial advice.'
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'Leveraging technology to provide cutting-edge financial solutions.'
    },
    {
      icon: Heart,
      title: 'Compassion',
      description: 'Understanding your concerns and guiding you with empathy.'
    },
    {
      icon: Clock,
      title: 'Commitment',
      description: 'Dedicated to your long-term financial success and well-being.'
    },
  ];

  const team = [
    {
      name: 'John Smith',
      position: 'CEO & Founder',
      image: '/images/team/john-smith.jpg',
      bio: '25+ years of experience in investment banking and wealth management.'
    },
    {
      name: 'Sarah Johnson',
      position: 'Chief Investment Officer',
      image: '/images/team/sarah-johnson.jpg',
      bio: 'CFA charterholder with expertise in portfolio management and market analysis.'
    },
    {
      name: 'Michael Chen',
      position: 'Head of Tax Consulting',
      image: '/images/team/michael-chen.jpg',
      bio: 'Former IRS agent specializing in tax planning and compliance.'
    },
    {
      name: 'Priya Patel',
      position: 'Senior Financial Advisor',
      image: '/images/team/priya-patel.jpg',
      bio: 'Certified Financial Planner with focus on retirement and estate planning.'
    },
  ];

  const milestones = [
    { year: '2016', title: 'Company Founded', description: 'Started with a vision to democratize financial advice.' },
    { year: '2018', title: 'SEBI Registration', description: 'Registered as an Investment Advisor with SEBI.' },
    { year: '2020', title: '10,000 Clients', description: 'Reached the milestone of serving 10,000 happy clients.' },
    { year: '2022', title: 'Digital Transformation', description: 'Launched our AI-powered financial planning platform.' },
    { year: '2024', title: 'Pan-India Presence', description: 'Expanded operations to 15 cities across India.' },
    { year: '2026', title: 'Global Recognition', description: 'Awarded "Best Financial Advisory Firm" by Asia Finance.' },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      <Hero
        title="About FinWise"
        subtitle="We're on a mission to empower individuals and families with the knowledge and tools they need to achieve financial freedom."
        imagePath="/images/hero/about-bg.jpg"
        height="large"
      />

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Founded in 2016, FinWise began with a simple yet powerful idea: everyone deserves access to quality financial advice. What started as a small team of passionate financial experts has grown into one of India's most trusted financial advisory firms.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Over the years, we've helped thousands of individuals and families navigate the complexities of personal finance, from first-time investments to retirement planning. Our commitment to transparency, integrity, and client success has been the cornerstone of our growth.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Today, with over 50,000 happy clients and ₹10 billion in assets under management, we continue to innovate and expand our services to meet the evolving needs of our clients.
              </p>
              <div className="flex items-center space-x-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Get in Touch
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                >
                  Our Services
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-blue-600 rounded-lg p-6 text-white">
                  <Target className="w-8 h-8 mb-3" />
                  <h3 className="font-bold text-xl mb-1">Mission</h3>
                  <p className="text-blue-100 text-sm">Empower financial freedom through expert guidance</p>
                </div>
                <div className="bg-gray-900 rounded-lg p-6 text-white">
                  <Eye className="w-8 h-8 mb-3" />
                  <h3 className="font-bold text-xl mb-1">Vision</h3>
                  <p className="text-gray-300 text-sm">Be India's most trusted financial partner</p>
                </div>
              </div>
              <div className="mt-8">
                <div className="bg-gray-100 rounded-lg p-6">
                  <Heart className="w-8 h-8 text-blue-600 mb-3" />
                  <h3 className="font-bold text-xl text-gray-900 mb-1">Values</h3>
                  <p className="text-gray-600 text-sm">Integrity, Excellence, Client First</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Key milestones that shaped our growth
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-blue-200"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className="w-1/2"></div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow"></div>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12'}`}>
                    <div className="bg-white rounded-xl shadow-lg p-6">
                      <span className="text-blue-600 font-bold text-lg">{milestone.year}</span>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Leadership Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Experienced professionals dedicated to your financial success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div key={index} className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-64 bg-gray-200 relative">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-blue-600 text-sm mb-3">{member.position}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose FinWise?</h2>
            <p className="text-blue-100 max-w-2xl mx-auto">
              What sets us apart from other financial advisory firms
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">SEBI Registered</h3>
              <p className="text-blue-100">Fully regulated and compliant with all financial authorities</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Team</h3>
              <p className="text-blue-100">Certified professionals with decades of combined experience</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Proven Track Record</h3>
              <p className="text-blue-100">Consistent returns and satisfied clients across India</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-gray-900 rounded-xl p-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Financial Journey?</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied clients who have achieved their financial goals with us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Schedule Consultation
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center px-6 py-3 border border-gray-600 text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}