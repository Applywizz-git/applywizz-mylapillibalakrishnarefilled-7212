import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { ChevronDown, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';

const Hero = () => {

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div className="parallax-bg" />

      {/* Animated grid pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(198,167,94,0.3) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(198,167,94,0.3) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="container-custom relative z-10 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="flex flex-col">
            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight"
            >
              <span className="text-foreground">{portfolioData.personal.name}</span>
            </motion.h1>

            {/* Main Tagline with Highlight */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4 leading-tight"
            >
              <span className="text-foreground">Building Scalable </span>
              <span className="text-gold-gradient">AI/ML Systems</span>
            </motion.h2>

            {/* Subtitle */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mb-6"
            >
              <p className="text-lg md:text-xl text-muted-foreground">
                <span>Deep Learning • </span>
                <span className="text-gold-primary font-semibold">MLOps • Predictive Modeling</span>
              </p>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8"
            >
              Results-driven <span className="text-gold-primary font-semibold">{portfolioData.personal.title}</span> specializing in production-grade machine learning, automated retraining pipelines, and real-time inference with 4+ years of industry experience.
            </motion.p>

            {/* Social Connection Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 bg-[#0077B5] hover:bg-[#006399] text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer"
              >
                <Linkedin className="w-5 h-5 mr-2" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer"
              >
                <Mail className="w-5 h-5 mr-2" />
                <span>Email</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column - Profile Image */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 15,
              delay: 0.4
            }}
            className="flex items-center justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glowing effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold-primary via-gold-deep to-gold-primary blur-2xl opacity-50 animate-pulse" />

              {/* Main image container with green glow effect */}
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-gold-primary shadow-2xl">
                {/* Glow ring */}
                <div className="absolute inset-[-8px] rounded-full bg-gradient-to-br from-gold-primary/60 via-gold-deep/40 to-gold-primary/60 blur-md" />

                {/* Image Container */}
                <div className="absolute inset-0 bg-gradient-to-br from-gold-deep to-gold-primary flex items-center justify-center overflow-hidden">
                  {portfolioData.personal.profileImage ? (
                    <img
                      src={portfolioData.personal.profileImage}
                      alt={portfolioData.personal.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-8xl md:text-9xl font-display font-bold text-background">
                      {portfolioData.personal.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <Link
          to="about"
          smooth={true}
          duration={500}
          className="cursor-pointer"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-gold-primary transition-colors"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </Link>
      </motion.div>
    </section>
  );
};

export default Hero;
