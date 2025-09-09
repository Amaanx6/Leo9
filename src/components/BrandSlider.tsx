import React from 'react';
import { motion } from 'framer-motion';

const BrandSlider: React.FC = () => {
  const brands = [
    'SONY', 'Huggies', 'ETON SOLUTIONS', 'KIMIRICA', 'INDIUM', 'Choice',
    'Star', 'P&G', 'FABI', 'KPIT'
  ];

  return (
    <div className="w-full overflow-hidden py-8">
      <motion.div
        className="flex space-x-16 items-center"
        animate={{ x: [-1000, 0] }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "loop",
          ease: "linear",
        }}
      >
        {[...brands, ...brands].map((brand, index) => (
          <div
            key={index}
            className="flex-shrink-0 text-gray-400 dark:text-gray-600 text-lg font-medium hover:text-black dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            {brand}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default BrandSlider;