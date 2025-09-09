import React from 'react';
import { motion } from 'framer-motion';

const ServiceCardsSection: React.FC = () => {
  const serviceCards = [
    {
      title: 'Design',
      color: 'bg-red-500',
      dotColor: 'border-red-300',
      description: 'User Interface Design, User Experience Design, Design Systems, Prototyping, Wireframing, Visual Design'
    },
    {
      title: 'Technology', 
      color: 'bg-blue-500',
      dotColor: 'border-blue-300',
      description: 'Web Development, Mobile Apps, Software Development, Cloud Solutions, API Integration, Database Design'
    },
    {
      title: 'Marketing',
      color: 'bg-purple-500', 
      dotColor: 'border-purple-300',
      description: 'Digital Marketing, Brand Strategy, Content Creation, SEO Optimization, Social Media, Analytics'
    }
  ];

  return (
    <div className="py-20 px-6 bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-12">
          {serviceCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="flex items-center space-x-8"
            >
              {/* Animated Circle */}
              <div className="relative flex-shrink-0">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
                  className={`w-24 h-24 ${card.color} rounded-full relative`}
                />
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.2 + 0.5 }}
                  className={`absolute inset-0 w-24 h-24 border-4 border-dashed ${card.dotColor} rounded-full`}
                  animate={{ rotate: 360 }}
                  style={{ animationDuration: '10s', animationIterationCount: 'infinite', animationTimingFunction: 'linear' }}
                />
              </div>

              {/* Service Title */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 + 0.4 }}
                className="text-6xl md:text-7xl lg:text-8xl font-bold text-black dark:text-white"
              >
                {card.title}
              </motion.h2>
            </motion.div>
          ))}
        </div>

        {/* Bottom decorative elements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex justify-center space-x-8 mt-20"
        >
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
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1.0 }}
            className="w-6 h-6 bg-purple-500 rounded-full"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default ServiceCardsSection;