import { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { skills } from '@/data';
type SkillCategory = 'all' | 'frontend' | 'backend' | 'devops' | 'tools' | 'languages';
const categories: {
 key: SkillCategory;
 label: string;
}[] = [
 { key: 'all', label: 'All' },
 { key: 'frontend', label: 'Frontend' },
 { key: 'backend', label: 'Backend' },
 { key: 'devops', label: 'DevOps' },
 { key: 'tools', label: 'Tools' },
 { key: 'languages', label: 'Languages' },
];
const categoryColors: Record<string, string> = {
 frontend: 'from-blue-500 to-cyan-500',
 backend: 'from-purple-500 to-pink-500',
 devops: 'from-orange-500 to-red-500',
 tools: 'from-green-500 to-emerald-500',
 languages: 'from-yellow-500 to-amber-500',
};
export default function Skills() {
 const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');
 const ref = useRef(null);
 const isInView = useInView(ref, { once: true, margin: "-100px" });
 const filteredSkills = activeCategory === 'all'
 ? skills
 : skills.filter((skill) => skill.category === activeCategory);
 return (<section id="skills" className="relative py-24 bg-slate-900/50">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
 <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} className="text-center mb-16">
 <h2 className="text-3xl md:text-4xl font-bold mb-4">
 <span className="text-gradient">Skills & Expertise</span>
 </h2>
 <p className="text-slate-400 text-lg max-w-2xl mx-auto">
 A comprehensive overview of my technical capabilities and proficiency levels across various domains.
 </p>
 </motion.div>

 {/* Category Filter */}
 <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }} className="flex flex-wrap justify-center gap-3 mb-12">
 {categories.map((category) => (<button key={category.key} onClick={() => setActiveCategory(category.key)} className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === category.key
 ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-glow'
 : 'bg-slate-800/50 text-slate-300 hover:bg-slate-800 border border-slate-700'}`}>
 {category.label}
 </button>))}
 </motion.div>

 {/* Skills Grid */}
 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
 {filteredSkills.map((skill, index) => (<motion.div key={skill.name} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.05 * index }} className="bg-glass-card p-5 rounded-xl hover-scale">
 <div className="flex justify-between items-center mb-3">
 <span className="text-white font-medium">{skill.name}</span>
 <span className="text-blue-400 text-sm font-semibold">{skill.level}%</span>
 </div>
 <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
 <motion.div initial={{ width: 0 }} animate={isInView ? { width: `${skill.level}%` } : {}} transition={{ duration: 1, delay: 0.1 * index }} className={`h-full bg-gradient-to-r ${categoryColors[skill.category] || 'from-blue-500 to-cyan-500'} rounded-full`}/>
 </div>
 </motion.div>))}
 </div>
 </div>
 </section>);
}
