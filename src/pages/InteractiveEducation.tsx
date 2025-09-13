import React from 'react';
import InteractiveEducation from '../components/InteractiveEducation';

const InteractiveEducationPage = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Interactive <span className="bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">Education</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Engage with interactive educational content designed to enhance your disaster preparedness knowledge.
          </p>
        </div>
        <InteractiveEducation />
      </div>
    </div>
  );
};

export default InteractiveEducationPage;
