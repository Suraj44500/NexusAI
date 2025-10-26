import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Jennifer Martinez',
    role: 'CTO',
    company: 'TechCorp Global',
    image: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=400',
    content: 'NexusAI transformed our operations completely. We reduced processing time by 67% and saved millions in operational costs. The ROI was evident within the first quarter.',
    rating: 5,
    stats: { metric: '67%', label: 'Faster Processing' },
  },
  {
    name: 'Robert Chen',
    role: 'VP of Operations',
    company: 'Manufacturing Solutions Inc',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
    content: 'The predictive maintenance capabilities are game-changing. We\'ve eliminated unexpected downtime and our production efficiency has never been higher.',
    rating: 5,
    stats: { metric: '54%', label: 'Cost Reduction' },
  },
  {
    name: 'Amanda Foster',
    role: 'Head of Digital',
    company: 'RetailMax',
    image: 'https://images.pexels.com/photos/3831645/pexels-photo-3831645.jpeg?auto=compress&cs=tinysrgb&w=400',
    content: 'The AI-powered recommendations increased our revenue by 3.2x. Customer satisfaction scores are at an all-time high. This platform is incredible.',
    rating: 5,
    stats: { metric: '3.2x', label: 'Revenue Growth' },
  },
  {
    name: 'Michael Thompson',
    role: 'CFO',
    company: 'FinTech Innovations',
    image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
    content: 'NexusAI\'s fraud detection system caught anomalies our previous system missed. We\'ve prevented millions in potential losses.',
    rating: 5,
    stats: { metric: '99.8%', label: 'Fraud Prevention' },
  },
  {
    name: 'Sarah Williams',
    role: 'Director of IT',
    company: 'Healthcare Plus',
    image: 'https://images.pexels.com/photos/3783725/pexels-photo-3783725.jpeg?auto=compress&cs=tinysrgb&w=400',
    content: 'Patient outcomes improved by 42% after implementing NexusAI. The predictive analytics help us provide better, more personalized care.',
    rating: 5,
    stats: { metric: '42%', label: 'Better Outcomes' },
  },
  {
    name: 'David Kim',
    role: 'CEO',
    company: 'EduTech Solutions',
    image: 'https://images.pexels.com/photos/2182972/pexels-photo-2182972.jpeg?auto=compress&cs=tinysrgb&w=400',
    content: 'Student engagement increased by 89% with personalized learning paths. The platform is intuitive and the support team is outstanding.',
    rating: 5,
    stats: { metric: '89%', label: 'Engagement Boost' },
  },
];

const companies = [
  'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=400',
  'https://images.pexels.com/photos/3153207/pexels-photo-3153207.jpeg?auto=compress&cs=tinysrgb&w=400',
  'https://images.pexels.com/photos/159888/pexels-photo-159888.jpeg?auto=compress&cs=tinysrgb&w=400',
  'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400',
  'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=400',
  'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400',
];

export default function Testimonials() {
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
              Trusted by Industry Leaders
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Join thousands of companies that have transformed their operations with NexusAI
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-20"
        >
          <p className="text-center text-gray-400 mb-8 uppercase tracking-wider text-sm">
            Powering innovation at
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center opacity-50 hover:opacity-100 transition-opacity">
            {companies.map((company, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center grayscale hover:grayscale-0 transition-all"
              >
                <img
                  src={company}
                  alt={`Company ${idx + 1}`}
                  className="h-12 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-[#1F1F1F] rounded-3xl border border-[#00CFFF]/20 p-8 hover:border-[#00CFFF]/40 transition-all duration-300 relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-[#00CFFF]/10" />

              <div className="flex items-center space-x-4 mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#00CFFF]/30"
                />
                <div>
                  <h3 className="text-white font-bold text-lg">{testimonial.name}</h3>
                  <p className="text-gray-400 text-sm">{testimonial.role}</p>
                  <p className="text-[#00CFFF] text-sm">{testimonial.company}</p>
                </div>
              </div>

              <div className="flex space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-[#00CFFF] text-[#00CFFF]"
                  />
                ))}
              </div>

              <p className="text-gray-300 leading-relaxed mb-6">
                "{testimonial.content}"
              </p>

              <div className="bg-[#121212] rounded-xl border border-[#00CFFF]/20 p-4 text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] bg-clip-text text-transparent">
                  {testimonial.stats.metric}
                </div>
                <div className="text-gray-400 text-sm mt-1">
                  {testimonial.stats.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-[#00CFFF]/10 to-[#9B5DE5]/10 rounded-3xl border border-[#00CFFF]/20 p-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Join 50,000+ Satisfied Customers
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto text-lg">
            Start your free trial today and see why industry leaders trust NexusAI
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-4 bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] rounded-full text-white font-semibold hover:shadow-[0_0_30px_rgba(0,207,255,0.6)] transition-all duration-300"
            >
              Start Free Trial
            </a>
            <a
              href="/pricing"
              className="px-8 py-4 border-2 border-[#00CFFF] rounded-full text-[#00CFFF] font-semibold hover:bg-[#00CFFF]/10 transition-all duration-300"
            >
              View Pricing
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          {[
            { number: '50K+', label: 'Active Users' },
            { number: '99.9%', label: 'Uptime SLA' },
            { number: '4.9/5', label: 'Customer Rating' },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-[#1F1F1F] rounded-2xl border border-[#00CFFF]/20 p-8 text-center"
            >
              <div className="text-4xl font-bold bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
