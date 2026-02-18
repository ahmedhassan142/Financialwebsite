import Link from 'next/link';
import Hero from '@/components/Hero';
import { Shield, Lock, Eye, Database, Mail, Phone, MapPin, ChevronRight } from 'lucide-react';

export default function PrivacyPolicyPage() {
  const lastUpdated = "February 18, 2026";

  const sections = [
    {
      id: "information-we-collect",
      title: "1. Information We Collect",
      icon: Database,
      content: [
        {
          subtitle: "Personal Information",
          items: [
            "Name and contact details (email address, phone number, mailing address)",
            "Date of birth and government-issued identification (for verification purposes)",
            "Financial information (bank account details, income information, investment history)",
            "Employment information and professional background",
            "Tax-related information (PAN card, TDS details, etc.)"
          ]
        },
        {
          subtitle: "Technical Information",
          items: [
            "IP address and browser type",
            "Device information (operating system, device type)",
            "Pages visited and time spent on our website",
            "Referring website addresses",
            "Cookies and similar tracking technologies"
          ]
        },
        {
          subtitle: "Communication Data",
          items: [
            "Records of calls, emails, and chat conversations",
            "Feedback and survey responses",
            "Customer support inquiries"
          ]
        }
      ]
    },
    {
      id: "how-we-use-information",
      title: "2. How We Use Your Information",
      icon: Eye,
      content: [
        {
          subtitle: "Service Delivery",
          items: [
            "To provide and maintain our financial services",
            "To process transactions and send related information",
            "To verify your identity and prevent fraud",
            "To personalize your experience on our platform"
          ]
        },
        {
          subtitle: "Communication",
          items: [
            "To respond to your inquiries and provide customer support",
            "To send you updates about our services and promotions",
            "To notify you about changes to our policies or terms",
            "To send important account-related information"
          ]
        },
        {
          subtitle: "Improvement and Analytics",
          items: [
            "To analyze usage patterns and improve our website",
            "To develop new features and services",
            "To conduct research and data analysis",
            "To measure the effectiveness of our marketing campaigns"
          ]
        }
      ]
    },
    {
      id: "information-sharing",
      title: "3. Information Sharing and Disclosure",
      icon: Lock,
      content: [
        {
          subtitle: "Service Providers",
          items: [
            "Payment processors and financial institutions",
            "Cloud storage and hosting providers",
            "Analytics and marketing service providers",
            "Customer support and communication tools"
          ]
        },
        {
          subtitle: "Legal Requirements",
          items: [
            "To comply with applicable laws and regulations",
            "To respond to legal requests and court orders",
            "To protect our rights, privacy, safety, or property",
            "In connection with a business transfer (merger, acquisition, or sale)"
          ]
        },
        {
          subtitle: "With Your Consent",
          items: [
            "When you explicitly authorize us to share your information",
            "For specific purposes you have agreed to"
          ]
        }
      ]
    },
    {
      id: "data-security",
      title: "4. Data Security",
      icon: Shield,
      content: [
        {
          subtitle: "Security Measures",
          items: [
            "256-bit SSL encryption for all data transmission",
            "Multi-factor authentication for account access",
            "Regular security audits and penetration testing",
            "Strict access controls and employee training",
            "Secure data centers with 24/7 monitoring"
          ]
        },
        {
          subtitle: "Data Protection",
          items: [
            "All sensitive data is encrypted at rest",
            "Regular backups to prevent data loss",
            "Anonymization of data for analytics",
            "Compliance with industry security standards"
          ]
        }
      ]
    },
    {
      id: "your-rights",
      title: "5. Your Rights and Choices",
      icon: Eye,
      content: [
        {
          subtitle: "Access and Control",
          items: [
            "Right to access your personal information",
            "Right to correct inaccurate data",
            "Right to request deletion of your data",
            "Right to opt-out of marketing communications",
            "Right to data portability"
          ]
        },
        {
          subtitle: "Cookie Preferences",
          items: [
            "You can control cookies through your browser settings",
            "Opt-out of non-essential cookies",
            "Manage tracking preferences"
          ]
        }
      ]
    },
    {
      id: "data-retention",
      title: "6. Data Retention",
      icon: Database,
      content: [
        {
          subtitle: "Retention Periods",
          items: [
            "Account information: Retained as long as your account is active",
            "Transaction data: Retained for 7 years (legal requirement)",
            "Communication logs: Retained for 3 years",
            "Marketing data: Retained until you opt-out",
            "Analytics data: Retained in anonymized form indefinitely"
          ]
        }
      ]
    },
    {
      id: "children-privacy",
      title: "7. Children's Privacy",
      icon: Shield,
      content: [
        {
          items: [
            "Our services are not intended for individuals under 18 years of age",
            "We do not knowingly collect information from minors",
            "If we discover we have collected minor's information, we will delete it",
            "Parents or guardians can contact us to request removal of minor's information"
          ]
        }
      ]
    },
    {
      id: "international-transfers",
      title: "8. International Data Transfers",
      icon: MapPin,
      content: [
        {
          items: [
            "Your information may be transferred to and processed in countries other than your own",
            "We ensure appropriate safeguards are in place for such transfers",
            "Data transfer mechanisms include standard contractual clauses",
            "We comply with international data protection frameworks"
          ]
        }
      ]
    },
    {
      id: "policy-changes",
      title: "9. Changes to This Privacy Policy",
      icon: Eye,
      content: [
        {
          items: [
            "We may update this policy periodically to reflect changes in our practices",
            "We will notify you of material changes via email or website notice",
            "Continued use of our services after changes constitutes acceptance",
            "Previous versions of this policy are available upon request"
          ]
        }
      ]
    }
  ];

  const contacts = [
    {
      icon: Mail,
      label: "Email",
      value: "privacy@finwise.com",
      href: "mailto:privacy@finwise.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 12345 67890",
      href: "tel:+911234567890"
    },
    {
      icon: MapPin,
      label: "Address",
      value: "123 Financial District, Mumbai - 400001, India",
      href: null
    }
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      <Hero
        title="Privacy Policy"
        subtitle="Your privacy is important to us. Learn how we collect, use, and protect your information."
        imagePath="/images/hero/privacy-bg.jpg"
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
            <span className="text-gray-900 font-medium">Privacy Policy</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <h2 className="text-lg font-bold text-gray-900 mb-4">On this page</h2>
              <nav className="space-y-2">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="flex items-center text-sm text-gray-600 hover:text-blue-600 py-1.5 transition-colors"
                  >
                    <ChevronRight className="w-3 h-3 mr-2 flex-shrink-0" />
                    <span>{section.title.replace(/^\d+\.\s/, '')}</span>
                  </a>
                ))}
              </nav>

              {/* Contact Card */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3">Have questions?</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Contact our privacy team for any concerns about your data.
                </p>
                <Link
                  href="/contact"
                  className="block w-full text-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-xl shadow-lg p-8">
              {/* Introduction */}
              <div className="mb-8 pb-8 border-b border-gray-200">
                <p className="text-gray-700 leading-relaxed">
                  At FinWise, we take your privacy seriously. This Privacy Policy explains how we collect, 
                  use, disclose, and safeguard your information when you visit our website or use our financial 
                  services. Please read this privacy policy carefully. If you do not agree with the terms of this 
                  privacy policy, please do not access the site.
                </p>
                <p className="text-sm text-gray-500 mt-4">Last Updated: {lastUpdated}</p>
              </div>

              {/* Sections */}
              <div className="space-y-12">
                {sections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <section key={section.id} id={section.id} className="scroll-mt-24">
                      <div className="flex items-start mb-6">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                          <Icon className="w-5 h-5 text-blue-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
                      </div>
                      
                      <div className="space-y-6 pl-14">
                        {section.content.map((subsection, idx) => (
                          <div key={idx}>
                            {
                            //@ts-ignore
                            subsection.subtitle && (
                              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                                {
                                //@ts-ignore
                                subsection.subtitle}
                              </h3>
                            )}
                            <ul className="space-y-2">
                              {subsection.items.map((item, itemIdx) => (
                                <li key={itemIdx} className="flex items-start text-gray-700">
                                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>

              {/* Contact Information */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Us</h2>
                <p className="text-gray-700 mb-6">
                  If you have questions or concerns about this Privacy Policy or our data practices, 
                  please contact us at:
                </p>
                
                <div className="grid md:grid-cols-3 gap-4">
                  {contacts.map((contact, index) => {
                    const Icon = contact.icon;
                    return (
                      <div key={index} className="bg-gray-50 rounded-lg p-4">
                        <Icon className="w-5 h-5 text-blue-600 mb-2" />
                        <p className="text-sm text-gray-600 mb-1">{contact.label}</p>
                        {contact.href ? (
                          <a 
                            href={contact.href}
                            className="text-gray-900 font-medium hover:text-blue-600 transition-colors"
                          >
                            {contact.value}
                          </a>
                        ) : (
                          <p className="text-gray-900 font-medium">{contact.value}</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Policy Acceptance */}
              <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  By using our services, you acknowledge that you have read and understood this Privacy Policy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Links */}
      <div className="bg-white border-t border-gray-200 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Related Information</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Link
              href="/terms"
              className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-center"
            >
              <Lock className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Terms of Service</h3>
              <p className="text-sm text-gray-600">Read our terms and conditions</p>
            </Link>
            
            <Link
              href="/cookies"
              className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-center"
            >
              <Database className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Cookie Policy</h3>
              <p className="text-sm text-gray-600">Learn about our use of cookies</p>
            </Link>
            
            <Link
              href="/gdpr"
              className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-center"
            >
              <Shield className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">GDPR Compliance</h3>
              <p className="text-sm text-gray-600">Information for EU residents</p>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}