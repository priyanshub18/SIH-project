import React, { useState } from 'react';
import { Trophy, Star, Target, Zap, Users, Award } from 'lucide-react';

const GamifiedLearning = () => {
  const [activeTab, setActiveTab] = useState('quizzes');

  const leaderboard = [
    { name: 'Alex Chen', score: 2450, level: 15, avatar: '👨‍🚒' },
    { name: 'Sarah Johnson', score: 2380, level: 14, avatar: '👩‍⚕️' },
    { name: 'Mike Rodriguez', score: 2290, level: 13, avatar: '👨‍🚀' },
    { name: 'Emma Wilson', score: 2150, level: 12, avatar: '👩‍🔬' },
    { name: 'You', score: 1890, level: 11, avatar: '👤' }
  ];

  const achievements = [
    { title: 'First Responder', description: 'Complete 5 emergency scenarios', icon: '🚨', unlocked: true },
    { title: 'Safety Expert', description: 'Score 100% on 10 quizzes', icon: '🎯', unlocked: true },
    { title: 'Team Leader', description: 'Lead 3 group simulations', icon: '👥', unlocked: false },
    { title: 'Disaster Master', description: 'Complete all scenario types', icon: '🏆', unlocked: false }
  ];

  return (
    <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-teal-100">
      <div className="flex items-center mb-6">
        <div className="w-14 h-14 bg-gradient-to-r from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
          <Trophy className="h-7 w-7 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-900">Gamified Learning</h3>
          <p className="text-slate-600">Engaging education through rewards</p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-6 bg-white/50 p-1 rounded-xl">
        {[
          { id: 'quizzes', label: 'Quizzes', icon: Target },
          { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
          { id: 'achievements', label: 'Achievements', icon: Award }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-all duration-300 ${
              activeTab === tab.id
                ? 'bg-white text-teal-600 shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <tab.icon className="w-4 h-4 mr-2" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="min-h-[300px]">
        {activeTab === 'quizzes' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-bold text-slate-900">Daily Challenge</h4>
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-yellow-500" />
                  <span className="text-sm font-medium text-slate-600">+100 XP</span>
                </div>
              </div>
              <p className="text-slate-600 mb-4">
                Test your knowledge about earthquake safety procedures
              </p>
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-500">
                  <span>Progress: 3/5 questions</span>
                  <div className="w-32 h-2 bg-slate-200 rounded-full mt-1">
                    <div className="w-3/5 h-2 bg-gradient-to-r from-teal-500 to-teal-600 rounded-full"></div>
                  </div>
                </div>
                <button className="bg-gradient-to-r from-teal-600 to-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-300">
                  Continue
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white/70 rounded-xl p-4 border border-slate-200">
                <h5 className="font-semibold text-slate-900 mb-2">Fire Safety Quiz</h5>
                <p className="text-sm text-slate-600 mb-3">15 questions • 10 min</p>
                <button className="w-full bg-orange-100 text-orange-700 py-2 rounded-lg font-medium hover:bg-orange-200 transition-colors duration-200">
                  Start Quiz
                </button>
              </div>
              <div className="bg-white/70 rounded-xl p-4 border border-slate-200">
                <h5 className="font-semibold text-slate-900 mb-2">Flood Response</h5>
                <p className="text-sm text-slate-600 mb-3">12 questions • 8 min</p>
                <button className="w-full bg-blue-100 text-blue-700 py-2 rounded-lg font-medium hover:bg-blue-200 transition-colors duration-200">
                  Start Quiz
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'leaderboard' && (
          <div className="space-y-3">
            {leaderboard.map((user, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-4 rounded-xl transition-all duration-300 ${
                  user.name === 'You'
                    ? 'bg-gradient-to-r from-teal-100 to-blue-100 border-2 border-teal-300'
                    : 'bg-white/70 hover:bg-white hover:shadow-md'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                    index === 0 ? 'bg-yellow-100 text-yellow-700' :
                    index === 1 ? 'bg-gray-100 text-gray-700' :
                    index === 2 ? 'bg-orange-100 text-orange-700' :
                    'bg-slate-100 text-slate-700'
                  }`}>
                    {index + 1}
                  </div>
                  <span className="text-2xl">{user.avatar}</span>
                  <div>
                    <p className="font-semibold text-slate-900">{user.name}</p>
                    <p className="text-sm text-slate-600">Level {user.level}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900">{user.score.toLocaleString()}</p>
                  <p className="text-sm text-slate-600">XP</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'achievements' && (
          <div className="grid md:grid-cols-2 gap-4">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                  achievement.unlocked
                    ? 'bg-white border-teal-200 shadow-md'
                    : 'bg-slate-50 border-slate-200 opacity-60'
                }`}
              >
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-2xl">{achievement.icon}</span>
                  <h5 className="font-semibold text-slate-900">{achievement.title}</h5>
                  {achievement.unlocked && (
                    <Zap className="w-4 h-4 text-teal-600" />
                  )}
                </div>
                <p className="text-sm text-slate-600">{achievement.description}</p>
                {achievement.unlocked && (
                  <div className="mt-2 text-xs text-teal-600 font-medium">
                    ✓ Unlocked
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GamifiedLearning;