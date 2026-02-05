import { motion } from 'framer-motion';
import { Cloud, Award, Database, Workflow, Warehouse, Flame } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';

const iconMap: Record<string, React.ReactNode> = {
  cloud: <Cloud className="w-8 h-8" />,
  award: <Award className="w-8 h-8" />,
  database: <Database className="w-8 h-8" />,
  workflow: <Workflow className="w-8 h-8" />,
  warehouse: <Warehouse className="w-8 h-8" />,
  flame: <Flame className="w-8 h-8" />
};

const Certifications = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, rotateY: -90 },
    visible: { 
      opacity: 1, 
      rotateY: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100
      }
    }
  };

  return (
    <section id="certifications" className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gold-glow/5 rounded-full blur-3xl -translate-y-1/2" />
      
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            <span className="text-gold-gradient">Certifications</span>
          </h2>
          <div className="w-24 h-1 mx-auto bg-gradient-gold rounded-full" />
        </motion.div>

        {/* Certifications Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {portfolioData.certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              variants={cardVariants}
              className="cert-card h-48"
            >
              <div className="cert-card-inner">
                {/* Front */}
                <div className="cert-card-front glass-card p-6 flex flex-col items-center justify-center text-center group hover:border-gold-primary/30 transition-all duration-300">
                  <div className="w-16 h-16 rounded-2xl bg-gold-primary/10 flex items-center justify-center text-gold-primary mb-4 group-hover:bg-gold-primary group-hover:text-background transition-all duration-300">
                    {iconMap[cert.icon]}
                  </div>
                  <h3 className="font-display font-semibold text-foreground leading-tight line-clamp-2">
                    {cert.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2">{cert.issuer}</p>
                </div>

                {/* Back */}
                <div className="cert-card-back glass-card p-6 flex flex-col items-center justify-center text-center bg-gradient-to-br from-gold-primary/20 to-gold-deep/20">
                  <Award className="w-12 h-12 text-gold-primary mb-4" />
                  <p className="text-sm text-foreground font-medium mb-2">Certified by</p>
                  <p className="text-lg font-display font-semibold text-gold-gradient">
                    {cert.issuer}
                  </p>
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                    <div className="w-16 h-1 bg-gradient-gold rounded-full" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Decorative element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground">
            <span className="text-gold-primary font-semibold">{portfolioData.certifications.length}</span> Professional Certifications
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
