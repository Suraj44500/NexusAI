import { motion } from 'framer-motion';
import { Brain, Zap, Shield, TrendingUp, Workflow, Lock } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'Smart Automation',
    description: 'AI-powered workflows that learn and adapt to your business needs in real-time.',
    color: '#00CFFF',
  },
  {
    icon: TrendingUp,
    title: 'Predictive Insights',
    description: 'Stay ahead with data-driven forecasts and actionable intelligence.',
    color: '#9B5DE5',
  },
  {
    icon: Workflow,
    title: 'Workflow Optimizer',
    description: 'Streamline operations with intelligent process automation and optimization.',
    color: '#00CFFF',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Process millions of operations per second with zero latency.',
    color: '#9B5DE5',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Military-grade encryption and compliance with global security standards.',
    color: '#00CFFF',
  },
  {
    icon: Lock,
    title: 'Privacy First',
    description: 'Your data stays yours. Complete control with end-to-end encryption.',
    color: '#9B5DE5',
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-[#1F1F1F] relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00CFFF10_1px,transparent_1px),linear-gradient(to_bottom,#00CFFF10_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] bg-clip-text text-transparent">
              Powerful Features
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to supercharge your productivity and scale your operations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative p-8 bg-[#121212] rounded-2xl border border-[#00CFFF]/10 hover:border-[#00CFFF]/30 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#00CFFF]/5 to-[#9B5DE5]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative">
                <div className="mb-6 inline-flex p-3 bg-[#1F1F1F] rounded-xl border border-[#00CFFF]/20 group-hover:border-[#00CFFF]/50 transition-colors">
                  <feature.icon
                    className="w-8 h-8 transition-transform group-hover:scale-110"
                    style={{ color: feature.color }}
                  />
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#00CFFF] transition-colors">
                  {feature.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div
                className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm -z-10"
                style={{
                  background: `linear-gradient(135deg, ${feature.color}20, transparent)`,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
