import React from 'react';
import { motion } from 'motion/react';

const ReviewCard = ({ text, author, company }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className="
        flex flex-col justify-between
        h-[220px] w-[300px] sm:w-[350px] 
        p-6 
        rounded-2xl 
        border border-gray-600 
        shadow-sm hover:shadow-xl
        select-none
      "
    >
      {/* Quote Icon (Optional visual flair) */}
      <div className="text-4xl text-red-500 font-serif leading-none mb-2">
        &ldquo;
      </div>

      {/* Review Text */}
      <p className="text-gray-50 text-lg font-medium leading-relaxed line-clamp-4">
        {text}
      </p>

      {/* Author Details */}
      <div className="mt-4 border-t border-gray-600 pt-4">
        <p className="text-sm font-bold text-gray-100">{author}</p>
        <p className="text-xs text-gray-200 uppercase tracking-wider">{company}</p>
      </div>
    </motion.div>
  );
};

export default ReviewCard;