import React from 'react';
import PostDisasterReflection from '../components/PostDisasterReflection';

const PostDisasterReflectionPage = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Post-Disaster <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Reflection</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn from past experiences and improve your preparedness through guided reflection and analysis.
          </p>
        </div>
        <PostDisasterReflection />
      </div>
    </div>
  );
};

export default PostDisasterReflectionPage;
