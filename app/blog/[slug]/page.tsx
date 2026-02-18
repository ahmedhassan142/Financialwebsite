'use client';

import { useState, useEffect } from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Calendar, User, Clock, Share2, Bookmark, 
  Heart, ArrowLeft, Facebook, Twitter, Linkedin,
  MessageCircle, Eye, Tag, ChevronLeft, ChevronRight
} from 'lucide-react';

// Blog post type definition (matching your blog page)
interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorAvatar?: string;
  authorBio?: string;
  date: string;
  category: string;
  tags: string[];
  image: string;
  images?: string[];
  readTime: string;
  featured?: boolean;
  views?: number;
  comments?: number;
  relatedPosts?: number[];
}

// Blog data (same as your blog page)
const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: '10-essential-tips-for-first-time-investors',
    title: '10 Essential Tips for First-Time Investors',
    excerpt: 'Learn the fundamental principles of investing and how to start building your wealth portfolio.',
    content: `
      <h2>Introduction to Investing</h2>
      <p>Investing can seem daunting for beginners, but with the right knowledge and strategy, it can be one of the most effective ways to build long-term wealth. This comprehensive guide will walk you through everything you need to know as a first-time investor.</p>
      
      <h3>1. Start Early</h3>
      <p>The power of compound interest cannot be overstated. The earlier you start investing, the more time your money has to grow. Even small amounts invested regularly can grow significantly over time.</p>
      
      <h3>2. Understand Your Risk Tolerance</h3>
      <p>Every investment carries some level of risk. Before investing, assess your risk tolerance based on your financial goals, timeline, and comfort level with market fluctuations.</p>
      
      <h3>3. Diversify Your Portfolio</h3>
      <p>Don't put all your eggs in one basket. Spread your investments across different asset classes to minimize risk. A well-diversified portfolio might include stocks, bonds, real estate, and other investments.</p>
      
      <h3>4. Research Before Investing</h3>
      <p>Never invest in something you don't understand. Take time to research companies, industries, and investment vehicles before committing your money.</p>
      
      <h3>5. Think Long-Term</h3>
      <p>Successful investing is about time in the market, not timing the market. Avoid making impulsive decisions based on short-term market fluctuations.</p>
      
      <h3>6. Consider Index Funds</h3>
      <p>For beginners, low-cost index funds or ETFs can be an excellent way to gain broad market exposure with minimal effort and lower fees.</p>
      
      <h3>7. Reinvest Dividends</h3>
      <p>Reinvesting dividends can significantly boost your returns over time through the power of compound growth.</p>
      
      <h3>8. Keep Costs Low</h3>
      <p>Pay attention to fees, commissions, and expenses. High costs can eat into your returns significantly over time.</p>
      
      <h3>9. Stay Informed</h3>
      <p>Keep up with financial news and market trends, but don't let short-term noise derail your long-term strategy.</p>
      
      <h3>10. Consult a Professional</h3>
      <p>Consider working with a financial advisor, especially as your portfolio grows. They can provide personalized advice and help you stay on track.</p>
      
      <h2>Conclusion</h2>
      <p>Remember, investing is a journey, not a destination. Start with small amounts, learn from your experiences, and gradually build your knowledge and portfolio over time.</p>
    `,
    author: 'John Smith',
    authorAvatar: '/images/authors/john-smith.jpg',
    authorBio: 'John Smith is a certified financial planner with over 15 years of experience in investment management. He specializes in helping beginners navigate the world of investing.',
    date: '2024-02-15',
    category: 'Investing',
    tags: ['investing', 'beginners', 'wealth', 'stocks', 'bonds'],
    image: '/images/blog/investing-tips.jpg',
    images: [
      '/images/blog/investing-tips.jpg',
      '/images/blog/investing-2.jpg',
      '/images/blog/investing-3.jpg',
    ],
    readTime: '5 min read',
    featured: true,
    views: 1234,
    comments: 23,
    relatedPosts: [2, 3, 6],
  },
  {
    id: 2,
    slug: 'understanding-credit-scores-complete-guide',
    title: 'Understanding Credit Scores: A Complete Guide',
    excerpt: 'Everything you need to know about credit scores, how they are calculated, and ways to improve them.',
    content: `
      <h2>What is a Credit Score?</h2>
      <p>A credit score is a three-digit number that lenders use to determine how likely you are to repay your debts. It's based on your credit history and can range from 300 to 850.</p>
      
      <h3>Factors That Affect Your Credit Score</h3>
      <ul>
        <li>Payment history (35%)</li>
        <li>Credit utilization (30%)</li>
        <li>Length of credit history (15%)</li>
        <li>Credit mix (10%)</li>
        <li>New credit inquiries (10%)</li>
      </ul>
      
      <h3>How to Improve Your Credit Score</h3>
      <p>1. Pay your bills on time</p>
      <p>2. Keep credit card balances low</p>
      <p>3. Don't close old credit accounts</p>
      <p>4. Limit new credit applications</p>
      <p>5. Check your credit report regularly</p>
    `,
    author: 'Sarah Johnson',
    authorAvatar: '/images/authors/sarah-johnson.jpg',
    authorBio: 'Sarah Johnson is a credit expert with over a decade of experience helping individuals improve their credit scores.',
    date: '2024-02-10',
    category: 'Credit',
    tags: ['credit', 'finance', 'tips'],
    image: '/images/blog/credit-score.jpg',
    images: [
      '/images/blog/credit-score.jpg',
      '/images/blog/credit-score-2.jpg',
    ],
    readTime: '7 min read',
    featured: false,
    views: 2341,
    comments: 45,
    relatedPosts: [1, 5, 7],
  },
  {
    id: 3,
    slug: 'tax-saving-strategies-for-salaried-employees',
    title: 'Tax Saving Strategies for Salaried Employees',
    excerpt: 'Discover effective ways to save taxes and maximize your take-home salary legally.',
    content: `
      <h2>Tax Saving Strategies for Salaried Employees</h2>
      <p>As a salaried employee, there are numerous ways to legally reduce your tax burden. Here are some effective strategies:</p>
      
      <h3>1. Section 80C Investments</h3>
      <p>Invest up to ₹1.5 lakh in tax-saving instruments like PPF, ELSS, EPF, life insurance premiums, etc.</p>
      
      <h3>2. House Rent Allowance (HRA)</h3>
      <p>If you live in a rented house, you can claim HRA exemption to reduce your taxable income.</p>
      
      <h3>3. Home Loan Benefits</h3>
      <p>Claim deductions on both principal (Section 80C) and interest payments (Section 24) on home loans.</p>
      
      <h3>4. Medical Insurance Premiums</h3>
      <p>Section 80D allows deductions for health insurance premiums paid for yourself and your family.</p>
      
      <h3>5. Education Loan Interest</h3>
      <p>Deduction under Section 80E for interest paid on education loans.</p>
    `,
    author: 'Michael Chen',
    authorAvatar: '/images/authors/michael-chen.jpg',
    authorBio: 'Michael Chen is a tax consultant with expertise in helping salaried employees optimize their tax planning.',
    date: '2024-02-05',
    category: 'Tax',
    tags: ['tax', 'salary', 'saving'],
    image: '/images/blog/tax-saving.jpg',
    images: ['/images/blog/tax-saving.jpg'],
    readTime: '6 min read',
    featured: true,
    views: 3456,
    comments: 34,
    relatedPosts: [1, 2, 8],
  },
  {
    id: 4,
    slug: 'retirement-planning-in-your-30s',
    title: 'Retirement Planning in Your 30s',
    excerpt: 'Why starting early matters and how to build a substantial retirement corpus.',
    content: `
      <h2>Retirement Planning in Your 30s</h2>
      <p>Your 30s are the perfect time to start serious retirement planning. You have enough earning years ahead to build a substantial corpus.</p>
      
      <h3>Why Start in Your 30s?</h3>
      <p>The power of compounding works best when you start early. Even small amounts invested in your 30s can grow significantly by retirement age.</p>
      
      <h3>How Much to Save?</h3>
      <p>Aim to save at least 15-20% of your income for retirement. This includes employer contributions to retirement accounts.</p>
      
      <h3>Investment Options</h3>
      <ul>
        <li>401(k) or similar employer plans</li>
        <li>IRAs (Traditional or Roth)</li>
        <li>Index funds and ETFs</li>
        <li>Real estate investments</li>
      </ul>
    `,
    author: 'Priya Patel',
    authorAvatar: '/images/authors/priya-patel.jpg',
    authorBio: 'Priya Patel is a retirement planning specialist with expertise in helping young professionals plan for their future.',
    date: '2024-01-28',
    category: 'Retirement',
    tags: ['retirement', 'planning', 'future'],
    image: '/images/blog/retirement.jpg',
    images: ['/images/blog/retirement.jpg'],
    readTime: '8 min read',
    featured: false,
    views: 1567,
    comments: 19,
    relatedPosts: [1, 3, 6],
  },
  {
    id: 5,
    slug: 'insurance-term-vs-whole-life',
    title: 'Insurance: Term vs Whole Life',
    excerpt: 'Compare different life insurance options and choose the right coverage for your family.',
    content: `
      <h2>Term vs Whole Life Insurance</h2>
      <p>Choosing between term and whole life insurance is one of the most important financial decisions you'll make.</p>
      
      <h3>Term Life Insurance</h3>
      <p>Term life provides coverage for a specific period (e.g., 10, 20, or 30 years). It's pure protection with no investment component.</p>
      <p><strong>Pros:</strong> Lower premiums, simple to understand</p>
      <p><strong>Cons:</strong> No cash value, coverage ends after term</p>
      
      <h3>Whole Life Insurance</h3>
      <p>Whole life provides lifetime coverage and includes a cash value component that grows over time.</p>
      <p><strong>Pros:</strong> Lifetime coverage, cash value accumulation</p>
      <p><strong>Cons:</strong> Higher premiums, complex structure</p>
    `,
    author: 'David Wilson',
    authorAvatar: '/images/authors/david-wilson.jpg',
    authorBio: 'David Wilson is an insurance expert with over 20 years of experience in helping families choose the right coverage.',
    date: '2024-01-20',
    category: 'Insurance',
    tags: ['insurance', 'life', 'protection'],
    image: '/images/blog/insurance.jpg',
    images: ['/images/blog/insurance.jpg'],
    readTime: '4 min read',
    featured: false,
    views: 2890,
    comments: 56,
    relatedPosts: [2, 4, 7],
  },
  {
    id: 6,
    slug: 'understanding-mutual-funds',
    title: 'Understanding Mutual Funds',
    excerpt: 'A beginner\'s guide to mutual funds, their types, and how to select the right funds.',
    content: `
      <h2>What are Mutual Funds?</h2>
      <p>Mutual funds pool money from multiple investors to invest in a diversified portfolio of stocks, bonds, or other securities.</p>
      
      <h3>Types of Mutual Funds</h3>
      <ul>
        <li><strong>Equity Funds:</strong> Invest primarily in stocks</li>
        <li><strong>Debt Funds:</strong> Invest in fixed-income securities</li>
        <li><strong>Hybrid Funds:</strong> Mix of equity and debt</li>
        <li><strong>Index Funds:</strong> Track a market index</li>
        <li><strong>Sector Funds:</strong> Focus on specific sectors</li>
      </ul>
      
      <h3>How to Choose Mutual Funds</h3>
      <p>Consider your investment goals, risk tolerance, time horizon, and the fund's track record before investing.</p>
    `,
    author: 'Lisa Chen',
    authorAvatar: '/images/authors/lisa-chen.jpg',
    authorBio: 'Lisa Chen is a mutual fund specialist who helps beginners navigate the world of fund investments.',
    date: '2024-01-15',
    category: 'Investing',
    tags: ['mutual funds', 'investing', 'beginners'],
    image: '/images/blog/mutual-funds.jpg',
    images: ['/images/blog/mutual-funds.jpg'],
    readTime: '6 min read',
    featured: true,
    views: 4321,
    comments: 67,
    relatedPosts: [1, 3, 4],
  },
  {
    id: 7,
    slug: 'emergency-fund-why-you-need-one',
    title: 'Emergency Fund: Why You Need One',
    excerpt: 'Learn why an emergency fund is crucial and how to build one that suits your needs.',
    content: `
      <h2>The Importance of an Emergency Fund</h2>
      <p>An emergency fund is money set aside for unexpected expenses like job loss, medical emergencies, or urgent home repairs.</p>
      
      <h3>How Much Should You Save?</h3>
      <p>Most financial experts recommend saving 3-6 months of living expenses in your emergency fund.</p>
      
      <h3>Where to Keep Your Emergency Fund</h3>
      <ul>
        <li>High-yield savings account</li>
        <li>Money market account</li>
        <li>Short-term certificates of deposit</li>
      </ul>
      
      <h3>How to Build an Emergency Fund</h3>
      <p>Start small, automate your savings, and gradually increase your contributions over time.</p>
    `,
    author: 'Robert Brown',
    authorAvatar: '/images/authors/robert-brown.jpg',
    authorBio: 'Robert Brown is a personal finance expert who specializes in helping people build financial security.',
    date: '2024-01-10',
    category: 'Personal Finance',
    tags: ['emergency', 'savings', 'finance'],
    image: '/images/blog/emergency-fund.jpg',
    images: ['/images/blog/emergency-fund.jpg'],
    readTime: '5 min read',
    featured: false,
    views: 1987,
    comments: 28,
    relatedPosts: [2, 4, 5],
  },
  {
    id: 8,
    slug: 'capital-gains-tax-explained',
    title: 'Capital Gains Tax Explained',
    excerpt: 'Understanding capital gains tax and strategies to minimize your tax liability.',
    content: `
      <h2>What is Capital Gains Tax?</h2>
      <p>Capital gains tax is a tax on the profit from selling an asset you've held for investment purposes.</p>
      
      <h3>Short-term vs Long-term Capital Gains</h3>
      <p><strong>Short-term:</strong> Assets held for less than a year, taxed at ordinary income rates</p>
      <p><strong>Long-term:</strong> Assets held for more than a year, taxed at preferential rates</p>
      
      <h3>Strategies to Minimize Capital Gains Tax</h3>
      <ul>
        <li>Hold assets for more than a year</li>
        <li>Offset gains with losses (tax-loss harvesting)</li>
        <li>Invest in tax-advantaged accounts</li>
        <li>Consider charitable donations</li>
      </ul>
    `,
    author: 'Emma Davis',
    authorAvatar: '/images/authors/emma-davis.jpg',
    authorBio: 'Emma Davis is a tax specialist who helps investors understand and minimize their capital gains tax liability.',
    date: '2024-01-05',
    category: 'Tax',
    tags: ['tax', 'capital gains', 'investing'],
    image: '/images/blog/capital-gains.jpg',
    images: ['/images/blog/capital-gains.jpg'],
    readTime: '7 min read',
    featured: false,
    views: 2765,
    comments: 43,
    relatedPosts: [1, 3, 6],
  },
  {
    id: 9,
    slug: 'health-insurance-what-to-look-for',
    title: 'Health Insurance: What to Look For',
    excerpt: 'Key factors to consider when choosing a health insurance policy for you and your family.',
    content: `
      <h2>Choosing the Right Health Insurance</h2>
      <p>Health insurance is essential for protecting your finances from unexpected medical expenses.</p>
      
      <h3>Key Factors to Consider</h3>
      <ul>
        <li><strong>Coverage:</strong> What medical services are included?</li>
        <li><strong>Network:</strong> Which hospitals and doctors are in-network?</li>
        <li><strong>Premiums:</strong> How much do you pay monthly?</li>
        <li><strong>Deductibles:</strong> How much you pay before coverage kicks in</li>
        <li><strong>Co-payments:</strong> Your share of costs after deductible</li>
        <li><strong>Out-of-pocket maximum:</strong> Maximum you'll pay in a year</li>
      </ul>
      
      <h3>Types of Health Insurance Plans</h3>
      <p>HMO, PPO, EPO, and POS plans each have different features and limitations.</p>
    `,
    author: 'James Wilson',
    authorAvatar: '/images/authors/james-wilson.jpg',
    authorBio: 'James Wilson is a healthcare insurance specialist with expertise in helping families find the right coverage.',
    date: '2023-12-28',
    category: 'Insurance',
    tags: ['health insurance', 'medical', 'coverage'],
    image: '/images/blog/health-insurance.jpg',
    images: ['/images/blog/health-insurance.jpg'],
    readTime: '6 min read',
    featured: false,
    views: 3124,
    comments: 52,
    relatedPosts: [2, 5, 7],
  },
];

