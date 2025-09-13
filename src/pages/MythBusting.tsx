import React from 'react';
import MythBusting from '../components/MythBusting';

const MythBustingPage = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Myth <span className="bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">Busting</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Separate fact from fiction with our comprehensive myth-busting resources for disaster preparedness.
          </p>
        </div>
        <MythBusting />
      </div>
    </div>
  );
};

export default MythBustingPage;
