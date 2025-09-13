import React, { useState } from 'react';
import { MessageSquare, AlertTriangle, Users, Send, Phone, Radio } from 'lucide-react';

const EmergencyCommunication = () => {
  const [activeTab, setActiveTab] = useState('alerts');
  const [newMessage, setNewMessage] = useState('');

  const emergencyAlerts = [
    {
      type: 'severe',
      title: 'Severe Weather Warning',
      message: 'Tornado watch issued for your area. Seek shelter immediately.',
      time: '2 minutes ago',
      location: 'Downtown District',
      status: 'active'
    },
    {
      type: 'moderate',
      title: 'Flash Flood Advisory',
      message: 'Heavy rainfall may cause flooding in low-lying areas.',
      time: '15 minutes ago',
      location: 'Riverside Area',
      status: 'active'
    },
    {
      type: 'info',
      title: 'Emergency Drill Scheduled',
      message: 'Building evacuation drill tomorrow at 2:00 PM.',
      time: '1 hour ago',
      location: 'Office Complex',
      status: 'scheduled'
    }
  ];

  const communicationChannels = [
    {
      name: 'Emergency Broadcast',
      type: 'broadcast',
      participants: 15420,
      status: 'active',
      lastMessage: 'All clear - tornado warning lifted'
    },
    {
      name: 'First Responders',
      type: 'responders',
      participants: 45,
      status: 'active',
      lastMessage: 'Unit 7 responding to Elm Street'
    },
    {
      name: 'Community Safety',
      type: 'community',
      participants: 2340,
      status: 'active',
      lastMessage: 'Shelter locations updated'
    },
    {
      name: 'Family Network',
      type: 'family',
      participants: 8,
      status: 'active',
      lastMessage: 'Everyone safe at home'
    }
  ];

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'severe': return 'from-red-500 to-red-600';
      case 'moderate': return 'from-yellow-500 to-orange-500';
      case 'info': return 'from-blue-500 to-blue-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getAlertBg = (type: string) => {
    switch (type) {
      case 'severe': return 'bg-red-50 border-red-200';
      case 'moderate': return 'bg-yellow-50 border-yellow-200';
      case 'info': return 'bg-blue-50 border-blue-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="bg-gradient-to-br from-red-50 to-slate-50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-red-100">
      <div className="flex items-center mb-6">
        <div className="w-14 h-14 bg-gradient-to-r from-red-500 to-red-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
          <MessageSquare className="h-7 w-7 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-900">Emergency Communication</h3>
          <p className="text-slate-600">Real-time alerts and messaging</p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-6 bg-white/50 p-1 rounded-xl">
        {[
          { id: 'alerts', label: 'Active Alerts', icon: AlertTriangle },
          { id: 'channels', label: 'Channels', icon: Radio },
          { id: 'broadcast', label: 'Broadcast', icon: Send }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-all duration-300 ${
              activeTab === tab.id
                ? 'bg-white text-red-600 shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <tab.icon className="w-4 h-4 mr-2" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="min-h-[400px]">
        {activeTab === 'alerts' && (
          <div className="space-y-4">
            {emergencyAlerts.map((alert, index) => (
              <div
                key={index}
                className={`p-4 rounded-xl border-2 ${getAlertBg(alert.type)} hover:shadow-md transition-all duration-300`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${getAlertColor(alert.type)} animate-pulse`}></div>
                    <h4 className="font-bold text-slate-900">{alert.title}</h4>
                  </div>
                  <span className="text-xs text-slate-500">{alert.time}</span>
                </div>
                <p className="text-slate-700 mb-2">{alert.message}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    {alert.location}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    alert.status === 'active' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {alert.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'channels' && (
          <div className="space-y-3">
            {communicationChannels.map((channel, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-white/70 rounded-xl border border-slate-200 hover:bg-white hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center">
                    <Radio className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">{channel.name}</h4>
                    <p className="text-sm text-slate-600">{channel.lastMessage}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-2 mb-1">
                    <Users className="w-4 h-4 text-slate-500" />
                    <span className="text-sm font-medium text-slate-700">
                      {channel.participants.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-slate-500">{channel.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'broadcast' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h4 className="text-lg font-bold text-slate-900 mb-4">Emergency Broadcast</h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Alert Type
                  </label>
                  <select className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent">
                    <option>Severe Weather</option>
                    <option>Fire Emergency</option>
                    <option>Medical Emergency</option>
                    <option>Security Alert</option>
                    <option>General Information</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Message
                  </label>
                  <textarea
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="Enter emergency message..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Target Area
                    </label>
                    <select className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent">
                      <option>All Areas</option>
                      <option>Downtown District</option>
                      <option>Residential Zone</option>
                      <option>Industrial Area</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Priority Level
                    </label>
                    <select className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent">
                      <option>Critical</option>
                      <option>High</option>
                      <option>Medium</option>
                      <option>Low</option>
                    </select>
                  </div>
                </div>
                <button className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center">
                  <Send className="w-5 h-5 mr-2" />
                  Send Emergency Broadcast
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-xl border border-yellow-200">
              <div className="flex items-center space-x-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
                <h5 className="font-semibold text-yellow-800">Broadcast Guidelines</h5>
              </div>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li>• Keep messages clear and concise</li>
                <li>• Include specific location information</li>
                <li>• Provide actionable instructions</li>
                <li>• Use appropriate priority levels</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmergencyCommunication;