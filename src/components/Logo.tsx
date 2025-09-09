import React from 'react';

const Logo: React.FC = () => {
  return (
    <div className="flex items-center space-x-3">
      <img src="/logo.svg" alt="Logo" draggable={false} className='w-32 h-8' />
    </div>
  );
};

export default Logo;