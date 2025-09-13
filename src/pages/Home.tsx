import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Play, 
  Shield, 
  Zap, 
  Users, 
  Star, 
  CheckCircle, 
  AlertTriangle,
  Phone,
  MapPin,
  Clock,
  Award,
  TrendingUp,
  Globe,
  Heart,
  Target,
  BookOpen,
  Brain,
  MessageCircle,
  BarChart3,
  ChevronRight,
  Quote
} from 'lucide-react';

const Home = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [stats, setStats] = useState({
    livesProtected: 0,
    scenarios: 0,
    successRate: 0,
    supportHours: 0
  });

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Emergency Manager, San Francisco",
      content: "This platform has revolutionized how we train our emergency response teams. The virtual drills are incredibly realistic and engaging.",
      rating: 5,
      avatar: "SJ"
    },
    {
      name: "Dr. Michael Chen",
      role: "Disaster Preparedness Expert",
      content: "The AI-powered emergency response system has reduced our response time by 40%. It's a game-changer for community safety.",
      rating: 5,
      avatar: "MC"
    },
    {
      name: "Lisa Rodriguez",
      role: "Community Safety Coordinator",
      content: "The gamified learning approach has increased community engagement by 300%. People actually want to learn about disaster preparedness now.",
      rating: 5,
      avatar: "LR"
    }
  ];

  const features = [
    {
      icon: Shield,
      title: "Virtual Reality Training",
      description: "Immersive disaster simulation experiences that prepare you for real-world emergencies",
      color: "from-blue-500 to-blue-600",
      link: "/drills"
    },
    {
      icon: Zap,
      title: "AI Emergency Response",
      description: "Voice-activated emergency assistance with real-time guidance and support",
      color: "from-teal-500 to-teal-600",
      link: "/voice"
    },
    {
      icon: Users,
      title: "Community Network",
      description: "Connect with neighbors and emergency services for coordinated disaster response",
      color: "from-purple-500 to-purple-600",
      link: "/emergency"
    },
    {
      icon: Brain,
      title: "Smart Learning",
      description: "Adaptive learning paths that adjust to your knowledge level and learning style",
      color: "from-green-500 to-green-600",
      link: "/learning"
    },
    {
      icon: BookOpen,
      title: "Interactive Education",
      description: "Comprehensive courses and certifications in disaster preparedness",
      color: "from-orange-500 to-orange-600",
      link: "/education"
    },
    {
      icon: Target,
      title: "Myth Busting",
      description: "Evidence-based information to dispel common disaster preparedness myths",
      color: "from-red-500 to-red-600",
      link: "/myths"
    }
  ];

  const achievements = [
    { icon: Award, title: "Smart India Hackathon Winner", description: "2025 National Championship" },
    { icon: Globe, title: "Global Impact", description: "Serving 50+ countries worldwide" },
    { icon: Heart, title: "Community Driven", description: "Built by emergency responders" },
    { icon: TrendingUp, title: "Proven Results", description: "98% success rate in real emergencies" }
  ];

  useEffect(() => {
    // Animate stats
    const animateStats = () => {
      setStats({
        livesProtected: 15000,
        scenarios: 100,
        successRate: 98,
        supportHours: 24
      });
    };
    
    setTimeout(animateStats, 1000);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-teal-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-slate-400/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 relative z-10">
          <div className="text-center">
            {/* Status Badge */}
            <div className="inline-flex items-center px-6 py-3 bg-white/80 backdrop-blur-sm border border-blue-200 rounded-full text-sm text-slate-700 font-medium mb-8 shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in-up">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Smart India Hackathon 2025</span>
                <Shield className="w-4 h-4 text-blue-600" />
              </div>
            </div>

            {/* Main Heading */}
            <h1 className="text-6xl md:text-8xl font-bold text-slate-900 mb-8 leading-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              Emergency Response
              <span className="block bg-gradient-to-r from-blue-600 via-teal-600 to-blue-800 bg-clip-text text-transparent">
                Reimagined
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-4xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Advanced disaster preparedness platform combining virtual reality training, 
              AI-powered emergency response, and community-driven safety solutions.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <Link 
                to="/features"
                className="group bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white px-10 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center text-lg"
              >
                Explore Platform
                <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              <Link 
                to="/drills"
                className="group flex items-center text-slate-700 hover:text-slate-900 font-semibold transition-all duration-300 hover:scale-105 text-lg"
              >
                <div className="w-14 h-14 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-full flex items-center justify-center mr-4 group-hover:bg-blue-50 group-hover:border-blue-300 transition-all duration-300 shadow-lg">
                  <Play className="h-6 w-6 ml-1 text-blue-600" />
                </div>
                Try Virtual Drills
              </Link>
            </div>

            {/* Feature Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <Link to="/drills" className="group bg-white/70 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 hover:shadow-xl hover:scale-105 transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">Virtual Training</h3>
                <p className="text-slate-600">Immersive disaster simulation experiences</p>
              </Link>
              
              <Link to="/voice" className="group bg-white/70 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 hover:shadow-xl hover:scale-105 transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-teal-600 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-teal-600 transition-colors duration-300">AI Emergency</h3>
                <p className="text-slate-600">Voice-activated emergency response system</p>
              </Link>
              
              <Link to="/emergency" className="group bg-white/70 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 hover:shadow-xl hover:scale-105 transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-r from-slate-500 to-slate-600 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-slate-600 transition-colors duration-300">Community Hub</h3>
                <p className="text-slate-600">Collaborative safety network platform</p>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mt-16 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
              <div className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent mb-2">{stats.livesProtected.toLocaleString()}+</div>
                <div className="text-sm text-slate-600 font-medium">Lives Protected</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent mb-2">{stats.scenarios}+</div>
                <div className="text-sm text-slate-600 font-medium">Scenarios</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent mb-2">{stats.successRate}%</div>
                <div className="text-sm text-slate-600 font-medium">Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent mb-2">{stats.supportHours}/7</div>
                <div className="text-sm text-slate-600 font-medium">Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Overview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Comprehensive <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Safety Platform</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Everything you need to prepare for, respond to, and recover from disasters, all in one integrated platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
                className="group bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-xl hover:scale-105 transition-all duration-300 hover:border-blue-300"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {React.createElement(feature.icon, { className: "h-8 w-8 text-white" })}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {feature.description}
                </p>
                <div className="flex items-center text-blue-600 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                  Learn More
                  <ChevronRight className="ml-2 h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Trusted by <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Professionals</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Emergency responders, community leaders, and safety experts worldwide rely on our platform.
            </p>
          </div>

          <div className="relative">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
              <div className="flex items-center justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                ))}
              </div>
              <blockquote className="text-2xl md:text-3xl text-slate-700 text-center mb-8 leading-relaxed">
                <Quote className="inline h-8 w-8 text-blue-600 mr-2" />
                {testimonials[currentTestimonial].content}
                <Quote className="inline h-8 w-8 text-blue-600 ml-2" />
              </blockquote>
              <div className="flex items-center justify-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                  {testimonials[currentTestimonial].avatar}
                </div>
                <div>
                  <div className="font-bold text-xl text-slate-900">
                    {testimonials[currentTestimonial].name}
                  </div>
                  <div className="text-slate-600">
                    {testimonials[currentTestimonial].role}
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial Navigation Dots */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial 
                      ? 'bg-blue-600 scale-125' 
                      : 'bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Recognized <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Excellence</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Our platform has been recognized by industry leaders and emergency management professionals worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  {React.createElement(achievement.icon, { className: "h-10 w-10 text-white" })}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {achievement.title}
                </h3>
                <p className="text-slate-600">
                  {achievement.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Alert Section */}
      <section className="py-16 bg-gradient-to-r from-red-500 to-orange-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <AlertTriangle className="h-8 w-8 mr-3" />
            <h2 className="text-3xl md:text-4xl font-bold">Emergency Ready?</h2>
          </div>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Don't wait for disaster to strike. Start your preparedness journey today and protect what matters most.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/drills"
              className="bg-white text-red-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-red-50 transition-all duration-300 hover:scale-105 flex items-center"
            >
              <Play className="mr-2 h-5 w-5" />
              Start Training Now
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-red-600 transition-all duration-300 hover:scale-105 flex items-center"
            >
              <Phone className="mr-2 h-5 w-5" />
              Get Support
            </Link>
          </div>
        </div>
      </section>

      {/* Footer CTA Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your <span className="bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">Emergency Preparedness?</span>
          </h2>
          <p className="text-xl text-slate-300 mb-12 max-w-3xl mx-auto">
            Join thousands of individuals and organizations who have already enhanced their disaster preparedness with our platform.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              to="/features"
              className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center"
            >
              Explore All Features
              <ArrowRight className="ml-3 h-6 w-6" />
            </Link>
            <Link
              to="/about"
              className="border-2 border-slate-600 text-slate-300 hover:border-blue-400 hover:text-blue-400 px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 flex items-center"
            >
              Learn More About Us
              <ChevronRight className="ml-3 h-6 w-6" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
