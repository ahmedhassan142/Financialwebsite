'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Hero from '@/components/Hero';
import { Calendar, User, Search, X, ChevronDown, Filter, Grid, List, Tag, Eye, MessageCircle } from 'lucide-react';
import Image from 'next/image';

// Blog post type definition
interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorAvatar?: string;
  date: string;
  category: string;
  tags: string[];
  image: string;
  readTime: string;
  featured?: boolean;
  views?: number;
  comments?: number;
}

// Mock blog data
const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: '10-essential-tips-for-first-time-investors',
    title: '10 Essential Tips for First-Time Investors',
    excerpt: 'Learn the fundamental principles of investing and how to start building your wealth portfolio.',
    content: 'Full content here...',
    author: 'John Smith',
    authorAvatar: '/images/authors/john-smith.jpg',
    date: '2024-02-15',
    category: 'Investing',
    tags: ['investing', 'beginners', 'wealth'],
    image: '/images/blog/investing-tips.jpg',
    readTime: '5 min read',
    featured: true,
    views: 1234,
    comments: 23,
  },
  {
    id: 2,
    slug: 'understanding-credit-scores-complete-guide',
    title: 'Understanding Credit Scores: A Complete Guide',
    excerpt: 'Everything you need to know about credit scores, how they are calculated, and ways to improve them.',
    content: 'Full content here...',
    author: 'Sarah Johnson',
    authorAvatar: '/images/authors/sarah-johnson.jpg',
    date: '2024-02-10',
    category: 'Credit',
    tags: ['credit', 'finance', 'tips'],
    image: '/images/blog/credit-score.jpg',
    readTime: '7 min read',
    views: 2341,
    comments: 45,
  },
  {
    id: 3,
    slug: 'tax-saving-strategies-for-salaried-employees',
    title: 'Tax Saving Strategies for Salaried Employees',
    excerpt: 'Discover effective ways to save taxes and maximize your take-home salary legally.',
    content: 'Full content here...',
    author: 'Michael Chen',
    authorAvatar: '/images/authors/michael-chen.jpg',
    date: '2024-02-05',
    category: 'Tax',
    tags: ['tax', 'salary', 'saving'],
    image: '/images/blog/tax-saving.jpg',
    readTime: '6 min read',
    featured: true,
    views: 3456,
    comments: 34,
  },
  {
    id: 4,
    slug: 'retirement-planning-in-your-30s',
    title: 'Retirement Planning in Your 30s',
    excerpt: 'Why starting early matters and how to build a substantial retirement corpus.',
    content: 'Full content here...',
    author: 'Priya Patel',
    authorAvatar: '/images/authors/priya-patel.jpg',
    date: '2024-01-28',
    category: 'Retirement',
    tags: ['retirement', 'planning', 'future'],
    image: '/images/blog/retirement.jpg',
    readTime: '8 min read',
    views: 1567,
    comments: 19,
  },
  {
    id: 5,
    slug: 'insurance-term-vs-whole-life',
    title: 'Insurance: Term vs Whole Life',
    excerpt: 'Compare different life insurance options and choose the right coverage for your family.',
    content: 'Full content here...',
    author: 'David Wilson',
    authorAvatar: '/images/authors/david-wilson.jpg',
    date: '2024-01-20',
    category: 'Insurance',
    tags: ['insurance', 'life', 'protection'],
    image: '/images/blog/insurance.jpg',
    readTime: '4 min read',
    views: 2890,
    comments: 56,
  },
  {
    id: 6,
    slug: 'understanding-mutual-funds',
    title: 'Understanding Mutual Funds',
    excerpt: 'A beginner\'s guide to mutual funds, their types, and how to select the right funds.',
    content: 'Full content here...',
    author: 'Lisa Chen',
    authorAvatar: '/images/authors/lisa-chen.jpg',
    date: '2024-01-15',
    category: 'Investing',
    tags: ['mutual funds', 'investing', 'beginners'],
    image: '/images/blog/mutual-funds.jpg',
    readTime: '6 min read',
    featured: true,
    views: 4321,
    comments: 67,
  },
  {
    id: 7,
    slug: 'emergency-fund-why-you-need-one',
    title: 'Emergency Fund: Why You Need One',
    excerpt: 'Learn why an emergency fund is crucial and how to build one that suits your needs.',
    content: 'Full content here...',
    author: 'Robert Brown',
    authorAvatar: '/images/authors/robert-brown.jpg',
    date: '2024-01-10',
    category: 'Personal Finance',
    tags: ['emergency', 'savings', 'finance'],
    image: '/images/blog/emergency-fund.jpg',
    readTime: '5 min read',
    views: 1987,
    comments: 28,
  },
  {
    id: 8,
    slug: 'capital-gains-tax-explained',
    title: 'Capital Gains Tax Explained',
    excerpt: 'Understanding capital gains tax and strategies to minimize your tax liability.',
    content: 'Full content here...',
    author: 'Emma Davis',
    authorAvatar: '/images/authors/emma-davis.jpg',
    date: '2024-01-05',
    category: 'Tax',
    tags: ['tax', 'capital gains', 'investing'],
    image: '/images/blog/capital-gains.jpg',
    readTime: '7 min read',
    views: 2765,
    comments: 43,
  },
  {
    id: 9,
    slug: 'health-insurance-what-to-look-for',
    title: 'Health Insurance: What to Look For',
    excerpt: 'Key factors to consider when choosing a health insurance policy for you and your family.',
    content: 'Full content here...',
    author: 'James Wilson',
    authorAvatar: '/images/authors/james-wilson.jpg',
    date: '2023-12-28',
    category: 'Insurance',
    tags: ['health insurance', 'medical', 'coverage'],
    image: '/images/blog/health-insurance.jpg',
    readTime: '6 min read',
    views: 3124,
    comments: 52,
  },
];

