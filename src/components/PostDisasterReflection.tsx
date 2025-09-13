import React, { useState } from 'react';
import { BookOpen, Plus, Calendar, Users, TrendingUp, FileText } from 'lucide-react';

const PostDisasterReflection = () => {
  const [activeEntry, setActiveEntry] = useState(0);

  const reflectionEntries = [
    {
      date: '2024-12-15',
      event: 'Earthquake Drill - Office Building',
      participants: 45,
      duration: '12 minutes',
      rating: 4.2,
      keyLearnings: [
        'Evacuation routes were clearly marked',
        'Some employees needed more guidance',
        'Emergency kit locations should be better communicated'
      ],
      improvements: [
        'Additional signage for emergency exits',
        'Monthly safety briefings',
        'Emergency kit inventory checks'
      ]
    },
    {
      date: '2024-12-10',
      event: 'Fire Safety Training - Residential Complex',
      participants: 28,
      duration: '18 minutes',
      rating: 4.7,
      keyLearnings: [
        'Residents responded quickly to alarms',
        'Elderly residents needed assistance',
        'Fire extinguisher locations were well-known'
      ],
      improvements: [
        'Buddy system for elderly residents',
        'Additional fire extinguisher training',
        'Improved communication system'
      ]
    }
  ];

  return (
    <div className="bg-gradient-to-br from-orange-50 to-slate-50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-orange-100">
      <div className="flex items-center mb-6">
        <div className="w-14 h-14 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
          <BookOpen className="h-7 w-7 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-900">Post-Disaster Reflection</h3>
          <p className="text-slate-600">Learn and improve from experiences</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Entry List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-slate-900">Recent Entries</h4>
            <button className="w-8 h-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform duration-200">
              <Plus className="w-4 h-4" />
            </button>
          </div>
          
          {reflectionEntries.map((entry, index) => (
            <div
              key={index}
              onClick={() => setActiveEntry(index)}
              className={`p-4 rounded-xl cursor-pointer transition-all duration-300 border-2 ${
                activeEntry === index
                  ? 'bg-white border-orange-300 shadow-lg'
                  : 'bg-white/50 border-transparent hover:bg-white hover:shadow-md'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-orange-600" />
                  <span className="text-sm font-medium text-slate-700">
                    {new Date(entry.date).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="text-sm font-bold text-slate-900">{entry.rating}</span>
                  <span className="text-yellow-500">★</span>
                </div>
              </div>
              <h5 className="font-semibold text-slate-900 text-sm mb-1">{entry.event}</h5>
              <div className="flex items-center space-x-3 text-xs text-slate-600">
                <span className="flex items-center">
                  <Users className="w-3 h-3 mr-1" />
                  {entry.participants}
                </span>
                <span>{entry.duration}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Entry Details */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="text-xl font-bold text-slate-900">
                {reflectionEntries[activeEntry].event}
              </h4>
              <p className="text-slate-600">
                {new Date(reflectionEntries[activeEntry].date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
            <div className="text-right">
              <div className="flex items-center space-x-1 mb-1">
                <span className="text-2xl font-bold text-slate-900">
                  {reflectionEntries[activeEntry].rating}
                </span>
                <span className="text-yellow-500 text-xl">★</span>
              </div>
              <p className="text-sm text-slate-600">Overall Rating</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center p-3 bg-orange-50 rounded-xl">
              <Users className="w-6 h-6 text-orange-600 mx-auto mb-1" />
              <p className="text-lg font-bold text-slate-900">
                {reflectionEntries[activeEntry].participants}
              </p>
              <p className="text-xs text-slate-600">Participants</p>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded-xl">
              <Calendar className="w-6 h-6 text-blue-600 mx-auto mb-1" />
              <p className="text-lg font-bold text-slate-900">
                {reflectionEntries[activeEntry].duration}
              </p>
              <p className="text-xs text-slate-600">Duration</p>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-xl">
              <TrendingUp className="w-6 h-6 text-green-600 mx-auto mb-1" />
              <p className="text-lg font-bold text-slate-900">
                {reflectionEntries[activeEntry].keyLearnings.length}
              </p>
              <p className="text-xs text-slate-600">Key Insights</p>
            </div>
          </div>

          {/* Key Learnings */}
          <div className="mb-6">
            <h5 className="font-semibold text-slate-900 mb-3 flex items-center">
              <FileText className="w-4 h-4 mr-2 text-orange-600" />
              Key Learnings
            </h5>
            <ul className="space-y-2">
              {reflectionEntries[activeEntry].keyLearnings.map((learning, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-slate-700">{learning}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Improvements */}
          <div>
            <h5 className="font-semibold text-slate-900 mb-3 flex items-center">
              <TrendingUp className="w-4 h-4 mr-2 text-green-600" />
              Recommended Improvements
            </h5>
            <ul className="space-y-2">
              {reflectionEntries[activeEntry].improvements.map((improvement, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-slate-700">{improvement}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDisasterReflection;