import { motion } from 'framer-motion';
import { Heart, ArrowUp } from 'lucide-react';
import { Link } from 'react-scroll';
import { portfolioData } from '@/data/portfolioData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 border-t border-border/50 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-1/2 w-[600px] h-[300px] bg-gold-glow/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      
      <div className="container-custom relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <Link
              to="hero"
              smooth={true}
              duration={500}
              className="cursor-pointer"
            >
              <motion.span 
                whileHover={{ scale: 1.05 }}
                className="text-2xl font-display font-semibold text-gold-gradient inline-block"
              >
                SM
              </motion.span>
            </Link>
            <p className="text-sm text-muted-foreground mt-2">
              © {currentYear} {portfolioData.personal.name}. All rights reserved.
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-6">
            {portfolioData.navLinks.slice(1, 5).map((link) => (
              <Link
                key={link.id}
                to={link.id}
                smooth={true}
                duration={500}
                offset={-80}
                className="text-sm text-muted-foreground hover:text-gold-primary transition-colors cursor-pointer"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Made with love */}
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <span>Made with</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            </motion.div>
            <span>by {portfolioData.personal.name.split(' ')[0]}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
