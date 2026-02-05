import { motion } from 'framer-motion';
import {
  Cloud,
  Database,
  Workflow,
  Flame,
  Server,
  Shield,
  Settings
} from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';

const skillIcons: Record<string, React.ReactNode> = {
  'Cloud Data Platforms': <Cloud className="w-6 h-6" />,
  'Data Engineering & Analytics': <Workflow className="w-6 h-6" />,
  'Data Lifecycle & Pipelines': <Settings className="w-6 h-6" />,
  'Big Data & Processing': <Flame className="w-6 h-6" />,
  'Databases & Querying': <Database className="w-6 h-6" />,
  'Data Reliability & Optimization': <Shield className="w-6 h-6" />,
  'Cloud Data Operations': <Server className="w-6 h-6" />
};

const Skills = () => {
  const skillSections = [
    { name: 'Cloud Data Platforms', skills: portfolioData.skills.cloudDataPlatforms },
    { name: 'Data Engineering & Analytics', skills: portfolioData.skills.dataEngineeringAnalytics },
    { name: 'Data Lifecycle & Pipelines', skills: portfolioData.skills.dataLifecyclePipelines },
    { name: 'Big Data & Processing', skills: portfolioData.skills.bigDataProcessing },
    { name: 'Databases & Querying', skills: portfolioData.skills.databasesQuerying },
    { name: 'Data Reliability & Optimization', skills: portfolioData.skills.dataReliabilityOptimization },
    { name: 'Cloud Data Operations', skills: portfolioData.skills.cloudDataOperations }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="section-padding relative overflow-hidden bg-secondary/30">
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-gold-glow/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Technical <span className="text-gold-gradient">Skills</span>
          </h2>
          <div className="w-24 h-1 mx-auto bg-gradient-gold rounded-full" />
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillSections.map((section) => (
            <motion.div
              key={section.name}
              variants={itemVariants}
              className="glass-card p-6 group hover:border-gold-primary/30 transition-all duration-300"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gold-primary/10 flex items-center justify-center text-gold-primary group-hover:bg-gold-primary group-hover:text-background transition-all duration-300">
                  {skillIcons[section.name]}
                </div>
                <h3 className="text-lg font-display font-semibold text-foreground">
                  {section.name}
                </h3>
              </div>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-2">
                {section.skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-3 py-1.5 text-sm rounded-lg bg-muted text-muted-foreground hover:bg-gold-primary/10 hover:text-gold-champagne cursor-default transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Skill Rings Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 flex justify-center"
        >
          <div className="relative w-64 h-64">
            {/* Outer Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border-2 border-dashed border-gold-primary/30"
            />

            {/* Middle Ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute inset-6 rounded-full border-2 border-dashed border-gold-deep/40"
            />

            {/* Inner Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute inset-12 rounded-full border-2 border-dashed border-gold-champagne/30"
            />

            {/* Center */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <span className="text-4xl font-display font-bold text-gold-gradient">7+</span>
                <p className="text-sm text-muted-foreground mt-1">Skill Areas</p>
              </div>
            </div>

            {/* Floating skill dots */}
            {[0, 60, 120, 180, 240, 300].map((deg, index) => (
              <motion.div
                key={deg}
                initial={{ opacity: 0 }}
                animate={{
                  opacity: [0.5, 1, 0.5],
                  scale: [1, 1.2, 1]
                }}
                transition={{
                  duration: 2,
                  delay: index * 0.3,
                  repeat: Infinity
                }}
                className="absolute w-3 h-3 rounded-full bg-gold-primary"
                style={{
                  top: `${50 + 45 * Math.sin((deg * Math.PI) / 180)}%`,
                  left: `${50 + 45 * Math.cos((deg * Math.PI) / 180)}%`,
                  transform: 'translate(-50%, -50%)'
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
