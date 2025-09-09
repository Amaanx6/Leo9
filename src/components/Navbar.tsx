import React, { useState } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';
import { useDarkMode } from '../hooks/useDarkMode';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ setCurrentView }) => {
  const { isDark, toggle } = useDarkMode();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoverBox, setHoverBox] = useState(false);

  const services = [
    { name: 'Design', color: 'bg-[#FFEEF2]', view: 'design', description: "Handcraft the user experience" },
    { name: 'Technology', color: 'bg-[#EEEEFE]', view: 'technology', description: "Leverage the power of code" },
    { name: 'Marketing', color: 'bg-[#DFD5E6]', view: 'marketing', description: "Creative strategies for brands." },

  ];

  const about = [
    { name: 'About Us', color: 'bg-[#FFEEF2]', view: 'about', description: "We are super-efficient yet humble to serve you!" },
    { name: 'Team', color: 'bg-[#EEEEFE]', view: 'team', description: "We are proud of our experienced and accomplished team!" },
    { name: 'Career', color: 'bg-[#DFD5E6]', view: 'career', description: "Can your offer such experience?" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white  backdrop-blur-md border-b border-gray-200/20  flex flex-col items-between justify-center">

      <div className={`max-w-7xl mx-auto px-6 ${hoverBox ? "pt-4 pb-[178px]" : "py-4"}`}>
        <div className="flex items-center justify-start h-16">
          <button onClick={() => setCurrentView('home')}>
            <Logo />
          </button>

          {/* Desktop Navigation */}
          <div className='ml-auto sm:ml-16 md:ml-24 lg:ml-32 xl:ml-40 2xl:ml-48'>
            <div className="hidden md:flex items-center space-x-8" >
              <button
                onClick={() => setCurrentView('work')}
                className="nav-link text-gray-700  hover:text-black "
              >
                Work
              </button>

              {/* Services Dropdown */}
              <div
                onMouseEnter={() => {
                  setServicesOpen(true);
                  setHoverBox(true);
                }}
                onMouseLeave={() => {
                  setServicesOpen(false);
                  setHoverBox(false);
                }}
                className="nav-link flex items-center space-x-1 text-gray-700 hover:text-black relative"
              >
                <span>Services</span>
                <svg
                  className={`w-4 h-4 transition-transform ${servicesOpen ? "rotate-180" : ""
                    }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>



                {servicesOpen && (
                  <>

                    <div className="absolute top-full w-full h-2 bg-transparent z-40" />


                    <div className="absolute top-full -translate-x-[45%] mt-2 max-w-7xl p-4 bg-white rounded-xl flex justify-center gap-4 z-50">
                      {services.map((service) => (
                        <button
                          key={service.name}
                          onClick={() => {
                            setCurrentView(service.view);
                            setServicesOpen(false);
                            setHoverBox(false);
                          }}
                          className={`relative flex flex-col items-start p-4 rounded-xl transition w-[362px] h-[158px] ${service.color}`}
                        >
                          <div className='flex flex-col justify-between items-between w-full'>
                            <h6 className="text-[38px] font-extrabold text-black text-start">
                              {service.name}
                            </h6>

                            <div className='flex justify-between items-center mt-2'>
                              <p className='w-[40%] text-black text-start font-[14px]'>
                                {service.description}
                              </p>

                              <div className='pr-2'>
                                <img src="/arrow-right.svg" alt="arrow" className='w-[30px] pt-2' />
                              </div>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>


              <button
                onClick={() => setCurrentView('clients')}
                className="nav-link text-gray-700 hover:text-black"
              >
                Clients
              </button>

              {/* About Dropdown */}
              <div
                onMouseEnter={() => {
                  setAboutOpen(true);
                  setHoverBox(true);
                }}
                onMouseLeave={() => {
                  setAboutOpen(false);
                  setHoverBox(false);
                }}
                className="nav-link flex items-center space-x-1 text-gray-700 hover:text-black relative"
              >
                <span>About</span>
                <svg
                  className={`w-4 h-4 transition-transform ${aboutOpen ? "rotate-180" : ""
                    }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>

                {aboutOpen && (
                  <>
                    <div className="absolute top-full w-full h-2 bg-transparent z-40" />

                    <div className="absolute top-full -translate-x-[60%] mt-2 max-w-7xl p-4 bg-white rounded-xl flex justify-center gap-4 z-50">
                      {about.map((item) => (
                        <button
                          key={item.name}
                          onClick={() => {
                            setCurrentView(item.view);
                            setAboutOpen(false);
                            setHoverBox(false);
                          }}
                          className={`relative flex flex-col items-start p-4 rounded-xl transition w-[362px] h-[158px] ${item.color}`}
                        >
                          <div className='flex flex-col justify-between items-between w-full'>
                            <h6 className="text-[38px] font-extrabold text-black text-start">
                              {item.name}
                            </h6>

                            <div className='flex justify-between items-center mt-2'>
                              <p className='w-[55%] text-black text-start font-[12px]'>
                                {item.description}
                              </p>

                              <div className='pr-2'>
                                <img src="/arrow-right.svg" alt="arrow" className='w-[30px] pt-2' />
                              </div>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <button
                onClick={() => setCurrentView('knowledge')}
                className="nav-link text-gray-700  hover:text-black "
              >
                Knowledge
              </button>
            </div>
          </div>

          {/* Right side controls */}
          <div className="flex items-center space-x-4">
            <button
              onClick={toggle}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-gray-700" />
              ) : (
                <Moon className="w-5 h-5 text-gray-700" />
              )}
            </button>

            <button className="hidden md:block bg-black  text-white  px-6 py-2 rounded-full font-medium hover:bg-gray-800  transition-colors">
              Contact
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2"
            >
              {mobileOpen ? (
                <X className="w-5 h-5 text-gray-700" />
              ) : (
                <Menu className="w-5 h-5 text-gray-700" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-gray-200  py-4"
            >
              <div className="flex flex-col space-y-4">
                <button
                  onClick={() => { setCurrentView('work'); setMobileOpen(false); }}
                  className="text-left text-gray-700"
                >
                  Work
                </button>
                {services.map((service) => (
                  <button
                    key={service.name}
                    onClick={() => { setCurrentView(service.view); setMobileOpen(false); }}
                    className="flex items-center space-x-3 text-left"
                  >
                    <div className={`w-3 h-3 rounded-full ${service.color}`} />
                    <span className="text-gray-700">{service.name}</span>
                  </button>
                ))}
                <button
                  onClick={() => { setCurrentView('clients'); setMobileOpen(false); }}
                  className="text-left text-gray-700"
                >
                  Clients
                </button>
                {about.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => { setCurrentView(item.view); setMobileOpen(false); }}
                    className="text-left text-gray-700"
                  >
                    {item.name}
                  </button>
                ))}
                <button
                  onClick={() => { setCurrentView('knowledge'); setMobileOpen(false); }}
                  className="text-left text-gray-700"
                >
                  Knowledge
                </button>
                <button className="bg-black  text-white px-6 py-2 rounded-full font-medium w-fit">
                  Contact
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className='h-[1px] w-full bg-[#808080]' />
    </nav>
  );
};

export default Navbar;