import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface BlurTextProps {
  text: string;
  className?: string;
  delayOffset?: number;
}

export const BlurText: React.FC<BlurTextProps> = ({ text, className, delayOffset = 0 }) => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });
  const words = text.split(' ');

  return (
    <p 
      ref={containerRef}
      className={`flex flex-wrap justify-center content-center ${className}`}
      style={{ rowGap: '0.15em' }}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ filter: 'blur(10px)', opacity: 0, y: 50 }}
          animate={isInView ? {
            filter: ['blur(10px)', 'blur(5px)', 'blur(0px)'],
            opacity: [0, 0.5, 1],
            y: [50, -5, 0]
          } : {}}
          transition={{
            duration: 0.7,
            times: [0, 0.5, 1],
            ease: "easeOut",
            delay: (i * 100) / 1000 + delayOffset
          }}
          style={{ 
            display: 'inline-block', 
            marginRight: '0.28em',
          }}
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
};
