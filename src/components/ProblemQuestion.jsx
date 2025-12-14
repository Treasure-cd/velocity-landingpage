import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react'; // Ensure AnimatePresence is imported

const ProblemQuestion = () => {
  const [index, setIndex] = useState(0);
  const questions = [
    "Stopped growing?",
    "Invisible on Google?",
    "Burning ad budget?",
    "Likes but no leads?",
    "Just blending in?",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % questions.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [questions.length]);

  return (
    <div className='flex flex-wrap gap-2 text-2xl sm:text-4xl md:text-4xl font-bold tracking-tight justify-center'>
      <span className="relative inline-block min-w-[280px]"> 
        <AnimatePresence mode="wait">
          <motion.span
            key={questions[index]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="block"
          >
            {questions[index]}
          </motion.span>
        </AnimatePresence>
      </span>

      <span className='text-red-600'>
         We got you.
      </span>
    </div>
  );
};

export default ProblemQuestion;