import React from 'react';
import { motion } from 'framer-motion';

const AgencyDescription: React.FC = () => {
  return (
    <div className="py-20 px-6 bg-white dark:bg-gray-900">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold text-black dark:text-white leading-tight mb-16"
        >
          We are a global creative agency that combines design expertise with technology and intelligence.
        </motion.h2>

        {/* Animated connecting elements */}
        <div className="relative flex justify-center items-center space-x-16 mt-16">
          {/* Left circle */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="w-32 h-32 rounded-full border-4 border-black dark:border-white flex items-center justify-center">
              <div className="w-16 h-16 bg-red-500 rounded-full" />
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-purple-500 rounded-full" />
            </div>
          </motion.div>

          {/* Connecting line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex-1 h-0.5 bg-black dark:bg-white max-w-xs"
          />

          {/* Center large circle */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="w-48 h-48 rounded-full border-8 border-black dark:border-white flex items-center justify-center">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-red-500 rounded-full" />
            </div>
          </motion.div>

          {/* Connecting line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex-1 h-0.5 bg-black dark:bg-white max-w-xs"
          />

          {/* Right circle */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="relative"
          >
            <div className="w-32 h-32 rounded-full border-4 border-black dark:border-white flex items-center justify-center">
              <div className="w-20 h-20 bg-blue-500 rounded-full" />
            </div>
            <div className="absolute -top-4 left-8 w-4 h-4 bg-blue-500 rounded-full" />
          </motion.div>
        </div>

        {/* Bottom colored dots */}
        <div className="flex justify-center space-x-8 mt-16">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-6 bg-blue-500 rounded-full"
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            className="w-6 h-6 bg-red-500 rounded-full"
          />
        </div>
      </div>
    </div>
  );
};

export default AgencyDescription;