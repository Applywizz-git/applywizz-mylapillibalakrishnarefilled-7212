import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';

const Experience = () => {
  return (
    <section id="experience" className="section-padding relative overflow-hidden bg-secondary/30">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold-glow/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
      
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Work <span className="text-gold-gradient">Experience</span>
          </h2>
          <div className="w-24 h-1 mx-auto bg-gradient-gold rounded-full" />
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="timeline-line hidden md:block" />

          <div className="space-y-8 md:space-y-12">
            {portfolioData.experience.map((exp, index) => (
              <motion.div
                key={exp.title + exp.company}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative md:pl-16"
              >
                {/* Timeline Dot */}
                <div className="hidden md:flex absolute left-0 top-0 w-12 h-12 items-center justify-center">
                  <div className="absolute inset-0 bg-gold-primary/20 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
                  <div className="relative w-6 h-6 rounded-full bg-gradient-gold flex items-center justify-center">
                    <Briefcase className="w-3 h-3 text-background" />
                  </div>
                </div>

                {/* Card */}
                <div className="glass-card p-6 md:p-8 hover:border-gold-primary/30 transition-all duration-300 group">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-display font-semibold text-foreground group-hover:text-gold-gradient transition-all">
                        {exp.title}
                      </h3>
                      <p className="text-lg text-gold-primary font-medium mt-1">
                        {exp.company}
                      </p>
                    </div>
                    
                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-gold-primary/70" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-gold-primary/70" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {exp.responsibilities.map((resp, respIndex) => (
                      <motion.li
                        key={respIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + respIndex * 0.05 }}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gold-primary flex-shrink-0" />
                        <span>{resp}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
