import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Mail, ArrowRight } from 'lucide-react';
import { useState } from 'react';

type FormData = {
  email: string;
};

export default function Newsletter() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const onSubmit = (data: FormData) => {
    console.log(data);
    setIsSubmitted(true);
    reset();
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section className="py-20 bg-[#121212] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#00CFFF]/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-[#9B5DE5]/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-[#1F1F1F] to-[#121212] rounded-3xl border border-[#00CFFF]/30 p-8 md:p-12 text-center"
        >
          <div className="inline-flex p-4 bg-[#121212] rounded-2xl border border-[#00CFFF]/20 mb-6">
            <Mail className="w-8 h-8 text-[#00CFFF]" />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Stay Ahead of the Curve
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Get the latest AI insights, product updates, and exclusive content delivered to your inbox every week
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <input
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address',
                    },
                  })}
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-6 py-4 bg-[#121212] border border-[#00CFFF]/20 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-[#00CFFF] transition-colors"
                />
                {errors.email && (
                  <p className="text-red-400 text-sm mt-2 text-left ml-6">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="px-8 py-4 bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] rounded-full text-white font-semibold hover:shadow-[0_0_30px_rgba(0,207,255,0.6)] transition-all duration-300 flex items-center justify-center space-x-2 whitespace-nowrap"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-[#00CFFF] font-semibold"
              >
                Thanks for subscribing!
              </motion.div>
            )}
          </form>

          <p className="text-sm text-gray-500 mt-6">
            Join 10,000+ subscribers. Unsubscribe anytime.
          </p>

          <div className="flex justify-center space-x-8 mt-8 text-sm text-gray-400">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-[#00CFFF] rounded-full" />
              <span>Weekly insights</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-[#9B5DE5] rounded-full" />
              <span>No spam</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-[#00CFFF] rounded-full" />
              <span>Unsubscribe anytime</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
