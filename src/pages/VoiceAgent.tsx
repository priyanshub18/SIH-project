import React from 'react';
import VoiceAgent from '../components/VoiceAgent';

const VoiceAgentPage = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            AI Voice <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Agent</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get instant guidance and support through our intelligent voice assistant during emergencies.
          </p>
        </div>
        <VoiceAgent />
      </div>
    </div>
  );
};

export default VoiceAgentPage;
