import React from 'react';
import { motion } from 'framer-motion';

const ContactCTA: React.FC = () => {
  return (
    <div className="fixed bottom-8 right-8 z-40">
      <div className="relative">
        {/* Rotating text around the button */}
        <div className="relative flex items-center justify-center">
          {/* Rotating circular text */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -translate-x-[20%] -top-[35px]  w-40 h-40"
          >
            <svg viewBox="0 0 80 80" className="w-full h-full">
              <defs>
                <path
                  id="circle-path"
                  d="M 40, 40 m -30, 0 a 30,30 0 1,1 60,0 a 30,30 0 1,1 -60,0"
                />
              </defs>
              <text className="text-[10px] fill-gray-600 dark:fill-gray-400 tracking-widest uppercase">
                <textPath href="#circle-path" startOffset="0%">
                  • contact • contact • contact • 
                </textPath>
              </text>
            </svg>
          </motion.div>
        </div>


        {/* Main button */}
        <motion.button
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-24 h-24 bg-black dark:bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow group overflow-hidden"
        >
          <div className="w-18 h-18 rounded-full bg-gradient-to-r from-yellow-400 to-red-500 flex items-center justify-center overflow-hidden">
            <video
              src="https://leo9design.blr1.cdn.digitaloceanspaces.com/img/avatar-leo.mp4"
              className="w-full h-full object-cover rounded-full"
              autoPlay
              loop
              muted
              playsInline
            />
          </div>
        </motion.button>

      </div>
    </div>
  );
};

export default ContactCTA;