import { motion } from 'framer-motion';
import { Search, Calendar, Clock, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const blogPosts = [
  {
    title: 'The Future of AI-Powered Automation',
    excerpt: 'Exploring how AI is transforming business operations and what to expect in the next decade. From predictive analytics to autonomous decision-making.',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2025-10-20',
    readTime: '8 min',
    category: 'Industry Insights',
    author: 'Sarah Chen',
    featured: true,
  },
  {
    title: 'Building Scalable AI Workflows',
    excerpt: 'Best practices for implementing AI workflows that grow with your business. Learn how to architect systems for scale.',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2025-10-18',
    readTime: '6 min',
    category: 'Technical',
    author: 'Marcus Johnson',
    featured: false,
  },
  {
    title: 'Security First: AI in Regulated Industries',
    excerpt: 'How to implement AI solutions while maintaining compliance and security standards in healthcare and finance.',
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2025-10-15',
    readTime: '10 min',
    category: 'Security',
    author: 'Elena Rodriguez',
    featured: false,
  },
  {
    title: 'Machine Learning Model Optimization',
    excerpt: 'Techniques to improve your ML model performance and reduce inference time by up to 10x.',
    image: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2025-10-12',
    readTime: '12 min',
    category: 'Technical',
    author: 'David Park',
    featured: false,
  },
  {
    title: 'AI Ethics and Responsible Development',
    excerpt: 'Building AI systems that are fair, transparent, and accountable to all stakeholders.',
    image: 'https://images.pexels.com/photos/8438918/pexels-photo-8438918.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2025-10-10',
    readTime: '7 min',
    category: 'Industry Insights',
    author: 'Sarah Chen',
    featured: false,
  },
  {
    title: 'Real-Time Data Processing at Scale',
    excerpt: 'How we process billions of events per day with sub-millisecond latency using streaming architecture.',
    image: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2025-10-08',
    readTime: '9 min',
    category: 'Technical',
    author: 'Marcus Johnson',
    featured: false,
  },
  {
    title: 'Customer Success Stories: Manufacturing',
    excerpt: 'How a leading manufacturer reduced downtime by 54% using predictive maintenance AI.',
    image: 'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2025-10-05',
    readTime: '5 min',
    category: 'Case Studies',
    author: 'Elena Rodriguez',
    featured: false,
  },
  {
    title: 'Natural Language Processing Breakthroughs',
    excerpt: 'Latest advancements in NLP and how they unlock new possibilities for business automation.',
    image: 'https://images.pexels.com/photos/8439093/pexels-photo-8439093.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2025-10-03',
    readTime: '11 min',
    category: 'Technical',
    author: 'David Park',
    featured: false,
  },
  {
    title: 'The ROI of AI Implementation',
    excerpt: 'Measuring the true business impact of AI investments with concrete metrics and benchmarks.',
    image: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2025-10-01',
    readTime: '6 min',
    category: 'Business',
    author: 'Sarah Chen',
    featured: false,
  },
];

const categories = ['All', 'Technical', 'Industry Insights', 'Security', 'Case Studies', 'Business'];

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPost = blogPosts.find((post) => post.featured);
  const regularPosts = filteredPosts.filter((post) => !post.featured);

  return (
    <div className="min-h-screen bg-[#121212] pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] bg-clip-text text-transparent">
              Insights & Innovation
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            Explore the latest trends, tutorials, and thought leadership in AI and automation
          </p>

          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-[#1F1F1F] border border-[#00CFFF]/20 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-[#00CFFF] transition-colors"
            />
          </div>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] text-white'
                  : 'bg-[#1F1F1F] text-gray-400 hover:text-white border border-[#00CFFF]/20'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {featuredPost && selectedCategory === 'All' && !searchTerm && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16"
          >
            <div className="bg-[#1F1F1F] rounded-3xl border border-[#00CFFF]/30 overflow-hidden group cursor-pointer">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="relative overflow-hidden">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-6 left-6">
                    <span className="px-4 py-2 bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] text-white text-sm font-semibold rounded-full">
                      Featured
                    </span>
                  </div>
                </div>

                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <span className="text-[#00CFFF] font-semibold mb-3">
                    {featuredPost.category}
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 group-hover:text-[#00CFFF] transition-colors">
                    {featuredPost.title}
                  </h2>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex items-center space-x-6 text-sm text-gray-400 mb-6">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(featuredPost.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">By {featuredPost.author}</span>
                    <button className="flex items-center space-x-2 text-[#00CFFF] font-semibold group-hover:space-x-3 transition-all">
                      <span>Read More</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularPosts.map((post, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-[#1F1F1F] rounded-2xl border border-[#00CFFF]/20 overflow-hidden hover:border-[#00CFFF]/40 transition-all duration-300 group cursor-pointer"
            >
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full aspect-video object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[#00CFFF] text-white text-sm font-semibold rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center space-x-4 text-sm text-gray-400 mb-3">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#00CFFF] transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-400 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">By {post.author}</span>
                  <ArrowRight className="w-5 h-5 text-[#00CFFF] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-xl text-gray-400">
              No articles found matching your criteria.
            </p>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <button className="px-8 py-4 border-2 border-[#00CFFF] rounded-full text-[#00CFFF] font-semibold hover:bg-[#00CFFF]/10 transition-all duration-300">
            Load More Articles
          </button>
        </motion.div>
      </div>
    </div>
  );
}
