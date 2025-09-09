import React from 'react';
import { motion } from 'framer-motion';
import NetworkAnimation from './NetworkAnimation';
import BrandSlider from './BrandSlider';

const Hero: React.FC = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 pt-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-160px)]">
          {/* Network Animation */}
          <div className="order-2 lg:order-1">
            <NetworkAnimation />
          </div>

          {/* Hero Text */}
          <div className="order-1 lg:order-2 space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-6xl md:text-7xl lg:text-8xl font-bold text-black dark:text-white leading-tight"
            >
              Design
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-6xl md:text-7xl lg:text-8xl font-bold text-black dark:text-white leading-tight"
            >
              Transform
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-6xl md:text-7xl lg:text-8xl font-bold text-black dark:text-white leading-tight"
            >
              Accelerate
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-xl text-gray-600 dark:text-gray-400 max-w-md pt-6"
            >
              Redefining user experiences through Behavioural Science & AI
            </motion.p>
          </div>
        </div>

        {/* Brand Slider */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="border-t border-gray-200 dark:border-gray-700 mt-12"
        >
          <BrandSlider />
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;