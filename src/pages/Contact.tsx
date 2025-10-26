import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Mail, MessageSquare, Send } from 'lucide-react';
import { useState } from 'react';

type FormData = {
  name: string;
  email: string;
  company: string;
  message: string;
};

export default function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const onSubmit = (data: FormData) => {
    console.log(data);
    setIsSubmitted(true);
    reset();
    setTimeout(() => setIsSubmitted(false), 3000);
  };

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
              Let's Talk
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-[#1F1F1F] rounded-3xl border border-[#00CFFF]/20 p-8 md:p-12">
              <h2 className="text-3xl font-bold text-white mb-6">Get in Touch</h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-300 mb-2">
                    Name *
                  </label>
                  <input
                    {...register('name', { required: 'Name is required' })}
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 bg-[#121212] border border-[#00CFFF]/20 rounded-xl text-white focus:outline-none focus:border-[#00CFFF] transition-colors"
                    placeholder="John Doe"
                  />
                  {errors.name && (
                    <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">
                    Email *
                  </label>
                  <input
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address',
                      },
                    })}
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-[#121212] border border-[#00CFFF]/20 rounded-xl text-white focus:outline-none focus:border-[#00CFFF] transition-colors"
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-semibold text-gray-300 mb-2">
                    Company
                  </label>
                  <input
                    {...register('company')}
                    type="text"
                    id="company"
                    className="w-full px-4 py-3 bg-[#121212] border border-[#00CFFF]/20 rounded-xl text-white focus:outline-none focus:border-[#00CFFF] transition-colors"
                    placeholder="Acme Inc."
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    {...register('message', { required: 'Message is required' })}
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 bg-[#121212] border border-[#00CFFF]/20 rounded-xl text-white focus:outline-none focus:border-[#00CFFF] transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                  {errors.message && (
                    <p className="text-red-400 text-sm mt-1">{errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] rounded-full text-white font-semibold hover:shadow-[0_0_30px_rgba(0,207,255,0.6)] transition-all duration-300"
                >
                  <Send className="w-5 h-5" />
                  <span>Send Message</span>
                </button>

                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-[#00CFFF] font-semibold"
                  >
                    Message sent successfully!
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-[#1F1F1F] rounded-3xl border border-[#00CFFF]/20 p-8">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-[#121212] rounded-xl border border-[#00CFFF]/20">
                  <Mail className="w-6 h-6 text-[#00CFFF]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Email Us</h3>
                  <p className="text-gray-400 mb-2">
                    Our team is here to help
                  </p>
                  <a
                    href="mailto:hello@bolt.ai"
                    className="text-[#00CFFF] hover:text-[#9B5DE5] transition-colors"
                  >
                    hello@bolt.ai
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-[#1F1F1F] rounded-3xl border border-[#00CFFF]/20 p-8">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-[#121212] rounded-xl border border-[#00CFFF]/20">
                  <MessageSquare className="w-6 h-6 text-[#00CFFF]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Live Chat</h3>
                  <p className="text-gray-400 mb-2">
                    Chat with our support team
                  </p>
                  <button className="text-[#00CFFF] hover:text-[#9B5DE5] transition-colors">
                    Start a conversation →
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#00CFFF]/10 to-[#9B5DE5]/10 rounded-3xl border border-[#00CFFF]/20 p-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                Frequently Asked Questions
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-white font-semibold mb-1">
                    How quickly will I get a response?
                  </h4>
                  <p className="text-gray-400 text-sm">
                    We typically respond within 24 hours during business days.
                  </p>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">
                    Do you offer custom solutions?
                  </h4>
                  <p className="text-gray-400 text-sm">
                    Yes! We work with enterprises to build custom AI solutions.
                  </p>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">
                    Is there a free trial available?
                  </h4>
                  <p className="text-gray-400 text-sm">
                    All plans include a 14-day free trial with no credit card required.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