// Helper function to get post by slug
const getPostBySlug = (slug: string): BlogPost | undefined => {
  return blogPosts.find(post => post.slug === slug);
};

// Helper function to get related posts
const getRelatedPosts = (currentPost: BlogPost): BlogPost[] => {
  // Find posts in same category or with similar tags
  return blogPosts
    .filter(post => 
      post.id !== currentPost.id && 
      (post.category === currentPost.category || 
       post.tags.some(tag => currentPost.tags.includes(tag)))
    )
    .slice(0, 3);
};

export default function BlogDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  const [post, setPost] = useState<BlogPost | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [mainImageIndex, setMainImageIndex] = useState(0);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      const foundPost = getPostBySlug(slug);
      if (!foundPost) {
        notFound();
        return;
      }
      
      setPost(foundPost);
      
      // Get related posts
      setRelatedPosts(getRelatedPosts(foundPost));
      
      setLoading(false);
    }, 500);
  }, [slug]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const nextImage = () => {
    if (post?.images && post.images.length > 1) {
      setMainImageIndex(prev => 
        prev === post.images!.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (post?.images && post.images.length > 1) {
      setMainImageIndex(prev => 
        prev === 0 ? post.images!.length - 1 : prev - 1
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="h-96 bg-gray-200 rounded-lg mb-6"></div>
            <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
            <div className="space-y-4">
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-600 hover:text-blue-600">
              Home
            </Link>
            <span className="text-gray-400">/</span>
            <Link href="/blog" className="text-gray-600 hover:text-blue-600">
              Blog
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium line-clamp-1">{post.title}</span>
          </div>
        </div>
      </div>

      {/* Article Header */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Category and Meta */}
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
              {post.category}
            </span>
            <span className="text-gray-500 text-sm flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              {post.readTime}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {post.title}
          </h1>

          {/* Author and Date */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                {post.authorAvatar ? (
                  <Image
                    src={post.authorAvatar}
                    alt={post.author}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-blue-100 text-blue-600 font-bold text-xl">
                    {post.author.charAt(0)}
                  </div>
                )}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{post.author}</p>
                <div className="flex items-center text-sm text-gray-500">
                  <Calendar className="w-4 h-4 mr-1" />
                  {formatDate(post.date)}
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsLiked(!isLiked)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Like article"
              >
                <Heart className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
              </button>
              <button
                onClick={() => setIsBookmarked(!isBookmarked)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Bookmark article"
              >
                <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-blue-500 text-blue-500' : 'text-gray-600'}`} />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" aria-label="Share article">
                <Share2 className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Featured Image Gallery */}
          <div className="relative mb-8">
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden">
              <Image
                src={post.images && post.images.length > 0 ? post.images[mainImageIndex] : post.image}
                alt={post.title}
                fill
                className="object-cover"
                priority
              />
              
              {post.images && post.images.length > 1 && (
                <>
                  {/* Navigation Arrows */}
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5 text-gray-700" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5 text-gray-700" />
                  </button>
                  
                  {/* Image Counter */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm">
                    {mainImageIndex + 1} / {post.images.length}
                  </div>
                </>
              )}
            </div>
            
            {/* Thumbnail Strip */}
            {post.images && post.images.length > 1 && (
              <div className="flex space-x-2 mt-4 overflow-x-auto pb-2">
                {post.images.map((image: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => setMainImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      mainImageIndex === index ? 'border-blue-600' : 'border-transparent hover:border-gray-300'
                    }`}
                    aria-label={`View image ${index + 1}`}
                  >
                    <Image
                      src={image}
                      alt={`Thumbnail ${index + 1}`}
                      width={80}
                      height={80}
                      className="object-cover w-full h-full"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Article Stats */}
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-8 pb-8 border-b border-gray-200">
            <div className="flex items-center">
              <Eye className="w-4 h-4 mr-1" />
              <span>{post.views?.toLocaleString()} views</span>
            </div>
            <div className="flex items-center">
              <MessageCircle className="w-4 h-4 mr-1" />
              <span>{post.comments} comments</span>
            </div>
            <div className="flex items-center">
              <Tag className="w-4 h-4 mr-1" />
              <div className="flex gap-1">
                {post.tags.slice(0, 3).map((tag, index) => (
                  <Link
                    key={index}
                    href={`/blog?tag=${tag}`}
                    className="hover:text-blue-600 transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
                {post.tags.length > 3 && <span>+{post.tags.length - 3}</span>}
              </div>
            </div>
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none mb-12">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </div>

          {/* Tags */}
          <div className="mb-12 pb-8 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag, index) => (
                <Link
                  key={index}
                  href={`/blog?tag=${tag}`}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </div>

          {/* Author Bio */}
          {post.authorBio && (
            <div className="bg-gray-50 rounded-xl p-6 mb-12">
              <div className="flex items-start space-x-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                  {post.authorAvatar ? (
                    <Image
                      src={post.authorAvatar}
                      alt={post.author}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-blue-100 text-blue-600 font-bold text-2xl">
                      {post.author.charAt(0)}
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">About {post.author}</h3>
                  <p className="text-gray-600 mb-3">{post.authorBio}</p>
                  {/* <Link href={`/blog?author=${encodeURIComponent(post.author)}`} className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                    View all articles by {post.author}
                  </Link> */}
                </div>
              </div>
            </div>
          )}

          {/* Share Section */}
          <div className="mb-12">
            {/* <h3 className="text-lg font-semibold text-gray-900 mb-4">Share this article</h3>
            <div className="flex space-x-3">
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
                aria-label="Share on Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}&text=${encodeURIComponent(post.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-400 text-white rounded-lg flex items-center justify-center hover:bg-blue-500 transition-colors"
                aria-label="Share on Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-700 text-white rounded-lg flex items-center justify-center hover:bg-blue-800 transition-colors"
                aria-label="Share on LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div> */}
          </div>

          {/* Comments Section */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Comments ({post.comments})</h3>
            
            {/* Comment Form */}
            <form className="mb-8" onSubmit={(e) => e.preventDefault()}>
              <textarea
                placeholder="Leave a comment..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              ></textarea>
              <button 
                type="submit"
                className="mt-3 px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Post Comment
              </button>
            </form>

            {/* Comments List - Placeholder */}
            <div className="space-y-6">
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex-shrink-0"></div>
                <div>
                  <div className="flex items-center mb-2">
                    <span className="font-semibold text-gray-900 mr-3">Jane Doe</span>
                    <span className="text-sm text-gray-500">2 days ago</span>
                  </div>
                  <p className="text-gray-700">Great article! Very helpful for beginners like me.</p>
                </div>
              </div>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex-shrink-0"></div>
                <div>
                  <div className="flex items-center mb-2">
                    <span className="font-semibold text-gray-900 mr-3">John Smith</span>
                    <span className="text-sm text-gray-500">1 day ago</span>
                  </div>
                  <p className="text-gray-700">Thanks for sharing these valuable insights!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <div className="bg-gray-50 py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Articles</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((related) => (
                <Link
                  key={related.id}
                  href={`/blog/${related.slug}`}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
                >
                  <div className="relative h-48">
                    <Image
                      src={related.image}
                      alt={related.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                        {related.category}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {related.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {related.excerpt}
                    </p>
                    <div className="mt-3 flex items-center text-xs text-gray-500">
                      <User className="w-3 h-3 mr-1" />
                      <span>{related.author}</span>
                      <span className="mx-2">•</span>
                      <Clock className="w-3 h-3 mr-1" />
                      <span>{related.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Back to Blog */}
      <div className="border-t border-gray-200 py-8">
        <div className="container mx-auto px-4">
          <Link
            href="/blog"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to All Articles
          </Link>
        </div>
      </div>
    </main>
  );
}