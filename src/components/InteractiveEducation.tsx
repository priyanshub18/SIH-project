import React, { useState } from 'react';
import { GraduationCap, MapPin, Play, BookOpen, Users, Clock } from 'lucide-react';

const InteractiveEducation = () => {
  const [selectedRegion, setSelectedRegion] = useState('coastal');
  const [activeModule, setActiveModule] = useState(0);

  const regions = [
    { id: 'coastal', name: 'Coastal Areas', icon: '🌊', color: 'from-blue-500 to-cyan-500' },
    { id: 'mountain', name: 'Mountain Regions', icon: '⛰️', color: 'from-green-500 to-teal-500' },
    { id: 'urban', name: 'Urban Centers', icon: '🏙️', color: 'from-purple-500 to-indigo-500' },
    { id: 'rural', name: 'Rural Areas', icon: '🌾', color: 'from-yellow-500 to-orange-500' }
  ];

  const modules = {
    coastal: [
      {
        title: 'Tsunami Preparedness',
        description: 'Learn evacuation routes and warning signs',
        duration: '25 min',
        participants: 1250,
        progress: 75,
        type: 'Interactive Simulation'
      },
      {
        title: 'Hurricane Safety',
        description: 'Storm preparation and shelter protocols',
        duration: '30 min',
        participants: 980,
        progress: 60,
        type: 'Video + Quiz'
      },
      {
        title: 'Coastal Flooding',
        description: 'Understanding flood zones and evacuation',
        duration: '20 min',
        participants: 750,
        progress: 90,
        type: 'AR Experience'
      }
    ],
    mountain: [
      {
        title: 'Avalanche Safety',
        description: 'Recognition and survival techniques',
        duration: '35 min',
        participants: 650,
        progress: 45,
        type: 'VR Training'
      },
      {
        title: 'Wildfire Evacuation',
        description: 'Fire behavior and escape routes',
        duration: '28 min',
        participants: 890,
        progress: 80,
        type: 'Interactive Map'
      }
    ],
    urban: [
      {
        title: 'Building Collapse Response',
        description: 'Urban search and rescue basics',
        duration: '22 min',
        participants: 1100,
        progress: 65,
        type: 'Simulation'
      },
      {
        title: 'Mass Transit Emergency',
        description: 'Subway and bus emergency procedures',
        duration: '18 min',
        participants: 1350,
        progress: 85,
        type: 'Interactive Guide'
      }
    ],
    rural: [
      {
        title: 'Severe Weather Preparedness',
        description: 'Tornado and storm safety for rural areas',
        duration: '26 min',
        participants: 420,
        progress: 70,
        type: 'Mixed Reality'
      }
    ]
  };

  const currentModules = modules[selectedRegion as keyof typeof modules] || [];

  return (
    <div className="bg-gradient-to-br from-green-50 to-slate-50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-green-100">
      <div className="flex items-center mb-6">
        <div className="w-14 h-14 bg-gradient-to-r from-green-500 to-teal-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
          <GraduationCap className="h-7 w-7 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-900">Interactive Education Modules</h3>
          <p className="text-slate-600">Region-specific disaster preparedness</p>
        </div>
      </div>

      {/* Region Selection */}
      <div className="mb-8">
        <h4 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
          <MapPin className="w-5 h-5 mr-2 text-green-600" />
          Select Your Region
        </h4>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {regions.map((region) => (
            <button
              key={region.id}
              onClick={() => setSelectedRegion(region.id)}
              className={`p-4 rounded-xl transition-all duration-300 border-2 ${
                selectedRegion === region.id
                  ? 'bg-white border-green-300 shadow-lg scale-105'
                  : 'bg-white/50 border-transparent hover:bg-white hover:shadow-md'
              }`}
            >
              <div className="text-center">
                <div className="text-3xl mb-2">{region.icon}</div>
                <h5 className="font-semibold text-slate-900 text-sm">{region.name}</h5>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Module List */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-slate-900">Available Modules</h4>
          {currentModules.map((module, index) => (
            <div
              key={index}
              onClick={() => setActiveModule(index)}
              className={`p-4 rounded-xl cursor-pointer transition-all duration-300 border-2 ${
                activeModule === index
                  ? 'bg-white border-green-300 shadow-lg'
                  : 'bg-white/50 border-transparent hover:bg-white hover:shadow-md'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <h5 className="font-semibold text-slate-900">{module.title}</h5>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                  {module.type}
                </span>
              </div>
              <p className="text-sm text-slate-600 mb-3">{module.description}</p>
              
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <div className="flex items-center space-x-3">
                  <span className="flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {module.duration}
                  </span>
                  <span className="flex items-center">
                    <Users className="w-3 h-3 mr-1" />
                    {module.participants.toLocaleString()}
                  </span>
                </div>
                <span className="font-medium">{module.progress}% complete</span>
              </div>
              
              <div className="w-full h-2 bg-slate-200 rounded-full">
                <div 
                  className="h-2 bg-gradient-to-r from-green-500 to-teal-500 rounded-full transition-all duration-500"
                  style={{ width: `${module.progress}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Module Preview */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          {currentModules.length > 0 && (
            <>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-bold text-slate-900">
                  {currentModules[activeModule].title}
                </h4>
                <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                  {currentModules[activeModule].type}
                </span>
              </div>

              <div className="relative mb-6">
                <div className="w-full h-48 bg-gradient-to-br from-green-100 to-teal-100 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 mx-auto shadow-lg">
                      <Play className="h-6 w-6 text-green-600 ml-1" />
                    </div>
                    <p className="text-slate-600 font-medium">Interactive Module Preview</p>
                  </div>
                </div>
              </div>

              <p className="text-slate-600 mb-6">
                {currentModules[activeModule].description}
              </p>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-3 bg-green-50 rounded-xl">
                  <Clock className="w-5 h-5 text-green-600 mx-auto mb-1" />
                  <p className="text-sm font-bold text-slate-900">
                    {currentModules[activeModule].duration}
                  </p>
                  <p className="text-xs text-slate-600">Duration</p>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded-xl">
                  <Users className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                  <p className="text-sm font-bold text-slate-900">
                    {currentModules[activeModule].participants.toLocaleString()}
                  </p>
                  <p className="text-xs text-slate-600">Enrolled</p>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-xl">
                  <BookOpen className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                  <p className="text-sm font-bold text-slate-900">
                    {currentModules[activeModule].progress}%
                  </p>
                  <p className="text-xs text-slate-600">Complete</p>
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-green-600 to-teal-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300">
                Start Module
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default InteractiveEducation;