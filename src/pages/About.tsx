import { motion } from 'framer-motion';
import { Users, Target, Award, Rocket } from 'lucide-react';

const team = [
  {
    name: 'Sarah Chen',
    role: 'CEO & Founder',
    image: 'https://images.pexels.com/photos/3831645/pexels-photo-3831645.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'Marcus Johnson',
    role: 'CTO',
    image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'Elena Rodriguez',
    role: 'Head of AI',
    image: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    name: 'David Park',
    role: 'Lead Engineer',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

const values = [
  {
    icon: Target,
    title: 'Mission-Driven',
    description: 'We believe AI should empower everyone, not just the few.',
  },
  {
    icon: Users,
    title: 'People First',
    description: 'Our users and team are at the heart of everything we do.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'We pursue excellence in every line of code and interaction.',
  },
  {
    icon: Rocket,
    title: 'Innovation',
    description: 'We push boundaries and challenge the status quo.',
  },
];

export default function About() {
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
              Building the Future of AI
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We're on a mission to democratize AI and make it accessible to businesses of all sizes.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#1F1F1F] rounded-3xl border border-[#00CFFF]/20 p-8 md:p-12 mb-16"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">Our Story</h2>
              <p className="text-gray-400 mb-4 leading-relaxed">
                Founded in 2023, NexusAI emerged from a simple observation: AI technology
                was advancing rapidly, but most businesses struggled to harness its power.
              </p>
              <p className="text-gray-400 mb-4 leading-relaxed">
                Our founders, a team of AI researchers and engineers from leading tech
                companies, came together with a shared vision to bridge this gap.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Today, we're proud to serve over 50,000 businesses worldwide, helping
                them automate workflows, gain insights, and scale their operations with
                AI-powered intelligence.
              </p>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00CFFF]/20 to-[#9B5DE5]/20 rounded-2xl blur-3xl" />
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Team collaboration"
                className="relative rounded-2xl border border-[#00CFFF]/30"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] bg-clip-text text-transparent">
              Our Values
            </span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-[#1F1F1F] rounded-2xl border border-[#00CFFF]/20 p-6 hover:border-[#00CFFF]/40 transition-all duration-300"
              >
                <div className="inline-flex p-3 bg-[#121212] rounded-xl border border-[#00CFFF]/20 mb-4">
                  <value.icon className="w-6 h-6 text-[#00CFFF]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-400 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] bg-clip-text text-transparent">
              Meet the Team
            </span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="relative mb-4 overflow-hidden rounded-2xl">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent opacity-60" />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">
                  {member.name}
                </h3>
                <p className="text-[#00CFFF]">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center bg-gradient-to-r from-[#00CFFF]/10 to-[#9B5DE5]/10 rounded-3xl border border-[#00CFFF]/20 p-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            Join Our Journey
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            We're always looking for talented individuals who share our passion for AI and innovation.
          </p>
          <a
            href="#"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#00CFFF] to-[#9B5DE5] rounded-full text-white font-semibold hover:shadow-[0_0_30px_rgba(0,207,255,0.6)] transition-all duration-300"
          >
            View Open Positions
          </a>
        </motion.div>
      </div>
    </div>
  );
}
