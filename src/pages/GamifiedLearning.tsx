import React from 'react';
import GamifiedLearning from '../components/GamifiedLearning';

const GamifiedLearningPage = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Gamified <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Learning</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn disaster preparedness through engaging games and interactive challenges.
          </p>
        </div>
        <GamifiedLearning />
      </div>
    </div>
  );
};

export default GamifiedLearningPage;
