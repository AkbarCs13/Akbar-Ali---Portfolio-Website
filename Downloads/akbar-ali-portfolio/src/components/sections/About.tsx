import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Code2, Cloud, Terminal, Users } from 'lucide-react';
import { personalInfo, githubStats } from '@/data';

const stats = [
  { label: 'GitHub Repos', value: githubStats.repos, icon: Code2, suffix: '+' },
  { label: 'Commits', value: githubStats.commits, icon: Terminal, suffix: '+' },
  { label: 'Stars', value: githubStats.stars, icon: Users, suffix: '+' },
  { label: 'Followers', value: githubStats.followers, icon: Cloud, suffix: '+' },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="relative py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="text-gradient">About Me</span>
            </h2>
            <div className="space-y-4 text-slate-300">
              <p className="text-lg leading-relaxed">
                {personalInfo.about.split('\n\n')[0]}
              </p>
              {(expanded ? personalInfo.about.split('\n\n').slice(1) : []).map((paragraph, index) => (
                <p key={index} className="text-lg leading-relaxed">
                  {paragraph}
                </p>
              ))}
              <button
                onClick={() => setExpanded(!expanded)}
                className="text-blue-400 hover:text-blue-300 transition-colors font-medium"
              >
                {expanded ? 'Show less' : 'Read more'}
              </button>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 * index }}
                className="bg-glass-card p-6 rounded-2xl hover-scale group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600/20 to-cyan-600/20 rounded-xl flex items-center justify-center mb-4 group-hover:from-blue-600/30 group-hover:to-cyan-600/30 transition-colors">
                  <stat.icon className="w-6 h-6 text-blue-400" />
                </div>
                <div className="text-3xl font-bold text-white mb-1">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-slate-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}