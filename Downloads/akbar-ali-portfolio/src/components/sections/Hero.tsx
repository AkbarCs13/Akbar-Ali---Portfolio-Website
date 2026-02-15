import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Download, ArrowRight } from 'lucide-react';
import { personalInfo, socialLinks } from '@/data';

const roles = [
  'Junior Full Stack Developer',
  'React Specialist',
  'UI/UX Enthusiast',
  'Open Source Contributor',
];

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentAvatar, setCurrentAvatar] = useState(personalInfo.avatar);

  const cycleAvatar = () => {
    if (personalInfo.gallery && personalInfo.gallery.length > 0) {
      const currentIndex = personalInfo.gallery.indexOf(currentAvatar);
      const nextIndex = (currentIndex + 1) % personalInfo.gallery.length;
      setCurrentAvatar(personalInfo.gallery[nextIndex]);
    }
  };

  useEffect(() => {
    const typeSpeed = isDeleting ? 50 : 150;
    const pauseTime = 2000;

    const type = () => {
      const currentRoleText = roles[currentRole];

      if (!isDeleting) {
        setDisplayText(currentRoleText.substring(0, displayText.length + 1));

        if (displayText === currentRoleText) {
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else {
        setDisplayText(currentRoleText.substring(0, displayText.length - 1));

        if (displayText === '') {
          setIsDeleting(false);
          setCurrentRole((prev) => (prev + 1) % roles.length);
        }
      }
    };

    const timer = setTimeout(type, typeSpeed);
    return () => clearTimeout(timer);
  }, [displayText, currentRole, isDeleting]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="text-center">
          {/* Avatar */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="mb-8 flex justify-center"
          >
            <div className="relative group">
              <div 
                onClick={cycleAvatar}
                className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden ring-4 ring-blue-500/30 shadow-glow cursor-pointer relative"
              >
                <img
                  src={currentAvatar}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <span className="text-white text-xs font-semibold">Change Photo</span>
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center border-4 border-slate-950">
                <span className="text-white text-xs font-bold">✓</span>
              </div>
            </div>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4"
          >
            <span className="text-white">Hi, I'm </span>
            <span className="text-gradient text-shadow-glow">{personalInfo.name}</span>
          </motion.h1>

          {/* Role */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-3xl text-slate-300 mb-6 h-12 flex items-center justify-center"
          >
            <span>{personalInfo.title} | </span>
            <span className="text-gradient font-semibold ml-2">
              {displayText}
              <span className="animate-pulse">|</span>
            </span>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10"
          >
            {personalInfo.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <a
              href="#contact"
              className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl text-white font-semibold hover:shadow-glow transition-all duration-300 hover:scale-105"
            >
              Get in Touch
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#projects"
              className="flex items-center gap-2 px-8 py-4 bg-slate-800/50 border border-slate-700 rounded-xl text-white font-semibold hover:bg-slate-800 transition-all duration-300 hover:scale-105"
            >
              View Projects
            </a>
            <button
              onClick={() => window.open('/resume.pdf', '_blank')}
              className="flex items-center gap-2 px-8 py-4 bg-transparent border border-slate-700 rounded-xl text-slate-300 font-semibold hover:bg-slate-800/50 transition-all duration-300"
            >
              <Download className="w-5 h-5" />
              Resume
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex items-center justify-center gap-4"
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="p-3 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-400 hover:text-white hover:border-blue-500/50 transition-all duration-300"
                aria-label={social.name}
              >
                {social.icon === 'github' && <Github size={24} />}
                {social.icon === 'linkedin' && <Linkedin size={24} />}
                {social.icon === 'mail' && <Mail size={24} />}
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-slate-500 rounded-full flex justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 bg-blue-500 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}