import { motion } from 'framer-motion';
import { Building2, ShoppingCart, HeartPulse, GraduationCap, Factory, Briefcase } from 'lucide-react';

const useCases = [
  {
    icon: Building2,
    title: 'Enterprise Automation',
    description: 'Transform enterprise operations with intelligent workflow automation.',
    features: [
      'Automate complex business processes',
      'Integrate with existing ERP systems',
      'Real-time performance analytics',
      'Compliance and audit trails',
    ],
    stats: { metric: '67%', label: 'Efficiency Gain' },
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: '#00CFFF',
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce Optimization',
    description: 'Maximize sales with AI-powered recommendations and inventory management.',
    features: [
      'Smart product recommendations',
      'Dynamic pricing optimization',
      'Inventory forecasting',
      'Customer behavior analytics',
    ],
    stats: { metric: '3.2x', label: 'Revenue Growth' },
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: '#9B5DE5',
  },
  {
    icon: HeartPulse,
    title: 'Healthcare Intelligence',
    description: 'Improve patient outcomes with predictive healthcare analytics.',
    features: [
      'Patient risk assessment',
      'Treatment optimization',
      'Medical records analysis',
      'Resource allocation',
    ],
    stats: { metric: '42%', label: 'Better Outcomes' },
    image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: '#00CFFF',
  },
  {
    icon: GraduationCap,
    title: 'Education Technology',
    description: 'Personalize learning experiences with adaptive AI tutoring.',
    features: [
      'Personalized learning paths',
      'Performance tracking',
      'Automated grading',
      'Content recommendations',
    ],
    stats: { metric: '89%', label: 'Student Engagement' },
    image: 'https://images.pexels.com/photos/5905857/pexels-photo-5905857.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: '#9B5DE5',
  },
  {
    icon: Factory,
    title: 'Manufacturing Excellence',
    description: 'Optimize production with predictive maintenance and quality control.',
    features: [
      'Predictive maintenance',
      'Quality assurance automation',
      'Supply chain optimization',
      'Production forecasting',
    ],
    stats: { metric: '54%', label: 'Cost Reduction' },
    image: 'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: '#00CFFF',
  },
  {
    icon: Briefcase,
    title: 'Financial Services',
    description: 'Enhance risk management and fraud detection with AI analytics.',
    features: [
      'Fraud detection',
      'Risk assessment',
      'Algorithmic trading',
      'Compliance monitoring',
    ],
    stats: { metric: '99.8%', label: 'Fraud Prevention' },
    image: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800',
    color: '#9B5DE5',
  },
];

export default function UseCases() {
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
              AI Solutions for Every Industry
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Discover how NexusAI transforms businesses across industries with intelligent automation
          </p>
        </motion.div>

        <div className="space-y-24">
          {useCases.map((useCase, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                idx % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className={idx % 2 === 1 ? 'md:order-2' : ''}>
                <div className="inline-flex p-4 bg-[#1F1F1F] rounded-2xl border border-[#00CFFF]/20 mb-6">
                  <useCase.icon className="w-10 h-10" style={{ color: useCase.color }} />
                </div>

                <h2 className="text-4xl font-bold text-white mb-4">{useCase.title}</h2>
                <p className="text-xl text-gray-400 mb-8">{useCase.description}</p>

                <div className="bg-[#1F1F1F] rounded-2xl border border-[#00CFFF]/20 p-6 mb-8">
                  <div className="text-center mb-4">
                    <div
                      className="text-5xl font-bold mb-2"
                      style={{
                        background: `linear-gradient(135deg, ${useCase.color}, #9B5DE5)`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }}
                    >
                      {useCase.stats.metric}
                    </div>
                    <div className="text-gray-400">{useCase.stats.label}</div>
                  </div>
                </div>

                <ul className="space-y-3">
                  {useCase.features.map((feature, featureIdx) => (
                    <motion.li
                      key={featureIdx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: featureIdx * 0.1 }}
                      className="flex items-center space-x-3"
                    >
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: useCase.color }}
                      />
                      <span className="text-gray-300">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className={idx % 2 === 1 ? 'md:order-1' : ''}>
                <div className="relative group">
                  <div
                    className="absolute inset-0 rounded-3xl blur-3xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"
                    style={{ backgroundColor: useCase.color }}
                  />
                  <img
                    src={useCase.image}
                    alt={useCase.title}
                    className="relative rounded-3xl border border-[#00CFFF]/30 shadow-2xl"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 text-center bg-gradient-to-r from-[#00CFFF]/10 to-[#9B5DE5]/10 rounded-3xl border border-[#00CFFF]/20 p-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            Don't See Your Industry?
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            We create custom AI solutions tailored to your specific needs. Let's discuss how we can help.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] rounded-full text-white font-semibold hover:shadow-[0_0_30px_rgba(0,207,255,0.6)] transition-all duration-300"
          >
            Contact Our Team
          </a>
        </motion.div>
      </div>
    </div>
  );
}
