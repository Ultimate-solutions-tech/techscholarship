import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import {
  Menu,
  X,
  Code2,
  Palette,
  BarChart3,
  Sparkles,
  Film,
  PenTool,
  ArrowRight,
  CheckCircle2,
  Star,
  Users,
  TrendingUp,
  Clock,
  Award,
  Globe,
  Zap,
  ChevronDown,
  Play,
  Quote,
  Target,
  Lightbulb,
  Rocket,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';
import { cn } from './utils/cn';
import Logo from './components/Logo';

// Animation variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

// Navigation Component
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Programs', href: '#features' },
    { name: 'Benefits', href: '#benefits' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled ? "glass-strong py-3" : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            className="flex items-center gap-2 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Logo className="w-10 h-10 drop-shadow-[0_4px_12px_rgba(37,99,235,0.45)] transition-all duration-300 group-hover:drop-shadow-[0_6px_20px_rgba(37,99,235,0.6)]" />
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-white">
                Adspire
              </span>
              <span className="text-[10px] text-blue-400 uppercase tracking-widest -mt-1">
                Digital
              </span>
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors relative group"
                whileHover={{ y: -2 }}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-400 group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <motion.a
              href="https://forms.gle/Mrr9FS2MSEXJ3jTeA"
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Register Free
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-strong border-t border-white/10"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-slate-300 hover:text-white py-2 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#register"
                className="block w-full text-center px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold mt-4"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Register Free
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

// Hero Section
const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-950/20 via-transparent to-transparent" />

      {/* Animated Gradient Orbs */}
      <motion.div
        className="absolute top-1/4 -left-40 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]"
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 -right-40 w-96 h-96 bg-cyan-500/15 rounded-full blur-[120px]"
        animate={{
          x: [0, -50, 0],
          y: [0, -30, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-[150px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            >
              <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm font-medium text-slate-300">
                Registration is FREE
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight mb-6"
            >
              <span className="text-white">Master Tech Skills</span>
              <br />
              <span className="gradient-text">Build Your Future</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={fadeInUp}
              className="text-lg sm:text-xl text-slate-400 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              Empowering individuals to craft a better future through
              technology. Acquire in-demand digital skills and unlock endless
              opportunities.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
            >
              <motion.a
                href="https://forms.gle/Mrr9FS2MSEXJ3jTeA"
                className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold text-lg shadow-xl shadow-blue-500/30 overflow-hidden"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Start Your Journey
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.a>

              <motion.a
                href="#features"
                className="group flex items-center gap-2 px-6 py-4 rounded-full glass text-white font-medium hover:bg-white/10 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <Play className="w-4 h-4 ml-0.5" />
                </div>
                Explore Programs
              </motion.a>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              variants={fadeInUp}
              className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-slate-500"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>No Credit Card Required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Lifetime Access</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>Certificate Included</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Main Card */}
            <div className="relative">
              <motion.div
                className="glass rounded-3xl p-8 border border-white/10"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                {/* Price Tag */}
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-900 px-4 py-2 rounded-full font-bold text-sm shadow-lg shadow-amber-500/30">
                  90% OFF
                </div>

                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                    <Code2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      Tech Scholarship
                    </h3>
                    <p className="text-sm text-slate-400">2026 Cohort</p>
                  </div>
                </div>

                {/* Course List */}
                <div className="space-y-3 mb-6">
                  {[
                    {
                      icon: Palette,
                      name: "Web Design",
                      desc: "UI/UX & Visual Design",
                    },
                    {
                      icon: Code2,
                      name: "Web Development",
                      desc: "Full-Stack Engineering",
                    },
                    {
                      icon: BarChart3,
                      name: "Data Analysis",
                      desc: "Analytics & Insights",
                    },
                    {
                      icon: Sparkles,
                      name: "AI Mastery",
                      desc: "Machine Learning & AI",
                    },
                  ].map((course, idx) => (
                    <motion.div
                      key={course.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + idx * 0.1 }}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                        <course.icon className="w-5 h-5 text-blue-400" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-white text-sm">
                          {course.name}
                        </p>
                        <p className="text-xs text-slate-400">{course.desc}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                    </motion.div>
                  ))}
                </div>

                {/* Pricing */}
                <div className="border-t border-white/10 pt-6">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-sm text-slate-400 mb-1">
                        Scholarship Fee
                      </p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-white">
                          ₦10,000
                        </span>
                        <span className="text-sm text-slate-500 line-through">
                          ₦100,000
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-amber-400 mb-1">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-sm font-medium">4.9/5</span>
                      </div>
                      <p className="text-xs text-slate-500">2,500+ Students</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Elements */}
              <motion.div
                className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 border border-white/10"
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Users className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">2,500+</p>
                    <p className="text-xs text-slate-400">Active Learners</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -top-4 -left-8 glass rounded-2xl p-4 border border-white/10"
                animate={{ y: [0, 10, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              >
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 border-2 border-slate-900"
                      />
                    ))}
                  </div>
                  <div className="text-xs">
                    <p className="text-white font-medium">Join Now</p>
                    <p className="text-slate-400">Limited spots</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-3 rounded-full bg-white/40"
            animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

// Social Proof Section
const SocialProof = () => {
  const stats = [
    { value: '10,000+', label: 'Students Trained', icon: Users },
    { value: '95%', label: 'Success Rate', icon: TrendingUp },
    { value: '50+', label: 'Expert Mentors', icon: Award },
    { value: '6', label: 'In-Demand Skills', icon: Zap },
  ];

  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeInUp}
              className="glass rounded-2xl p-6 text-center group hover:bg-white/10 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500/20 group-hover:scale-110 transition-all duration-300">
                <stat.icon className="w-6 h-6 text-blue-400" />
              </div>
              <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-sm text-slate-400">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Partner Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-slate-500 uppercase tracking-wider mb-8">Trusted by learners from leading institutions</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-50">
            {['Google', 'Microsoft', 'Amazon', 'Meta', 'Netflix', 'Apple'].map((company) => (
              <span key={company} className="text-xl font-bold text-slate-400 hover:text-white transition-colors cursor-default">
                {company}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Features Section (Skills)
const Features = () => {
  const skills = [
    {
      icon: Palette,
      title: 'Web Design',
      description: 'Design stunning web experiences with modern UI/UX principles, Figma mastery, and responsive design techniques.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Code2,
      title: 'Web Development',
      description: 'Build responsive and powerful websites using HTML, CSS, JavaScript, React, and modern frameworks.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: BarChart3,
      title: 'Data Analysis',
      description: 'Turn data into valuable insights using Excel, SQL, Python, and visualization tools like Tableau.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: PenTool,
      title: 'Graphics Design',
      description: 'Create impactful visuals that inspire using Photoshop, Illustrator, and CorelDRAW.',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Sparkles,
      title: 'AI Mastery',
      description: 'Master AI tools and future-ready skills including ChatGPT, Midjourney, and prompt engineering.',
      color: 'from-violet-500 to-purple-500',
    },
    {
      icon: Film,
      title: 'Video Editing',
      description: 'Tell stories through stunning videos using Premiere Pro, After Effects, and CapCut.',
      color: 'from-rose-500 to-pink-500',
    },
  ];

  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span
            variants={fadeInUp}
            className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium mb-4"
          >
            What You Can Learn
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            Master In-Demand <span className="gradient-text">Digital Skills</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-lg text-slate-400 max-w-2xl mx-auto"
          >
            Our comprehensive curriculum covers the most sought-after skills in today&apos;s digital economy. 
            Choose your path and start building your career.
          </motion.p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.title}
              variants={fadeInUp}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative"
            >
              <div className="glass rounded-2xl p-6 h-full border border-white/5 hover:border-white/20 transition-all duration-300">
                {/* Icon */}
                <div className={cn(
                  "w-14 h-14 rounded-xl bg-gradient-to-br flex items-center justify-center mb-5 shadow-lg transition-transform duration-300 group-hover:scale-110",
                  skill.color
                )}>
                  <skill.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {skill.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {skill.description}
                </p>

                {/* Learn More Link */}
                <div className="flex items-center gap-2 text-blue-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>

                {/* Hover Gradient */}
                <div className={cn(
                  "absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-300 -z-10",
                  skill.color
                )} />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Benefits Section
const Benefits = () => {
  const benefits = [
    {
      icon: Target,
      title: 'Hands-on Projects',
      description: 'Build real-world portfolio projects that demonstrate your skills to employers.',
    },
    {
      icon: Users,
      title: 'Expert Mentorship',
      description: 'Learn from industry professionals with years of real-world experience.',
    },
    {
      icon: Clock,
      title: 'Flexible Learning',
      description: 'Study at your own pace with lifetime access to all course materials.',
    },
    {
      icon: Award,
      title: 'Certified Certificate',
      description: 'Receive a verified certificate upon completion to boost your resume.',
    },
    {
      icon: Globe,
      title: 'Community Access',
      description: 'Join a vibrant community of learners and network with peers.',
    },
    {
      icon: Lightbulb,
      title: 'Career Support',
      description: 'Get job placement assistance and interview preparation guidance.',
    },
  ];

  return (
    <section id="benefits" className="py-24 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-500/5 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.span
              variants={fadeInUp}
              className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium mb-4"
            >
              Why Choose Us
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
            >
              Everything You Need to <span className="gradient-text">Succeed</span>
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-slate-400 mb-8"
            >
              We provide a complete learning ecosystem designed to take you from beginner to job-ready professional.
            </motion.p>

            {/* Benefits List */}
            <div className="space-y-4">
              {benefits.map((benefit) => (
                <motion.div
                  key={benefit.title}
                  variants={fadeInUp}
                  className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/20 transition-colors">
                    <benefit.icon className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">{benefit.title}</h3>
                    <p className="text-sm text-slate-400">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              {/* Main Image Container */}
              <div className="glass rounded-3xl p-2 border border-white/10">
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden aspect-[4/3]">
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-600/20 to-cyan-500/20">
                    <div className="text-center p-8">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="w-32 h-32 mx-auto mb-6 rounded-full border-2 border-dashed border-blue-500/30 flex items-center justify-center"
                      >
                        <Rocket className="w-12 h-12 text-blue-400" />
                      </motion.div>
                      <p className="text-white font-semibold text-lg">Your Journey Starts Here</p>
                      <p className="text-slate-400 text-sm mt-2">From Zero to Hero</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <motion.div
                className="absolute -bottom-6 -left-6 glass rounded-xl p-4 border border-white/10"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Job Ready</p>
                    <p className="text-xs text-slate-400">In 12 weeks</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -top-4 -right-4 glass rounded-xl p-4 border border-white/10"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
              >
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                  <span className="text-white font-bold">4.9</span>
                  <span className="text-slate-400 text-sm">Rating</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Testimonials Section
const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Web Developer',
      company: 'TechCorp',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      content: 'The Adspire Tech Scholarship completely transformed my career. I went from knowing nothing about coding to landing my dream job as a web developer in just 3 months!',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Data Analyst',
      company: 'DataDrive',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      content: 'The mentorship and community support were incredible. The instructors genuinely care about your success and go above and beyond to help you understand complex concepts.',
      rating: 5,
    },
    {
      name: 'Amara Okafor',
      role: 'UI/UX Designer',
      company: 'Creative Studio',
      image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&h=100&fit=crop',
      content: 'Best investment I ever made! The scholarship made quality tech education accessible to me. Now I work remotely for an international company earning 5x my previous salary.',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span
            variants={fadeInUp}
            className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium mb-4"
          >
            Success Stories
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            What Our <span className="gradient-text">Students Say</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-lg text-slate-400 max-w-2xl mx-auto"
          >
            Join thousands of successful graduates who have transformed their careers through our scholarship program.
          </motion.p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.name}
              variants={fadeInUp}
              className="group"
            >
              <div className="glass rounded-2xl p-6 h-full border border-white/5 hover:border-white/20 transition-all duration-300 relative">
                {/* Quote Icon */}
                <Quote className="absolute top-6 right-6 w-8 h-8 text-blue-500/20" />

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-slate-300 mb-6 leading-relaxed text-sm">
                  &ldquo;{testimonial.content}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-slate-400">{testimonial.role} at {testimonial.company}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Pricing Section
const Pricing = () => {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span
            variants={fadeInUp}
            className="inline-block px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-400 text-sm font-medium mb-4"
          >
            Limited Time Offer
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            Invest in Your <span className="gradient-text">Future</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-lg text-slate-400 max-w-2xl mx-auto"
          >
            Premium tech education at a fraction of the cost. This scholarship
            makes world-class training accessible to everyone.
          </motion.p>
        </motion.div>

        {/* Pricing Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass rounded-3xl p-8 md:p-12 border border-white/10 relative overflow-hidden">
            {/* Discount Badge */}
            <div className="absolute top-6 right-6">
              <div className="bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-900 px-4 py-2 rounded-full font-bold text-sm shadow-lg shadow-amber-500/30">
                Save 90%
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Left - Pricing */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Complete Scholarship Package
                </h3>
                <p className="text-slate-400 mb-6">
                  Access to all 6 programs + mentorship + certification
                </p>

                <div className="mb-8">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-5xl md:text-6xl font-bold text-white">
                      ₦10,000
                    </span>
                    <span className="text-xl text-slate-500 line-through">
                      ₦100,000
                    </span>
                  </div>
                  <p className="text-sm text-slate-400">
                    One-time payment • Lifetime access
                  </p>
                </div>

                <motion.a
                  href="https://forms.gle/Mrr9FS2MSEXJ3jTeA"
                  className="block w-full text-center px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold text-lg shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Claim Your Scholarship
                </motion.a>

                <p className="text-center text-sm text-slate-500 mt-4">
                  Registration is FREE • No hidden fees
                </p>
              </div>

              {/* Right - Features */}
              <div>
                <p className="font-semibold text-white mb-4">
                  What&apos;s included:
                </p>
                <ul className="space-y-3">
                  {[
                    "Access to all 6 tech programs",
                    "Weekly live mentorship sessions",
                    "Industry-recognized certificate",
                    "Lifetime course access",
                    "Private community membership",
                    "Job placement assistance",
                    "Portfolio review & feedback",
                    "Resume & interview preparation",
                  ].map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-3 h-3 text-green-400" />
                      </div>
                      <span className="text-slate-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Money Back Guarantee */}
            <div className="mt-8 pt-8 border-t border-white/10 flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <p className="font-semibold text-white">
                  30-Day Money-Back Guarantee
                </p>
                <p className="text-sm text-slate-400">
                  Not satisfied? Get a full refund, no questions asked.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// FAQ Section
const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Who is eligible for the Tech Scholarship?',
      answer: 'The scholarship is open to students, young professionals, and anyone looking to transition into tech. No prior experience is required for most programs. We welcome learners from all backgrounds who are passionate about building their future in technology.',
    },
    {
      question: 'How long do I have access to the courses?',
      answer: 'You get lifetime access to all course materials! Once you enroll, you can learn at your own pace and revisit the content whenever you need a refresher. This includes all future updates to the curriculum.',
    },
    {
      question: 'What is the schedule for live sessions?',
      answer: 'Live mentorship sessions are held twice a week in the evenings (7-9 PM WAT) to accommodate working professionals and students. All sessions are recorded, so you can catch up if you miss one.',
    },
    {
      question: 'Will I receive a certificate after completion?',
      answer: 'Yes! Upon completing the program requirements, you will receive an industry-recognized certificate from Adspire Digital. This certificate can be added to your resume and LinkedIn profile to showcase your skills to employers.',
    },
    {
      question: 'Is there job placement assistance?',
      answer: 'Absolutely! We provide comprehensive career support including resume reviews, interview preparation, portfolio feedback, and direct connections to our hiring partner network. Many of our graduates land jobs within 3 months of completion.',
    },
    {
      question: 'Can I switch between programs?',
      answer: 'Yes, with the scholarship package, you get access to all 6 programs. You can explore multiple tracks and find what resonates with you. Many students choose to learn multiple skills to become well-rounded tech professionals.',
    },
  ];

  return (
    <section id="faq" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span
            variants={fadeInUp}
            className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium mb-4"
          >
            Got Questions?
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            Frequently Asked <span className="gradient-text">Questions</span>
          </motion.h2>
        </motion.div>

        {/* FAQ List */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="space-y-4"
        >
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              className="glass rounded-xl border border-white/5 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
              >
                <span className="font-semibold text-white pr-8">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === idx ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-5 h-5 text-slate-400" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-slate-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// CTA Section
const CTA = () => {
  return (
    <section id="register" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl p-8 md:p-16 text-center border border-white/10 relative overflow-hidden"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-cyan-500/20 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />

          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mx-auto mb-8 shadow-lg shadow-blue-500/30"
            >
              <Rocket className="w-10 h-10 text-white" />
            </motion.div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to Build Your <span className="gradient-text">Future?</span>
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-8">
              Join thousands of students who have transformed their careers
              through the Adspire Tech Scholarship. Your journey to becoming a
              tech professional starts now.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.a
                href="https://forms.gle/Mrr9FS2MSEXJ3jTeA"
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold text-lg shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-300 flex items-center gap-2"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                Register Now - It&apos;s FREE
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>
            </div>

            <p className="text-sm text-slate-500 mt-6">
              Spots are limited. Next cohort starts soon.
            </p>

            {/* Urgency Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-8 pt-8 border-t border-white/10">
              <div className="flex items-center gap-2 text-slate-400">
                <Users className="w-4 h-4" />
                <span className="text-sm">2,500+ enrolled</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Star className="w-4 h-4 text-amber-400" />
                <span className="text-sm">4.9/5 rating</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span className="text-sm">30-day guarantee</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  const footerLinks = {
    Programs: ['Web Design', 'Web Development', 'Data Analysis', 'Graphics Design', 'AI Mastery', 'Video Editing'],
    Company: ['About Us', 'Careers', 'Blog', 'Press', 'Partners'],
    Support: ['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service', 'Refund Policy'],
    Community: ['Student Success', 'Mentorship', 'Events', 'Discord Server'],
  };

  const socialLinks = [
    { icon: Globe, href: '#', label: 'Website' },
    { icon: Mail, href: '#', label: 'Email' },
    { icon: Phone, href: '#', label: 'Phone' },
    { icon: MapPin, href: '#', label: 'Location' },
  ];

  return (
    <footer className="py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <Logo className="w-10 h-10 drop-shadow-[0_4px_12px_rgba(37,99,235,0.45)]" />
              <div className="flex flex-col">
                <span className="text-lg font-bold text-white">Adspire</span>
                <span className="text-[10px] text-blue-400 uppercase tracking-widest -mt-1">Digital</span>
              </div>
            </a>
            <p className="text-slate-400 text-sm mb-6 max-w-sm">
              Empowering individuals to craft a better future through technology. 
              Join our community of learners and start your tech journey today.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-white mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="grid sm:grid-cols-3 gap-6 py-8 border-t border-white/10 mb-8">
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-blue-400" />
            <span className="text-sm text-slate-400">hello@adspiredigital.com</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-blue-400" />
            <span className="text-sm text-slate-400">+234 (0) 123 456 7890</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-blue-400" />
            <span className="text-sm text-slate-400">Lagos, Nigeria</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Adspire Digital. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-slate-500 hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-sm text-slate-500 hover:text-white transition-colors">Terms</a>
            <a href="#" className="text-sm text-slate-500 hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main App
function App() {
  return (
    <div className="min-h-screen bg-[#0A0F1C] text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Features />
        <Benefits />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;