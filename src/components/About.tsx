import React from 'react';
import { Shield, Users, Zap, Target, Award, Globe } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Shield,
      title: 'Safety First',
      description: 'Every feature prioritizes user safety and effective emergency response.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Building resilient communities through collaborative preparedness.',
      color: 'from-teal-500 to-teal-600'
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Cutting-edge technology for real-world emergency situations.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Target,
      title: 'Mission Focused',
      description: 'Dedicated to saving lives through better disaster preparedness.',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const achievements = [
    { number: '50K+', label: 'Lives Protected', icon: Shield },
    { number: '200+', label: 'Communities Served', icon: Globe },
    { number: '99.9%', label: 'System Uptime', icon: Zap },
    { number: '15+', label: 'Awards Won', icon: Award }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            About ResQ
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Revolutionizing emergency response through innovative technology, 
            comprehensive training, and community-driven safety solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h3 className="text-3xl font-bold text-slate-900 mb-6">Our Mission</h3>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              ResQ transforms disaster preparedness from reactive to proactive. We believe that 
              effective emergency response shouldn't be overwhelming or boring. Through gamified 
              learning, virtual reality training, and AI-powered emergency systems, we make 
              preparedness engaging and accessible.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Our platform addresses critical gaps in traditional emergency education by providing 
              hands-on experience, dispelling dangerous myths, and creating clear communication 
              channels during crises.
            </p>
            <div className="flex items-center space-x-4">
              <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-teal-600"></div>
              <span className="text-slate-600 font-medium">Building Safer Communities</span>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-100 to-teal-100 p-8 rounded-3xl shadow-2xl">
              <img 
                src="https://images.pexels.com/photos/6129967/pexels-photo-6129967.jpeg" 
                alt="Emergency preparedness training" 
                className="w-full h-80 object-cover rounded-2xl shadow-xl hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-2xl">
              2025
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {values.map((value, index) => (
            <div 
              key={index} 
              className="text-center group hover:scale-105 transition-all duration-300"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg hover:shadow-xl transition-all duration-300`}>
                <value.icon className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">{value.title}</h4>
              <p className="text-slate-600 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-3xl p-8 shadow-xl">
          <h3 className="text-3xl font-bold text-slate-900 text-center mb-8">Our Impact</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-teal-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <achievement.icon className="h-6 w-6 text-white" />
                </div>
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent mb-2">
                  {achievement.number}
                </div>
                <div className="text-sm text-slate-600 font-medium">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;