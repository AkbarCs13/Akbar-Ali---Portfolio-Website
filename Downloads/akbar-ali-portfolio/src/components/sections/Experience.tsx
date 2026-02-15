import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Building2, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { experiences } from '@/data';

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="experience" className="relative py-24 bg-slate-900/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">Work Experience</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            My professional journey and the companies I've had the privilege to work with.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-cyan-500 to-transparent" />

          {experiences.map((exp, index) => {
            const isExpanded = expandedId === exp.id;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.1 * index }}
                className={`relative mb-12 ${
                  isEven ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-auto'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full border-4 border-slate-950 z-10" />

                {/* Card */}
                <div
                  className={`ml-8 md:ml-0 ${
                    isEven ? 'md:mr-12' : 'md:ml-12'
                  }`}
                >
                  <div
                    onClick={() => setExpandedId(isExpanded ? null : exp.id)}
                    className="bg-glass-card p-6 rounded-2xl cursor-pointer hover-scale transition-all duration-300"
                  >
                    <div className={`flex items-center gap-4 mb-3 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600/20 to-cyan-600/20 rounded-xl flex items-center justify-center">
                        <Building2 className="w-6 h-6 text-blue-400" />
                      </div>
                      <div className={isEven ? 'md:text-right' : ''}>
                        <h3 className="text-xl font-bold text-white">{exp.company}</h3>
                        <p className="text-blue-400 font-medium">{exp.position}</p>
                      </div>
                    </div>

                    <div className={`flex items-center gap-2 text-slate-400 text-sm mb-3 ${isEven ? 'md:justify-end' : ''}`}>
                      <Calendar className="w-4 h-4" />
                      <span>{exp.startDate} - {exp.endDate}</span>
                    </div>

                    <p className="text-slate-300 text-sm mb-4">{exp.description}</p>

                    {/* Tags */}
                    <div className={`flex flex-wrap gap-2 mb-4 ${isEven ? 'md:justify-end' : ''}`}>
                      {exp.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs rounded-lg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Expand Toggle */}
                    <div className={`flex items-center gap-2 text-blue-400 text-sm ${isEven ? 'md:justify-end' : ''}`}>
                      <span>{isExpanded ? 'Show less' : 'View details'}</span>
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>

                    {/* Expanded Content */}
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className={`mt-4 pt-4 border-t border-slate-700 ${isEven ? 'md:text-right' : ''}`}
                      >
                        <h4 className="text-white font-semibold mb-3">Key Achievements</h4>
                        <ul className="space-y-2">
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="text-slate-300 text-sm flex items-start gap-2">
                              <span className="text-cyan-400 mt-1">▹</span>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}