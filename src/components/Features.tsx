import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Zap, Users, BookOpen, Target, MessageCircle, BarChart3, Brain } from 'lucide-react';

const Features = () => {
  const features = [
    {
      title: "Virtual Drills",
      description: "Immersive VR disaster simulation training",
      icon: Shield,
      link: "/drills",
      color: "from-blue-500 to-blue-600",
      hoverColor: "hover:text-blue-600"
    },
    {
      title: "Gamified Learning",
      description: "Learn through engaging games and challenges",
      icon: Target,
      link: "/learning",
      color: "from-purple-500 to-purple-600",
      hoverColor: "hover:text-purple-600"
    },
    {
      title: "AI Voice Agent",
      description: "Voice-activated emergency response system",
      icon: Zap,
      link: "/voice",
      color: "from-teal-500 to-teal-600",
      hoverColor: "hover:text-teal-600"
    },
    {
      title: "Post-Disaster Reflection",
      description: "Learn from past experiences and improve",
      icon: Brain,
      link: "/reflection",
      color: "from-indigo-500 to-indigo-600",
      hoverColor: "hover:text-indigo-600"
    },
    {
      title: "Myth Busting",
      description: "Separate fact from fiction in disaster prep",
      icon: BookOpen,
      link: "/myths",
      color: "from-yellow-500 to-orange-500",
      hoverColor: "hover:text-orange-600"
    },
    {
      title: "Interactive Education",
      description: "Engaging educational content and modules",
      icon: Users,
      link: "/education",
      color: "from-green-500 to-green-600",
      hoverColor: "hover:text-green-600"
    },
    {
      title: "Emergency Communication",
      description: "Real-time alerts and communication tools",
      icon: MessageCircle,
      link: "/emergency",
      color: "from-red-500 to-red-600",
      hoverColor: "hover:text-red-600"
    },
    {
      title: "Admin Dashboard",
      description: "Manage and monitor preparedness activities",
      icon: BarChart3,
      link: "/admin",
      color: "from-slate-500 to-slate-600",
      hoverColor: "hover:text-slate-600"
    }
  ];

  return (
    <section id="features" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            Platform <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Features</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive disaster preparedness tools designed to save lives through 
            innovative technology and community engagement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <Link
              key={feature.title}
              to={feature.link}
              className="group bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-8 hover:shadow-2xl hover:scale-105 transition-all duration-300 hover:border-blue-200"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className={`text-2xl font-bold text-slate-900 mb-4 group-hover:${feature.hoverColor} transition-colors duration-300`}>
                {feature.title}
              </h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {feature.description}
              </p>
              <div className="flex items-center text-blue-600 font-semibold group-hover:text-blue-700 transition-colors duration-300">
                Learn More
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-50 to-teal-50 border border-blue-200 rounded-full text-slate-700 font-medium mb-6">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-3 animate-pulse"></span>
            All features work seamlessly together
          </div>
          <h3 className="text-3xl font-bold text-slate-900 mb-4">
            Ready to Transform Emergency Preparedness?
          </h3>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
            Join the revolution in disaster preparedness with ResQ's comprehensive platform.
          </p>
          <Link 
            to="/about"
            className="inline-flex items-center bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white px-10 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl text-lg"
          >
            Start Your Journey
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Features;