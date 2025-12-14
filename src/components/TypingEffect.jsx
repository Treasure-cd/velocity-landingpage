import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function TypingEffect() {
  const titles = [
    "SOCIAL MEDIA MARKETING",
    "CONTENT CREATION",
    "PPC ADVERTISING",
    "BRAND STRATEGY",
    "SEO",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % titles.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [titles.length]);

  return (
    <h1 className="text-3xl sm:text-4xl md:text-7xl font-extrabold tracking-tight">
      <motion.span
        key={titles[index]}
        className="inline-block"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {titles[index]}
      </motion.span>
    </h1>
  );
}
