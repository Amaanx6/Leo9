import React from 'react';
import { motion } from 'framer-motion';

const DesignPage: React.FC = () => {
  const services = [
    'User Interface Design',
    'User Experience Design',
    'Design Systems',
    'Prototyping',
    'Wireframing',
    'Visual Design'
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
                <div className="w-24 h-24 bg-red-500 rounded-full" />
                <div className="absolute inset-0 border-4 border-dashed border-red-300 rounded-full animate-spin" style={{ animationDuration: '10s' }} />
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-6xl md:text-7xl font-bold text-black dark:text-white"
              >
                Design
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

          {/* Right side - Design Illustrations */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-8 h-96 relative overflow-hidden"
            >
              {/* Design tools illustration */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.0 }}
                className="absolute top-8 right-8"
              >
                <div className="w-16 h-16 bg-red-500 rounded-lg flex items-center justify-center">
                  <div className="w-8 h-8 bg-white rounded opacity-80" />
                </div>
              </motion.div>

              {/* Color palette */}
              <div className="absolute bottom-8 left-8 flex space-x-2">
                {['bg-red-500', 'bg-blue-500', 'bg-purple-500', 'bg-yellow-500', 'bg-green-500'].map((color, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.4, delay: 1.2 + index * 0.1 }}
                    className={`w-8 h-8 ${color} rounded-full`}
                  />
                ))}
              </div>

              {/* Wireframe elements */}
              <motion.div
                initial={{ opacity: 0, rotate: -10 }}
                animate={{ opacity: 1, rotate: 0 }}
                transition={{ duration: 0.8, delay: 1.4 }}
                className="absolute top-12 left-12"
              >
                <div className="w-20 h-16 border-2 border-gray-400 rounded grid grid-cols-2 gap-1 p-2">
                  <div className="bg-gray-400 rounded-sm" />
                  <div className="bg-gray-300 rounded-sm" />
                  <div className="bg-gray-300 rounded-sm col-span-2 h-2" />
                </div>
              </motion.div>

              {/* Floating design elements */}
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute bottom-12 right-12 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full"
              />

              {/* Grid pattern */}
              <svg className="absolute inset-0 w-full h-full opacity-20">
                <defs>
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="1"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignPage;