import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold leading-tight text-gray-900">
          HepaPredict
        </h1>
        <p className="text-sm text-gray-500 mt-1">AI-Based Liver Tumor Response Prediction</p>
      </div>
    </header>
  );
};

export default Header;