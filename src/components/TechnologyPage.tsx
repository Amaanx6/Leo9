import React from 'react';
import { motion } from 'framer-motion';

const TechnologyPage: React.FC = () => {
  const services = [
    'Web Development',
    'Softwares',
    'Mobile Apps',
    'Web Apps',
    'Front-End',
    'Back-End'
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
                <div className="w-24 h-24 bg-blue-500 rounded-full" />
                <div className="absolute inset-0 border-4 border-dashed border-blue-300 rounded-full animate-spin" style={{ animationDuration: '10s' }} />
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-6xl md:text-7xl font-bold text-black dark:text-white"
              >
                Technology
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

          {/* Right side - Tech Illustrations */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-8 h-96 relative overflow-hidden"
            >
              {/* Cloud illustration */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.0 }}
                className="absolute top-8 right-8"
              >
                <div className="relative">
                  <div className="w-24 h-16 bg-black dark:bg-white rounded-full" />
                  <div className="absolute -top-2 left-4 w-16 h-12 bg-black dark:bg-white rounded-full" />
                  <div className="absolute -top-1 right-2 w-12 h-8 bg-black dark:bg-white rounded-full" />
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute top-2 left-8 w-4 h-4 bg-blue-500 rounded-full"
                  />
                </div>
              </motion.div>

              {/* Server racks */}
              <div className="absolute bottom-8 left-8 space-y-2">
                {[1, 2, 3, 4].map((_, index) => (
                  <motion.div
                    key={index}
                    initial={{ width: 0 }}
                    animate={{ width: '100px' }}
                    transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
                    className="h-3 bg-gray-300 dark:bg-gray-600 rounded flex items-center pl-2"
                  >
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  </motion.div>
                ))}
              </div>

              {/* Chip/processor */}
              <motion.div
                initial={{ opacity: 0, rotate: -10 }}
                animate={{ opacity: 1, rotate: 0 }}
                transition={{ duration: 0.8, delay: 1.4 }}
                className="absolute top-12 left-12"
              >
                <div className="w-16 h-16 border-2 border-gray-400 rounded grid grid-cols-3 gap-1 p-2">
                  {[...Array(9)].map((_, i) => (
                    <div key={i} className="bg-gray-400 rounded-sm" />
                  ))}
                  <motion.div
                    animate={{ backgroundColor: ['#3b82f6', '#ef4444', '#8b5cf6', '#3b82f6'] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
                  />
                </div>
              </motion.div>

              {/* Database cylinder */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.6 }}
                className="absolute bottom-12 right-12"
              >
                <div className="w-8 h-16 bg-gray-400 dark:bg-gray-600 rounded-full relative">
                  <div className="absolute top-0 w-8 h-4 bg-gray-300 dark:bg-gray-500 rounded-full" />
                  <div className="absolute bottom-0 w-8 h-4 bg-gray-500 dark:bg-gray-700 rounded-full" />
                  <motion.div
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="absolute right-1 top-2 w-1 h-1 bg-blue-500 rounded-full"
                  />
                </div>
              </motion.div>

              {/* Connecting lines */}
              <svg className="absolute inset-0 w-full h-full">
                <motion.line
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 1.8 }}
                  x1="100"
                  y1="100"
                  x2="200"
                  y2="80"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  className="text-gray-400"
                />
                <motion.line
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 2.0 }}
                  x1="80"
                  y1="200"
                  x2="150"
                  y2="120"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  className="text-gray-400"
                />
              </svg>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnologyPage;