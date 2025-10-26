import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CTASectionProps {
  title?: string;
  description?: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
}

export default function CTASection({
  title = 'Ready to Transform Your Business?',
  description = 'Join thousands of companies that have already revolutionized their operations with NexusAI',
  primaryButtonText = 'Start Free Trial',
  primaryButtonLink = '/contact',
  secondaryButtonText = 'Schedule Demo',
  secondaryButtonLink = '/contact',
}: CTASectionProps) {
  return (
    <section className="py-24 bg-[#121212] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]">
          <div className="absolute inset-0 bg-gradient-to-r from-[#00CFFF]/20 to-[#9B5DE5]/20 rounded-full blur-3xl animate-pulse" />
        </div>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6 inline-flex items-center px-4 py-2 bg-[#1F1F1F] border border-[#00CFFF]/30 rounded-full"
        >
          <Sparkles className="w-4 h-4 text-[#00CFFF] mr-2" />
          <span className="text-sm text-gray-300">Get Started Today</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
        >
          <span className="bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] bg-clip-text text-transparent">
            {title}
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto"
        >
          {description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            to={primaryButtonLink}
            className="group px-8 py-4 bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] rounded-full text-white font-semibold text-lg flex items-center hover:shadow-[0_0_30px_rgba(0,207,255,0.6)] transition-all duration-300"
          >
            {primaryButtonText}
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to={secondaryButtonLink}
            className="px-8 py-4 border-2 border-[#00CFFF] rounded-full text-[#00CFFF] font-semibold text-lg hover:bg-[#00CFFF]/10 transition-all duration-300"
          >
            {secondaryButtonText}
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-gray-400"
        >
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-[#00CFFF] rounded-full" />
            <span>Free 14-day trial</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-[#9B5DE5] rounded-full" />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-[#00CFFF] rounded-full" />
            <span>Cancel anytime</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
