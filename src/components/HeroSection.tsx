import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };

  const techBadges = ['Python', 'LangChain', 'LangGraph'];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-screen pt-20 lg:pt-0 pb-12">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative z-10 flex flex-col justify-center"
          >
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-2 mb-8"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1.5 text-sm font-medium text-accent-foreground">
                <span className="h-2 w-2 rounded-full bg-accent-foreground" />
                Open to work · Hyderabad, India · Immediate joiner
              </span>
            </motion.div>
            <motion.p
              variants={itemVariants}
              className="text-muted-foreground text-lg mb-4"
            >
              Hi, I'm
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="heading-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground mb-4"
            >
              Yaswanth
              <br />
              Rahul
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg text-foreground mb-4"
            >
              AI & Automation Developer · LLM Agents · RAG Systems · Workflow Automation
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-muted-foreground max-w-md leading-relaxed mb-8"
            >
              I build AI agents, RAG systems, and automation pipelines in Python that turn client requirements into reliable, production-ready solutions.
            </motion.p>

            <motion.div variants={itemVariants}>
              <a
                href="#projects"
                className="inline-flex items-center gap-3 bg-primary hover:bg-primary-hover px-6 py-3 rounded-lg text-sm font-medium text-primary-foreground transition-colors"
              >
                View my work
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right - Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative flex items-center justify-center lg:justify-end"
          >
            <div className="relative w-72 h-[28rem] sm:w-80 sm:h-[32rem] md:w-[22rem] md:h-[34rem] lg:w-[26rem] lg:h-[38rem]">
              <img
                src="/RY Profile image.png"
                alt="Yaswanth Rahul"
                className="w-full h-full object-cover object-top rounded-2xl bg-accent shadow-hero"
              />
              <div className="absolute -bottom-9 left-0 flex gap-4 font-mono text-xs text-muted-foreground">
                {techBadges.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
