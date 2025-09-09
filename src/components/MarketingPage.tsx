import React from 'react';
import { motion } from 'framer-motion';

const MarketingPage: React.FC = () => {
  const services = [
    'Branding',
    'Brand Name',
    'Brand Guidelines',
    'Strategy',
    'Digital Marketing',
    'S.E.O.'
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 pt-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-160px)]">
          {/* Left side - Services List */}
          <div className="space-y-8">
            <div className="flex items-center space-x-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="w-24 h-24 bg-purple-500 rounded-full" />
                <div className="absolute inset-0 border-4 border-dashed border-purple-300 rounded-full animate-spin" style={{ animationDuration: '10s' }} />
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-6xl md:text-7xl font-bold text-black dark:text-white"
              >
                Marketing
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-6"
            >
              {services.map((service, index) => (
                <motion.div
                  key={service}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="text-2xl text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                >
                  {service}
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right side - Animated Illustrations */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-8 h-96 flex flex-col justify-between"
            >
              {/* Chart container */}
              <div className="flex items-end space-x-2 h-48">
                {[40, 65, 45, 80, 55, 90, 70].map((height, index) => (
                  <motion.div
                    key={index}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: 0.8, delay: 1.2 + index * 0.1 }}
                    className="bg-black dark:bg-white flex-1 rounded-t"
                  />
                ))}
              </div>

              {/* Animated elements */}
              <div className="flex justify-between items-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="w-8 h-8 border-2 border-dashed border-gray-400 rounded-full"
                />
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-12 h-8 bg-purple-500 rounded"
                />
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-purple-500 rounded-full" />
                  <div className="w-3 h-3 bg-blue-500 rounded-full" />
                </div>
              </div>

              {/* Additional decorative elements */}
              <div className="absolute top-4 right-4">
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  className="w-6 h-6 border border-dashed border-gray-400 rounded-full"
                />
              </div>

              <div className="absolute bottom-4 left-4">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-4 h-4 bg-red-500 rounded-full"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketingPage;