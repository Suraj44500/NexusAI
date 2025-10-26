import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  Brain,
  Sparkles,
  BarChart3,
  Cpu,
  Cloud,
  Code,
  Database,
  Globe,
} from 'lucide-react';

const tabs = [
  {
    id: 'automation',
    label: 'Automation',
    icon: Brain,
    title: 'Intelligent Automation',
    description:
      'Deploy AI agents that handle repetitive tasks, learn from patterns, and optimize workflows automatically.',
    features: [
      'Natural language task creation',
      'Self-learning algorithms',
      'Cross-platform integration',
      'Real-time adaptation',
    ],
    color: '#00CFFF',
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: BarChart3,
    title: 'Advanced Analytics',
    description:
      'Visualize complex data patterns with AI-powered insights that reveal hidden opportunities.',
    features: [
      'Predictive forecasting',
      'Custom dashboards',
      'Anomaly detection',
      'Trend analysis',
    ],
    color: '#9B5DE5',
  },
  {
    id: 'integration',
    label: 'Integration',
    icon: Globe,
    title: 'Seamless Integration',
    description:
      'Connect with over 1000+ tools and services through our universal API platform.',
    features: [
      '1000+ pre-built connectors',
      'Custom API endpoints',
      'Real-time data sync',
      'Zero-downtime migration',
    ],
    color: '#00CFFF',
  },
  {
    id: 'infrastructure',
    label: 'Infrastructure',
    icon: Cloud,
    title: 'Cloud Infrastructure',
    description:
      'Enterprise-grade infrastructure that scales automatically based on your needs.',
    features: [
      'Auto-scaling compute',
      'Global CDN network',
      'Multi-region redundancy',
      '99.99% uptime SLA',
    ],
    color: '#9B5DE5',
  },
];

export default function FeaturesPage() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const currentTab = tabs.find((tab) => tab.id === activeTab) || tabs[0];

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
              Features That Scale
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Built for enterprises, designed for innovation. Discover the tools that power the future.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] text-white shadow-[0_0_20px_rgba(0,207,255,0.5)]'
                  : 'bg-[#1F1F1F] text-gray-400 hover:text-white border border-[#00CFFF]/20'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-[#1F1F1F] rounded-3xl border border-[#00CFFF]/20 overflow-hidden"
        >
          <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
            <div>
              <div className="inline-flex p-4 bg-[#121212] rounded-2xl border border-[#00CFFF]/20 mb-6">
                <currentTab.icon
                  className="w-12 h-12"
                  style={{ color: currentTab.color }}
                />
              </div>

              <h2 className="text-4xl font-bold text-white mb-4">
                {currentTab.title}
              </h2>

              <p className="text-xl text-gray-400 mb-8">
                {currentTab.description}
              </p>

              <ul className="space-y-4">
                {currentTab.features.map((feature, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <Sparkles className="w-5 h-5 text-[#00CFFF]" />
                    <span className="text-gray-300">{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00CFFF]/20 to-[#9B5DE5]/20 rounded-2xl blur-3xl" />
              <div className="relative bg-[#121212] rounded-2xl p-8 border border-[#00CFFF]/30">
                <div className="space-y-4">
                  {[Cpu, Database, Code, Globe].map((Icon, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + idx * 0.1 }}
                      className="flex items-center space-x-4 p-4 bg-[#1F1F1F] rounded-xl border border-[#00CFFF]/10"
                    >
                      <Icon className="w-8 h-8 text-[#00CFFF]" />
                      <div className="flex-1 h-2 bg-[#00CFFF]/20 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.random() * 40 + 60}%` }}
                          transition={{ delay: 1 + idx * 0.1, duration: 1 }}
                          className="h-full bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5]"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] rounded-full text-white font-semibold hover:shadow-[0_0_30px_rgba(0,207,255,0.6)] transition-all duration-300"
          >
            Start Building Today
          </a>
        </motion.div>
      </div>
    </div>
  );
}
