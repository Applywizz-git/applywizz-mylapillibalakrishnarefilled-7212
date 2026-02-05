import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { portfolioData } from '@/data/portfolioData';

interface CounterProps {
  end: number;
  suffix: string;
  label: string;
  delay?: number;
}

const Counter = ({ end, suffix, label, delay = 0 }: CounterProps) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const startTime = Date.now() + delay;
    const endTime = startTime + duration;

    const animate = () => {
      const now = Date.now();
      if (now < startTime) {
        requestAnimationFrame(animate);
        return;
      }

      const progress = Math.min((now - startTime) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));

      if (now < endTime) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, end, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay / 1000 }}
      viewport={{ once: true }}
      className="glass-card p-6 text-center group hover:border-gold-primary/30 transition-all duration-300"
    >
      <div className="relative inline-flex items-center justify-center mb-3">
        <div className="absolute inset-0 bg-gold-glow blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
        <span className="relative text-4xl md:text-5xl font-display font-bold text-gold-gradient">
          {count}{suffix}
        </span>
      </div>
      <p className="text-sm text-muted-foreground">{label}</p>
    </motion.div>
  );
};

const About = () => {
  const skillCategories = [
    { name: "Cloud Data Platforms", skills: portfolioData.skills.cloudDataPlatforms, level: 90 },
    { name: "Data Engineering & Analytics", skills: portfolioData.skills.dataEngineeringAnalytics, level: 88 },
    { name: "Data Lifecycle & Pipelines", skills: portfolioData.skills.dataLifecyclePipelines, level: 85 },
    { name: "Big Data & Processing", skills: portfolioData.skills.bigDataProcessing, level: 87 },
    { name: "Databases & Querying", skills: portfolioData.skills.databasesQuerying, level: 85 },
    { name: "Data Reliability & Optimization", skills: portfolioData.skills.dataReliabilityOptimization, level: 88 },
    { name: "Cloud Data Operations", skills: portfolioData.skills.cloudDataOperations, level: 86 },
  ];

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-gold-glow/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold-glow/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            About <span className="text-gold-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 mx-auto bg-gradient-gold rounded-full" />
        </motion.div>

        {/* Professional Description Section */}
        <div className="max-w-6xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-8 md:p-12"
          >
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
              {/* Left - Text Content */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">
                    Cloud Data Engineering <span className="text-gold-gradient">Specialist</span>
                  </h3>
                  <div className="w-16 h-1 bg-gradient-gold rounded-full mb-6" />
                </div>

                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                  {portfolioData.personal.summary}
                </p>

                <div className="pt-4 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-gold-primary mt-2 flex-shrink-0" />
                    <p className="text-muted-foreground">
                      <span className="text-gold-primary font-semibold">Cloud-Native Architecture:</span> Expertise in designing and implementing scalable data solutions on Microsoft Azure, leveraging modern cloud services for enterprise-grade workloads.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-gold-primary mt-2 flex-shrink-0" />
                    <p className="text-muted-foreground">
                      <span className="text-gold-primary font-semibold">ETL & Pipeline Engineering:</span> Proven track record in building robust ETL pipelines using Azure Data Factory, reducing batch processing time by 35% through optimized incremental loading strategies.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-gold-primary mt-2 flex-shrink-0" />
                    <p className="text-muted-foreground">
                      <span className="text-gold-primary font-semibold">Data Quality & Optimization:</span> Implemented comprehensive data validation and failure-handling mechanisms, reducing data defects by 40% and improving overall pipeline reliability.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right - Highlights & Quick Facts */}
              <div className="space-y-6">
                <div className="glass-card p-6 border-gold-primary/20">
                  <h4 className="text-lg font-semibold text-gold-primary mb-4">Key Achievements</h4>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-gold-primary mt-1">▸</span>
                      <span>Reduced batch processing time by <strong className="text-foreground">~35%</strong> through optimized data pipelines</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gold-primary mt-1">▸</span>
                      <span>Improved query performance by <strong className="text-foreground">~30%</strong> using Spark SQL transformations</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gold-primary mt-1">▸</span>
                      <span>Decreased data defects by <strong className="text-foreground">~40%</strong> with quality validation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gold-primary mt-1">▸</span>
                      <span>Reduced grading turnaround by <strong className="text-foreground">~30%</strong> in academic role</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gold-primary mt-1">▸</span>
                      <span>Managed lakehouse architecture supporting <strong className="text-foreground">500GB+</strong> datasets</span>
                    </li>
                  </ul>
                </div>

                <div className="glass-card p-6 border-gold-primary/20">
                  <h4 className="text-lg font-semibold text-gold-primary mb-4">Current Focus</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <span className="text-gold-primary">•</span>
                      <span>Graduate Research in AI/ML & DeepFake Detection</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-gold-primary">•</span>
                      <span>Advanced Analytics Engineering</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-gold-primary">•</span>
                      <span>Cloud Data Platform Optimization</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-gold-primary">•</span>
                      <span>Scalable Lakehouse Architecture</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16">
          {portfolioData.stats.map((stat, index) => (
            <Counter
              key={stat.label}
              end={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              delay={index * 150}
            />
          ))}
        </div>

        {/* Skill Bars */}
        <div className="max-w-4xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-display font-semibold text-center mb-10"
          >
            Core <span className="text-gold-gradient">Expertise</span>
          </motion.h3>

          <div className="grid gap-8">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-foreground">{category.name}</span>
                  <span className="text-sm text-gold-primary">{category.level}%</span>
                </div>
                <div className="skill-bar">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${category.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                    className="skill-bar-fill"
                  />
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {category.skills.slice(0, 4).map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs rounded-full bg-muted text-muted-foreground group-hover:bg-gold-primary/10 group-hover:text-gold-champagne transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                  {category.skills.length > 4 && (
                    <span className="px-3 py-1 text-xs rounded-full bg-muted text-muted-foreground">
                      +{category.skills.length - 4} more
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
