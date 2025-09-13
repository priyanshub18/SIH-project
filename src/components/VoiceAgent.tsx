import React, { useState } from 'react';
import { Mic, MicOff, Phone, AlertTriangle, CheckCircle, Waves } from 'lucide-react';

const VoiceAgent = () => {
  const [isListening, setIsListening] = useState(false);
  const [emergencyStatus, setEmergencyStatus] = useState('standby'); // standby, triggered, calling, connected

  const triggerPhrases = [
    { phrase: '"Help Me"', description: 'General emergency assistance' },
    { phrase: '"Fire Emergency"', description: 'Fire-related incidents' },
    { phrase: '"Medical Emergency"', description: 'Health-related emergencies' },
    { phrase: '"Natural Disaster"', description: 'Weather/geological events' }
  ];

  const handleVoiceToggle = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // Simulate voice recognition
      setTimeout(() => {
        setEmergencyStatus('triggered');
        setTimeout(() => {
          setEmergencyStatus('calling');
          setTimeout(() => {
            setEmergencyStatus('connected');
            setTimeout(() => {
              setEmergencyStatus('standby');
              setIsListening(false);
            }, 3000);
          }, 2000);
        }, 1500);
      }, 2000);
    }
  };

  const getStatusColor = () => {
    switch (emergencyStatus) {
      case 'triggered': return 'from-yellow-500 to-orange-500';
      case 'calling': return 'from-orange-500 to-red-500';
      case 'connected': return 'from-green-500 to-teal-500';
      default: return 'from-purple-500 to-purple-600';
    }
  };

  const getStatusText = () => {
    switch (emergencyStatus) {
      case 'triggered': return 'Emergency Detected';
      case 'calling': return 'Connecting to Emergency Services';
      case 'connected': return 'Connected - Help is on the way';
      default: return 'Voice Agent Ready';
    }
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-slate-50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-purple-100">
      <div className="flex items-center mb-6">
        <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
          <Mic className="h-7 w-7 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-900">Voice Emergency Agent</h3>
          <p className="text-slate-600">Hands-free emergency activation</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Voice Control Interface */}
        <div className="text-center">
          <div className="relative mb-6">
            <div className={`w-32 h-32 mx-auto rounded-full bg-gradient-to-r ${getStatusColor()} flex items-center justify-center shadow-2xl transition-all duration-500 ${
              isListening ? 'scale-110 animate-pulse' : ''
            }`}>
              {isListening ? (
                emergencyStatus === 'standby' ? (
                  <Waves className="h-12 w-12 text-white animate-pulse" />
                ) : emergencyStatus === 'triggered' ? (
                  <AlertTriangle className="h-12 w-12 text-white" />
                ) : emergencyStatus === 'calling' ? (
                  <Phone className="h-12 w-12 text-white animate-bounce" />
                ) : (
                  <CheckCircle className="h-12 w-12 text-white" />
                )
              ) : (
                <MicOff className="h-12 w-12 text-white" />
              )}
            </div>
            
            {isListening && (
              <div className="absolute inset-0 w-32 h-32 mx-auto rounded-full border-4 border-purple-300 animate-ping"></div>
            )}
          </div>

          <h4 className="text-xl font-bold text-slate-900 mb-2">
            {getStatusText()}
          </h4>
          
          <p className="text-slate-600 mb-6">
            {isListening 
              ? 'Listening for emergency trigger phrases...' 
              : 'Tap to activate voice emergency detection'
            }
          </p>

          <button
            onClick={handleVoiceToggle}
            disabled={emergencyStatus !== 'standby'}
            className={`px-8 py-4 rounded-full font-semibold transition-all duration-300 ${
              isListening
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white hover:scale-105'
            } disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl`}
          >
            {isListening ? 'Stop Listening' : 'Start Voice Agent'}
          </button>
        </div>

        {/* Trigger Phrases */}
        <div>
          <h4 className="text-lg font-bold text-slate-900 mb-4">Emergency Trigger Phrases</h4>
          <div className="space-y-3">
            {triggerPhrases.map((trigger, index) => (
              <div
                key={index}
                className="bg-white/70 rounded-xl p-4 border border-slate-200 hover:bg-white hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-slate-900 text-lg">{trigger.phrase}</p>
                    <p className="text-sm text-slate-600">{trigger.description}</p>
                  </div>
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <Mic className="w-4 h-4 text-purple-600" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200">
            <h5 className="font-semibold text-slate-900 mb-2">How it Works</h5>
            <ul className="text-sm text-slate-600 space-y-1">
              <li>• Always listening for trigger phrases</li>
              <li>• Instant emergency service connection</li>
              <li>• GPS location automatically shared</li>
              <li>• Works even with limited mobility</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceAgent;