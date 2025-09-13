import React, { useState } from 'react';
import { BarChart3, Users, Activity, AlertTriangle, TrendingUp, Calendar, MapPin, Settings } from 'lucide-react';

const AdminDashboard = () => {
  const [activeView, setActiveView] = useState('overview');

  const stats = [
    { label: 'Active Users', value: '15,420', change: '+12%', icon: Users, color: 'from-blue-500 to-blue-600' },
    { label: 'Drills Completed', value: '2,847', change: '+8%', icon: Activity, color: 'from-green-500 to-green-600' },
    { label: 'Emergency Alerts', value: '23', change: '-15%', icon: AlertTriangle, color: 'from-red-500 to-red-600' },
    { label: 'Preparedness Score', value: '87%', change: '+5%', icon: TrendingUp, color: 'from-purple-500 to-purple-600' }
  ];

  const recentActivities = [
    { type: 'drill', message: 'Fire evacuation drill completed at Building A', time: '5 min ago', status: 'success' },
    { type: 'alert', message: 'Severe weather warning issued for Zone 3', time: '12 min ago', status: 'warning' },
    { type: 'training', message: '45 users completed earthquake safety module', time: '1 hour ago', status: 'info' },
    { type: 'system', message: 'Voice agent system updated successfully', time: '2 hours ago', status: 'success' }
  ];

  const upcomingEvents = [
    { title: 'Monthly Safety Drill', date: '2024-12-20', participants: 150, type: 'drill' },
    { title: 'Emergency Response Training', date: '2024-12-22', participants: 75, type: 'training' },
    { title: 'Community Safety Workshop', date: '2024-12-25', participants: 200, type: 'workshop' }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-slate-200">
      <div className="flex items-center mb-6">
        <div className="w-14 h-14 bg-gradient-to-r from-slate-700 to-slate-800 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
          <BarChart3 className="h-7 w-7 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-900">Admin Dashboard</h3>
          <p className="text-slate-600">System monitoring and management</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 mb-6 bg-white/50 p-1 rounded-xl">
        {[
          { id: 'overview', label: 'Overview', icon: BarChart3 },
          { id: 'users', label: 'Users', icon: Users },
          { id: 'events', label: 'Events', icon: Calendar },
          { id: 'settings', label: 'Settings', icon: Settings }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveView(tab.id)}
            className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-all duration-300 ${
              activeView === tab.id
                ? 'bg-white text-slate-700 shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <tab.icon className="w-4 h-4 mr-2" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="min-h-[400px]">
        {activeView === 'overview' && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="flex items-center justify-between mb-2">
                    <div className={`w-10 h-10 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}>
                      <stat.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      stat.change.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {stat.change}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-sm text-slate-600">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Recent Activities */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h4 className="text-lg font-bold text-slate-900 mb-4">Recent Activities</h4>
              <div className="space-y-3">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg">
                    <div className={`w-2 h-2 rounded-full ${
                      activity.status === 'success' ? 'bg-green-500' :
                      activity.status === 'warning' ? 'bg-yellow-500' :
                      activity.status === 'info' ? 'bg-blue-500' : 'bg-gray-500'
                    }`}></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-900">{activity.message}</p>
                      <p className="text-xs text-slate-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeView === 'users' && (
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h4 className="text-lg font-bold text-slate-900 mb-4">User Management</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-semibold text-slate-900 mb-3">User Statistics</h5>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-700">Total Registered</span>
                    <span className="font-bold text-slate-900">15,420</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-700">Active This Month</span>
                    <span className="font-bold text-slate-900">12,847</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-700">Completed Training</span>
                    <span className="font-bold text-slate-900">9,234</span>
                  </div>
                </div>
              </div>
              <div>
                <h5 className="font-semibold text-slate-900 mb-3">Regional Distribution</h5>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-700">Urban Areas</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 h-2 bg-slate-200 rounded-full">
                        <div className="w-3/4 h-2 bg-blue-500 rounded-full"></div>
                      </div>
                      <span className="text-sm font-medium">75%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-700">Coastal Areas</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 h-2 bg-slate-200 rounded-full">
                        <div className="w-1/2 h-2 bg-teal-500 rounded-full"></div>
                      </div>
                      <span className="text-sm font-medium">50%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-700">Rural Areas</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 h-2 bg-slate-200 rounded-full">
                        <div className="w-1/3 h-2 bg-green-500 rounded-full"></div>
                      </div>
                      <span className="text-sm font-medium">33%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeView === 'events' && (
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h4 className="text-lg font-bold text-slate-900 mb-4">Upcoming Events</h4>
            <div className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors duration-200">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-teal-500 rounded-xl flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-slate-900">{event.title}</h5>
                      <p className="text-sm text-slate-600">{event.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-slate-900">{event.participants} participants</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      event.type === 'drill' ? 'bg-red-100 text-red-700' :
                      event.type === 'training' ? 'bg-blue-100 text-blue-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {event.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeView === 'settings' && (
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h4 className="text-lg font-bold text-slate-900 mb-4">System Settings</h4>
            <div className="space-y-6">
              <div>
                <h5 className="font-semibold text-slate-900 mb-3">Alert Configuration</h5>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-700">Emergency Alert Radius</span>
                    <select className="px-3 py-1 border border-slate-300 rounded-lg text-sm">
                      <option>5 miles</option>
                      <option>10 miles</option>
                      <option>25 miles</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-700">Voice Agent Sensitivity</span>
                    <select className="px-3 py-1 border border-slate-300 rounded-lg text-sm">
                      <option>High</option>
                      <option>Medium</option>
                      <option>Low</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div>
                <h5 className="font-semibold text-slate-900 mb-3">System Maintenance</h5>
                <div className="grid grid-cols-2 gap-4">
                  <button className="p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors duration-200">
                    Backup Data
                  </button>
                  <button className="p-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors duration-200">
                    Update System
                  </button>
                  <button className="p-3 bg-yellow-50 text-yellow-700 rounded-lg hover:bg-yellow-100 transition-colors duration-200">
                    Clear Cache
                  </button>
                  <button className="p-3 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors duration-200">
                    Generate Report
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;