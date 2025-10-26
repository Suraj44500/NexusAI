import { motion } from 'framer-motion';
import { useState } from 'react';
import { Check, Zap, Sparkles, Crown } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    icon: Sparkles,
    price: { monthly: 29, yearly: 290 },
    description: 'Perfect for individuals and small teams',
    features: [
      '1,000 AI operations/month',
      '5 team members',
      'Basic analytics',
      'Email support',
      '99.5% uptime SLA',
      'API access',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Professional',
    icon: Zap,
    price: { monthly: 99, yearly: 990 },
    description: 'For growing teams and businesses',
    features: [
      '10,000 AI operations/month',
      'Unlimited team members',
      'Advanced analytics',
      'Priority support',
      '99.9% uptime SLA',
      'API access',
      'Custom integrations',
      'Dedicated account manager',
    ],
    cta: 'Get Started',
    popular: true,
  },
  {
    name: 'Enterprise',
    icon: Crown,
    price: { monthly: 299, yearly: 2990 },
    description: 'For large organizations with complex needs',
    features: [
      'Unlimited AI operations',
      'Unlimited team members',
      'Enterprise analytics',
      '24/7 premium support',
      '99.99% uptime SLA',
      'API access',
      'Custom integrations',
      'Dedicated account manager',
      'Custom training',
      'On-premise deployment',
      'Advanced security features',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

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
              Simple, Transparent Pricing
            </span>
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-3xl mx-auto">
            Choose the perfect plan for your needs. All plans include a 14-day free trial.
          </p>

          <div className="inline-flex items-center bg-[#1F1F1F] rounded-full p-1 border border-[#00CFFF]/20">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                !isYearly
                  ? 'bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] text-white'
                  : 'text-gray-400'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                isYearly
                  ? 'bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] text-white'
                  : 'text-gray-400'
              }`}
            >
              Yearly
              <span className="ml-2 text-xs bg-[#00CFFF]/20 px-2 py-1 rounded-full">
                Save 20%
              </span>
            </button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`relative bg-[#1F1F1F] rounded-3xl border p-8 transition-all duration-300 ${
                plan.popular
                  ? 'border-[#00CFFF] shadow-[0_0_40px_rgba(0,207,255,0.3)] scale-105'
                  : 'border-[#00CFFF]/20 hover:border-[#00CFFF]/40'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <div className="inline-flex p-3 bg-[#121212] rounded-xl border border-[#00CFFF]/20 mb-4">
                  <plan.icon className="w-8 h-8 text-[#00CFFF]" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-400 text-sm">{plan.description}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline">
                  <span className="text-5xl font-bold text-white">
                    ${isYearly ? plan.price.yearly : plan.price.monthly}
                  </span>
                  <span className="text-gray-400 ml-2">
                    /{isYearly ? 'year' : 'month'}
                  </span>
                </div>
              </div>

              <button
                className={`w-full py-3 rounded-full font-semibold mb-8 transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] text-white hover:shadow-[0_0_20px_rgba(0,207,255,0.5)]'
                    : 'bg-[#121212] text-[#00CFFF] border border-[#00CFFF]/30 hover:bg-[#00CFFF]/10'
                }`}
              >
                {plan.cta}
              </button>

              <ul className="space-y-4">
                {plan.features.map((feature, featureIdx) => (
                  <li key={featureIdx} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-[#00CFFF] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-4">
            All plans include 14-day free trial. No credit card required.
          </p>
          <a
            href="#"
            className="text-[#00CFFF] hover:text-[#9B5DE5] transition-colors font-semibold"
          >
            Compare all features →
          </a>
        </motion.div>
      </div>
    </div>
  );
}
