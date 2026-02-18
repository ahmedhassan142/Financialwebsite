'use client';

import { useState } from 'react';
import Link from 'next/link';
import Hero from '@/components/Hero';
import { 
  Mail, Phone, MapPin, Clock, Send, CheckCircle, 
  Facebook, Twitter, Linkedin, Instagram, Youtube,
  ChevronRight, MessageCircle, Headphones, HelpCircle, AlertCircle
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    service: 'general'
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess(true);
        toast.success('Message sent successfully!');
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          service: 'general'
        });
        
        // Reset success message after 5 seconds
        setTimeout(() => setSuccess(false), 5000);
      } else {
        toast.error(data.error || 'Failed to send message');
      }
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: ['+1 (310) 555-0123', '+1 (424) 555-0456'],
      action: 'Call us',
      href: 'tel:+13105550123',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@finwise.com', 'support@finwise.com'],
      action: 'Email us',
      href: 'mailto:info@finwise.com',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600'
    },
    {
      icon: MapPin,
      title: 'Office',
      details: ['23825 Stuart Ranch Rd', 'Malibu, CA 90265, United States'],
      action: 'Get directions',
      href: 'https://maps.google.com/?q=23825+Stuart+Ranch+Rd+Malibu+CA+90265',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Monday - Friday: 9:00 AM - 6:00 PM PST', 'Saturday: 10:00 AM - 2:00 PM PST'],
      action: 'Sunday closed',
      href: null,
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600'
    }
  ];

  const services = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'loan', label: 'Personal Loan' },
    { value: 'investment', label: 'Investment Planning' },
    { value: 'tax', label: 'Tax Consulting' },
    { value: 'insurance', label: 'Insurance' },
    { value: 'retirement', label: 'Retirement Planning' },
    { value: 'complaint', label: 'Complaint' },
    { value: 'support', label: 'Technical Support' }
  ];

  const faqs = [
    {
      question: 'How quickly can I get a response?',
      answer: 'We typically respond to all inquiries within 24 hours during business days (PST).'
    },
    {
      question: 'Do you offer emergency support?',
      answer: 'Yes, for urgent matters related to loans or investments, please call our emergency helpline.'
    },
    {
      question: 'Can I schedule a video consultation?',
      answer: 'Absolutely! You can request a video consultation through our appointment system.'
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com/finwise', label: 'Facebook', color: 'hover:bg-blue-600' },
    { icon: Twitter, href: 'https://twitter.com/finwise', label: 'Twitter', color: 'hover:bg-blue-400' },
    { icon: Linkedin, href: 'https://linkedin.com/company/finwise', label: 'LinkedIn', color: 'hover:bg-blue-700' },
    { icon: Instagram, href: 'https://instagram.com/finwise', label: 'Instagram', color: 'hover:bg-pink-600' },
    { icon: Youtube, href: 'https://youtube.com/finwise', label: 'YouTube', color: 'hover:bg-red-600' }
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      <Hero
        title="Get in Touch"
        subtitle="Have questions? We're here to help. Reach out to us and we'll respond as soon as possible."
        ctaText="Schedule Consultation"
        ctaLink="/Contact"
        imagePath="/images/hero/contact-bg.jpg"
        height="large"
      />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-600 hover:text-blue-600">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <span className="text-gray-900 font-medium">Contact Us</span>
          </div>
        </div>
      </div>

      {/* Contact Information Cards */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className={`w-12 h-12 ${info.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className={`w-6 h-6 ${info.iconColor}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{info.title}</h3>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600 text-sm mb-1">{detail}</p>
                  ))}
                  {info.href && (
                    <a 
                      href={info.href}
                      className="inline-flex items-center text-sm text-blue-600 hover:text-blue-700 mt-3 font-medium"
                      target={info.title === 'Office' ? '_blank' : undefined}
                      rel={info.title === 'Office' ? 'noopener noreferrer' : undefined}
                    >
                      {info.action}
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
                
                {success && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <p className="text-green-700">Thank you for contacting us! We'll get back to you soon.</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="+1 (310) 555-0123"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Service Type
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        {services.map(service => (
                          <option key={service.value} value={service.value}>
                            {service.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Please describe your inquiry in detail..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 font-medium flex items-center justify-center"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-5 h-5 ml-2" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Quick Support */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Headphones className="w-5 h-5 mr-2 text-blue-600" />
                  Quick Support
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  For immediate assistance, try our quick support options:
                </p>
                <div className="space-y-3">
                  <a
                    href="tel:+13105550123"
                    className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <Phone className="w-5 h-5 text-blue-600 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Emergency Helpline</p>
                      <p className="text-xs text-gray-500">24/7 Available</p>
                    </div>
                  </a>
                  <a
                    href="#"
                    className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5 text-green-600 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Live Chat</p>
                      <p className="text-xs text-gray-500">Average response: 2 min</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* FAQs */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <HelpCircle className="w-5 h-5 mr-2 text-blue-600" />
                  Frequently Asked
                </h3>
                <div className="space-y-4">
                  {faqs.map((faq, index) => (
                    <div key={index}>
                      <p className="text-sm font-medium text-gray-900 mb-1">{faq.question}</p>
                      <p className="text-xs text-gray-600">{faq.answer}</p>
                    </div>
                  ))}
                </div>
                <Link
                  href="/faq"
                  className="inline-flex items-center text-sm text-blue-600 hover:text-blue-700 mt-4 font-medium"
                >
                  View all FAQs
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>

              {/* Social Media */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Connect With Us</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Follow us on social media for updates and financial tips
                </p>
                <div className="flex space-x-3">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className={`w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:text-white ${social.color} transition-colors`}
                      >
                        <Icon className="w-5 h-5" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="h-[400px] w-full bg-gray-200 relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3306.051239285576!2d-118.82044042427273!3d34.04128717316286!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80e81f5b0b0b0b0b%3A0x123456789abcdef!2s23825%20Stuart%20Ranch%20Rd%2C%20Malibu%2C%20CA%2090265!5e0!3m2!1sen!2sus!4v1709876543210!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Prefer to speak with someone directly?</h2>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Our customer support team is available 24/7 to assist you with any questions or concerns.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+13105550123"
                className="inline-flex items-center justify-center px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Start Live Chat
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}