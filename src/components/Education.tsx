import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';

const Education = () => {
  return (
    <section id="education" className="section-padding relative overflow-hidden bg-secondary/30">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gold-glow/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            <span className="text-gold-gradient">Education</span>
          </h2>
          <div className="w-24 h-1 mx-auto bg-gradient-gold rounded-full" />
        </motion.div>

        {/* Education Cards */}
        <div className="max-w-3xl mx-auto space-y-6">
          {portfolioData.education.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glass-card p-6 md:p-8 group hover:border-gold-primary/30 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-6">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-gold-primary/10 flex items-center justify-center text-gold-primary group-hover:bg-gold-primary group-hover:text-background transition-all duration-300">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-display font-semibold text-foreground group-hover:text-gold-gradient transition-all">
                    {edu.degree}
                  </h3>
                  <p className="text-lg text-gold-primary font-medium mt-1">
                    {edu.institution}
                  </p>
                  
                  <div className="flex flex-wrap gap-4 mt-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-gold-primary/70" />
                      <span>{edu.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-gold-primary/70" />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative line */}
              <div className="mt-4 pt-4 border-t border-border/50">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-gold-primary" />
                  <div className="flex-1 h-[1px] bg-gradient-to-r from-gold-primary/50 to-transparent" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Academic Journey Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 flex justify-center"
        >
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-gold-primary/20 flex items-center justify-center mx-auto mb-2">
                <span className="text-lg font-display font-bold text-gold-primary">B.Tech</span>
              </div>
              <p className="text-xs text-muted-foreground">2022</p>
            </div>
            
            <div className="w-24 md:w-32 h-[2px] bg-gradient-to-r from-gold-primary/50 via-gold-primary to-gold-primary/50" />
            
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-gold-primary flex items-center justify-center mx-auto mb-2">
                <span className="text-lg font-display font-bold text-background">M.S.</span>
              </div>
              <p className="text-xs text-muted-foreground">2024-25</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
