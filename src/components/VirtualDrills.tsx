import React, { useState } from 'react';
import { Gamepad2, Play, Users, Clock, Award, ChevronRight } from 'lucide-react';

const VirtualDrills = () => {
  const [activeScenario, setActiveScenario] = useState(0);

  const scenarios = [
    {
      title: 'Earthquake Response',
      description: 'Practice drop, cover, and hold procedures in various environments',
      duration: '15 min',
      participants: '1-50',
      difficulty: 'Beginner',
      image: 'https://images.pexels.com/photos/8728382/pexels-photo-8728382.jpeg'
    },
    {
      title: 'Fire Evacuation',
      description: 'Navigate through smoke-filled buildings and emergency exits',
      duration: '20 min',
      participants: '1-100',
      difficulty: 'Intermediate',
      image: 'https://images.pexels.com/photos/280076/pexels-photo-280076.jpeg'
    },
    {
      title: 'Flood Emergency',
      description: 'Learn water safety and evacuation procedures',
      duration: '25 min',
      participants: '1-30',
      difficulty: 'Advanced',
      image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg'
    }
  ];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-blue-100">
      <div className="flex items-center mb-6">
        <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
          <Gamepad2 className="h-7 w-7 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-900">Virtual Drills & Simulations</h3>
          <p className="text-slate-600">Immersive disaster scenario training</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Scenario Selection */}
        <div className="space-y-4">
          {scenarios.map((scenario, index) => (
            <div
              key={index}
              onClick={() => setActiveScenario(index)}
              className={`p-4 rounded-xl cursor-pointer transition-all duration-300 border-2 ${
                activeScenario === index
                  ? 'bg-white border-blue-300 shadow-lg scale-105'
                  : 'bg-white/50 border-transparent hover:bg-white hover:shadow-md'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-slate-900">{scenario.title}</h4>
                  <p className="text-sm text-slate-600 mt-1">{scenario.description}</p>
                  <div className="flex items-center space-x-4 mt-2 text-xs text-slate-500">
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {scenario.duration}
                    </span>
                    <span className="flex items-center">
                      <Users className="w-3 h-3 mr-1" />
                      {scenario.participants}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      scenario.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                      scenario.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {scenario.difficulty}
                    </span>
                  </div>
                </div>
                <ChevronRight className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${
                  activeScenario === index ? 'rotate-90 text-blue-600' : ''
                }`} />
              </div>
            </div>
          ))}
        </div>

        {/* Active Scenario Preview */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="relative mb-4">
            <img
              src={scenarios[activeScenario].image}
              alt={scenarios[activeScenario].title}
              className="w-full h-48 object-cover rounded-xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl"></div>
            <button className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/90 rounded-full flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-300 shadow-lg">
              <Play className="h-6 w-6 text-blue-600 ml-1" />
            </button>
          </div>
          
          <h4 className="text-xl font-bold text-slate-900 mb-2">
            {scenarios[activeScenario].title}
          </h4>
          <p className="text-slate-600 mb-4">
            {scenarios[activeScenario].description}
          </p>
          
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4 text-sm text-slate-600">
              <span className="flex items-center">
                <Award className="w-4 h-4 mr-1 text-yellow-500" />
                50 XP
              </span>
              <span className="flex items-center">
                <Users className="w-4 h-4 mr-1 text-blue-500" />
                {scenarios[activeScenario].participants}
              </span>
            </div>
          </div>
          
          <button className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300">
            Start Simulation
          </button>
        </div>
      </div>
    </div>
  );
};

export default VirtualDrills;