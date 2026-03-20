import React from 'react';
import { motion } from 'framer-motion';

const DancingText = ({ text, className = "", delay = 0 }) => {
  const letters = text.split("");

  // Container variants to stagger the children (letters)
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { 
        staggerChildren: 0.05, 
        delayChildren: delay + (0.04 * i) 
      },
    }),
  };

  // Individual letter variants for the "flying" effect
  const child = {
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      x: -15,
      filter: "blur(4px)", // Adds a "flying/speed" filter effect initially
    },
  };

  return (
    <motion.span
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className={`${className} inline-flex overflow-hidden pb-1`}
    >
      {letters.map((letter, index) => (
        <motion.span
          key={index}
          variants={child}
          style={{ 
            display: letter === " " ? "inline" : "inline-block",
            whiteSpace: "pre"
          }}
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </motion.span>
  );
};

export default DancingText;