function BlogContent() {
  const searchParams = useSearchParams();
  
  const [allPosts, setAllPosts] = useState<BlogPost[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;
  const [initialLoadComplete, setInitialLoadComplete] = useState(false);
  const [searchInputValue, setSearchInputValue] = useState('');

  const [filters, setFilters] = useState({
    category: searchParams.get('category') || 'all',
    author: searchParams.get('author') || '',
    tag: searchParams.get('tag') || '',
    search: searchParams.get('search') || '',
    sortBy: searchParams.get('sortBy') || 'newest',
    featured: searchParams.get('featured') || 'false'
  });

  const categories = [
    'All',
    'Investing',
    'Tax',
    'Insurance',
    'Retirement',
    'Credit',
    'Personal Finance',
  ];

  const authors = Array.from(new Set(blogPosts.map(post => post.author)));

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'popular', label: 'Most Popular' },
    { value: 'comments', label: 'Most Comments' },
  ];

  // Load data
  useEffect(() => {
    setAllPosts(blogPosts);
    setFilteredPosts(blogPosts);
    setSearchInputValue(filters.search);
    setLoading(false);
    setInitialLoadComplete(true);
  }, []);

  // Apply filters
  useEffect(() => {
    if (initialLoadComplete) {
      applyFilters();
    }
  }, [filters, initialLoadComplete]);

  const applyFilters = () => {
    if (!allPosts.length) return;
    
    let filtered = [...allPosts];

    // Filter by search
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(post => 
        post.title.toLowerCase().includes(searchLower) ||
        post.excerpt.toLowerCase().includes(searchLower) ||
        post.author.toLowerCase().includes(searchLower) ||
        post.category.toLowerCase().includes(searchLower) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }

    // Filter by category
    if (filters.category && filters.category !== 'all') {
      filtered = filtered.filter(post => 
        post.category.toLowerCase() === filters.category.toLowerCase()
      );
    }

    // Filter by author
    if (filters.author) {
      filtered = filtered.filter(post => post.author === filters.author);
    }

    // Filter by tag
    if (filters.tag) {
      filtered = filtered.filter(post => 
        post.tags.some(tag => tag.toLowerCase().includes(filters.tag.toLowerCase()))
      );
    }

    // Filter featured only
    if (filters.featured === 'true') {
      filtered = filtered.filter(post => post.featured);
    }

    // Apply sorting
    switch (filters.sortBy) {
      case 'oldest':
        filtered.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        break;
      case 'popular':
        filtered.sort((a, b) => (b.views || 0) - (a.views || 0));
        break;
      case 'comments':
        filtered.sort((a, b) => (b.comments || 0) - (a.comments || 0));
        break;
      case 'newest':
      default:
        filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        break;
    }

    setFilteredPosts(filtered);
    setCurrentPage(1);
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const searchTerm = formData.get('search') as string;
    handleFilterChange('search', searchTerm);
    setSearchInputValue(searchTerm);
  };

  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInputValue(e.target.value);
  };

  const clearFilters = () => {
    setFilters({
      category: 'all',
      author: '',
      tag: '',
      search: '',
      sortBy: 'newest',
      featured: 'false'
    });
    setSearchInputValue('');
    setFilteredPosts(allPosts);
  };

  const hasActiveFilters = Object.entries(filters).some(([key, value]) => 
    value && value !== 'all' && value !== 'false' && key !== 'sortBy'
  );

  // Pagination
  const totalPages = Math.ceil(filteredPosts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedPosts = filteredPosts.slice(startIndex, endIndex);

  // Featured posts
  const featuredPosts = allPosts.filter(post => post.featured).slice(0, 3);

  return (
    <main className="min-h-screen bg-gray-50">
      <Hero
        title="Financial Insights & Blog"
        subtitle="Expert advice, tips, and guides to help you make smarter financial decisions."
        ctaText="Subscribe to Newsletter"
        ctaLink="/blog"
        imagePath="/images/hero/blog-bg.jpg"
        height="large"
      />

      {/* Featured Posts Section */}
      {featuredPosts.length > 0 && !hasActiveFilters && (
        <div className="container mx-auto px-4 py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Articles</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group relative bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative h-48">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Featured
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                      {post.category}
                    </span>
                    <span className="text-xs text-gray-500">{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      <span>{new Date(post.date).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar - Desktop */}
          <div className="hidden lg:block lg:w-1/4">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center">
                  <Filter className="w-5 h-5 mr-2" />
                  Filters
                </h2>
                {hasActiveFilters && (
                  <button 
                    onClick={clearFilters}
                    className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Categories */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => handleFilterChange('category', category === 'All' ? 'all' : category)}
                      className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        filters.category === (category === 'All' ? 'all' : category)
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Authors */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Authors</h3>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                  {authors.map((author) => (
                    <button
                      key={author}
                      onClick={() => handleFilterChange('author', filters.author === author ? '' : author)}
                      className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        filters.author === author
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {author}
                    </button>
                  ))}
                </div>
              </div>

              {/* Featured Only */}
              <div className="mb-6">
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={filters.featured === 'true'}
                    onChange={(e) => handleFilterChange('featured', e.target.checked ? 'true' : 'false')}
                    className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                  />
                  <span className="text-gray-700">Show featured only</span>
                </label>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="mt-6 bg-gradient-to-r from-blue-50 to-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Blog Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Articles</span>
                  <span className="font-bold text-gray-900">{filteredPosts.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Categories</span>
                  <span className="font-bold text-gray-900">{categories.length - 1}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Authors</span>
                  <span className="font-bold text-gray-900">{authors.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Views</span>
                  <span className="font-bold text-gray-900">
                    {allPosts.reduce((acc, post) => acc + (post.views || 0), 0).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Header Stats and Controls */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {filteredPosts.length} Articles Found
                  </h2>
                  <p className="text-gray-600">
                    {hasActiveFilters ? 'Based on your filters' : 'All blog posts'}
                  </p>
                </div>
                
                <div className="flex items-center space-x-4 mt-4 md:mt-0">
                  {/* Mobile Filter Button */}
                  <button
                    onClick={() => setShowMobileFilters(true)}
                    className="lg:hidden flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    <Filter className="w-5 h-5" />
                    <span>Filters</span>
                    {hasActiveFilters && (
                      <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                    )}
                  </button>

                  {/* View Toggle */}
                  <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-3 ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'}`}
                    >
                      <Grid className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-3 ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'}`}
                    >
                      <List className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Sort Dropdown */}
                  <div className="relative">
                    <select
                      value={filters.sortBy}
                      onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                      className="appearance-none border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {sortOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Active Filters */}
              {hasActiveFilters && (
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm text-gray-600">Active filters:</span>
                    {Object.entries(filters).map(([key, value]) => {
                      if (!value || value === 'all' || value === 'false' || key === 'sortBy') return null;
                      
                      let label = value;
                      if (key === 'category') label = `Category: ${value}`;
                      if (key === 'author') label = `Author: ${value}`;
                      if (key === 'tag') label = `Tag: ${value}`;
                      if (key === 'search') label = `Search: "${value}"`;
                      if (key === 'featured') label = 'Featured Only';

                      return (
                        <div
                          key={key}
                          className="flex items-center bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg text-sm"
                        >
                          <span>{label}</span>
                          <button
                            onClick={() => {
                              if (key === 'search') setSearchInputValue('');
                              handleFilterChange(key, key === 'featured' ? 'false' : '');
                            }}
                            className="ml-2 hover:text-blue-900"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      );
                    })}
                    <button
                      onClick={clearFilters}
                      className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                    >
                      Clear All
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Blog Posts Grid/List */}
            {loading ? (
              <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'} gap-6`}>
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="bg-white rounded-xl shadow-lg p-6 animate-pulse">
                    <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                    <div className="flex justify-between">
                      <div className="h-4 bg-gray-200 rounded w-20"></div>
                      <div className="h-4 bg-gray-200 rounded w-20"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredPosts.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-xl shadow-lg">
                <div className="w-24 h-24 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-6">
                  <Filter className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">No Articles Found</h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  {hasActiveFilters 
                    ? 'Try adjusting your filters to find more articles'
                    : 'Check back soon for new articles or subscribe to our newsletter'
                  }
                </p>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Clear All Filters
                  </button>
                )}
              </div>
            ) : (
              <>
                <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'} gap-6`}>
                  {paginatedPosts.map((post) => (
                    <article
                      key={post.id}
                      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
                    >
                      <Link href={`/blog/${post.slug}`}>
                        <div className="relative h-48 overflow-hidden">
                          <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          {post.featured && (
                            <div className="absolute top-4 left-4 bg-blue-600 text-white px-2 py-1 rounded text-xs font-semibold">
                              Featured
                            </div>
                          )}
                        </div>
                        <div className="p-6">
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                              {post.category}
                            </span>
                            <span className="text-xs text-gray-500">{post.readTime}</span>
                          </div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                            {post.title}
                          </h3>
                          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                            {post.excerpt}
                          </p>
                          <div className="flex items-center justify-between text-sm text-gray-500">
                            <div className="flex items-center">
                              <User className="w-4 h-4 mr-1" />
                              <span>{post.author}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="flex items-center">
                                <Eye className="w-3 h-3 mr-1" />
                                {post.views}
                              </span>
                              <span className="flex items-center">
                                <MessageCircle className="w-3 h-3 mr-1" />
                                {post.comments}
                              </span>
                            </div>
                          </div>
                          <div className="mt-3 text-xs text-gray-400">
                            {new Date(post.date).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric', 
                              year: 'numeric' 
                            })}
                          </div>
                        </div>
                      </Link>
                    </article>
                  ))}
                </div>

                {/* Pagination */}
                {filteredPosts.length > itemsPerPage && (
                  <div className="mt-12 flex flex-col items-center">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                        className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        &laquo;
                      </button>
                      
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        let pageNum;
                        if (totalPages <= 5) {
                          pageNum = i + 1;
                        } else if (currentPage <= 3) {
                          pageNum = i + 1;
                        } else if (currentPage >= totalPages - 2) {
                          pageNum = totalPages - 4 + i;
                        } else {
                          pageNum = currentPage - 2 + i;
                        }

                        return (
                          <button
                            key={pageNum}
                            onClick={() => setCurrentPage(pageNum)}
                            className={`w-10 h-10 flex items-center justify-center rounded-lg font-medium ${
                              currentPage === pageNum
                                ? 'bg-blue-600 text-white'
                                : 'border border-gray-300 hover:bg-gray-50'
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}

                      <button
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                        className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        &raquo;
                      </button>
                    </div>
                    
                    <p className="text-gray-600 mt-4 text-sm">
                      Showing {startIndex + 1} - {Math.min(endIndex, filteredPosts.length)} of {filteredPosts.length} articles
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {showMobileFilters && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 lg:hidden">
          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-xl overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Filters</h2>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Mobile Filter Content */}
              <div className="space-y-6">
                {/* Categories */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Categories</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => handleFilterChange('category', category === 'All' ? 'all' : category)}
                        className={`px-3 py-2 rounded-lg text-center ${
                          filters.category === (category === 'All' ? 'all' : category)
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Authors */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Authors</h3>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {authors.map((author) => (
                      <button
                        key={author}
                        onClick={() => handleFilterChange('author', filters.author === author ? '' : author)}
                        className={`block w-full text-left px-3 py-2 rounded-lg ${
                          filters.author === author
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {author}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Featured Only */}
                <div>
                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={filters.featured === 'true'}
                      onChange={(e) => handleFilterChange('featured', e.target.checked ? 'true' : 'false')}
                      className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                    />
                    <span className="text-gray-700">Show featured only</span>
                  </label>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex space-x-4">
                  <button
                    onClick={clearFilters}
                    className="flex-1 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50"
                  >
                    Clear All
                  </button>
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
                  >
                    Show Results
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Newsletter CTA */}
      <div className="bg-gradient-to-r from-blue-50 to-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Never Miss an Update</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and get the latest financial insights delivered to your inbox
          </p>
          <form className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

export default function BlogPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading articles...</p>
        </div>
      </div>
    }>
      <BlogContent />
    </Suspense>
  );
}