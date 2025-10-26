import { motion } from 'framer-motion';
import { Book, FileText, Video, Code, Download, ExternalLink } from 'lucide-react';

const resourceCategories = [
  {
    icon: Book,
    title: 'Documentation',
    description: 'Comprehensive guides and API references',
    color: '#00CFFF',
    resources: [
      { name: 'Getting Started Guide', type: 'PDF', size: '2.4 MB' },
      { name: 'API Reference', type: 'Web', size: 'Online' },
      { name: 'Integration Guide', type: 'PDF', size: '1.8 MB' },
      { name: 'Best Practices', type: 'PDF', size: '3.2 MB' },
    ],
  },
  {
    icon: Video,
    title: 'Video Tutorials',
    description: 'Step-by-step video guides and webinars',
    color: '#9B5DE5',
    resources: [
      { name: 'Platform Overview', type: 'Video', size: '15 min' },
      { name: 'Advanced Features', type: 'Video', size: '28 min' },
      { name: 'Integration Workshop', type: 'Video', size: '45 min' },
      { name: 'Monthly Webinar Series', type: 'Live', size: 'Recurring' },
    ],
  },
  {
    icon: Code,
    title: 'Code Examples',
    description: 'Sample implementations and use cases',
    color: '#00CFFF',
    resources: [
      { name: 'JavaScript SDK', type: 'GitHub', size: 'Open Source' },
      { name: 'Python Examples', type: 'GitHub', size: 'Open Source' },
      { name: 'React Components', type: 'GitHub', size: 'Open Source' },
      { name: 'Node.js Boilerplate', type: 'GitHub', size: 'Open Source' },
    ],
  },
  {
    icon: FileText,
    title: 'Whitepapers',
    description: 'In-depth research and industry insights',
    color: '#9B5DE5',
    resources: [
      { name: 'AI in Enterprise 2025', type: 'PDF', size: '4.6 MB' },
      { name: 'Security & Compliance', type: 'PDF', size: '2.1 MB' },
      { name: 'ROI Case Studies', type: 'PDF', size: '3.8 MB' },
      { name: 'Future of Automation', type: 'PDF', size: '5.2 MB' },
    ],
  },
];

const blogPosts = [
  {
    title: 'The Future of AI-Powered Automation',
    excerpt: 'Exploring how AI is transforming business operations and what to expect in the next decade.',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2025-10-20',
    readTime: '8 min',
    category: 'Industry Insights',
  },
  {
    title: 'Building Scalable AI Workflows',
    excerpt: 'Best practices for implementing AI workflows that grow with your business.',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2025-10-18',
    readTime: '6 min',
    category: 'Technical',
  },
  {
    title: 'Security First: AI in Regulated Industries',
    excerpt: 'How to implement AI solutions while maintaining compliance and security standards.',
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2025-10-15',
    readTime: '10 min',
    category: 'Security',
  },
];

export default function Resources() {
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
              Resources & Learning
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Everything you need to master NexusAI and stay ahead of the curve
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-24">
          {resourceCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-[#1F1F1F] rounded-3xl border border-[#00CFFF]/20 p-8 hover:border-[#00CFFF]/40 transition-all duration-300"
            >
              <div className="flex items-start space-x-4 mb-6">
                <div className="p-3 bg-[#121212] rounded-xl border border-[#00CFFF]/20">
                  <category.icon className="w-8 h-8" style={{ color: category.color }} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{category.title}</h3>
                  <p className="text-gray-400">{category.description}</p>
                </div>
              </div>

              <ul className="space-y-3">
                {category.resources.map((resource, resourceIdx) => (
                  <li
                    key={resourceIdx}
                    className="flex items-center justify-between p-4 bg-[#121212] rounded-xl border border-[#00CFFF]/10 hover:border-[#00CFFF]/30 transition-colors group cursor-pointer"
                  >
                    <div className="flex items-center space-x-3">
                      <Download className="w-4 h-4 text-[#00CFFF] opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div>
                        <div className="text-white font-medium">{resource.name}</div>
                        <div className="text-sm text-gray-400">
                          {resource.type} • {resource.size}
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-[#00CFFF] transition-colors" />
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] bg-clip-text text-transparent">
              Latest from Our Blog
            </span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts.map((post, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl mb-4">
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

                <div className="flex items-center space-x-4 text-sm text-gray-400 mb-3">
                  <span>{new Date(post.date).toLocaleDateString()}</span>
                  <span>•</span>
                  <span>{post.readTime} read</span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#00CFFF] transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-400">{post.excerpt}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="/blog"
              className="inline-flex items-center px-8 py-4 border-2 border-[#00CFFF] rounded-full text-[#00CFFF] font-semibold hover:bg-[#00CFFF]/10 transition-all duration-300"
            >
              View All Posts
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 bg-gradient-to-r from-[#00CFFF]/10 to-[#9B5DE5]/10 rounded-3xl border border-[#00CFFF]/20 p-12 text-center"
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            Need More Help?
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Our support team is available 24/7 to answer your questions and help you succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-4 bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] rounded-full text-white font-semibold hover:shadow-[0_0_30px_rgba(0,207,255,0.6)] transition-all duration-300"
            >
              Contact Support
            </a>
            <a
              href="#"
              className="px-8 py-4 border-2 border-[#00CFFF] rounded-full text-[#00CFFF] font-semibold hover:bg-[#00CFFF]/10 transition-all duration-300"
            >
              Join Community
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
