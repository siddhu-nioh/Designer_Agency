import React from 'react';

const Loader = ({ fullScreen = false, size = 'medium' }) => {
  const sizeClasses = {
    small: 'w-5 h-5',
    medium: 'w-10 h-10',
    large: 'w-16 h-16'
  };

  const loader = (
    <div className="flex items-center justify-center">
      <div className={`${sizeClasses[size]} border-4 border-primary border-t-transparent rounded-full animate-spin`}></div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="text-center">
          {loader}
          <p className="mt-4 text-white/60 text-sm font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return loader;
};

export default Loader;