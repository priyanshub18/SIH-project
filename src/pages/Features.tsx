import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Zap, 
  Users, 
  Brain, 
  BookOpen, 
  Target, 
  Play, 
  CheckCircle, 
  ArrowRight, 
  Star, 
  BarChart3, 
  MessageCircle,
  ChevronRight,
  Download,
  Eye,
  AlertTriangle,
  Heart,
  TrendingUp,
  Settings,
  Database,
  Cloud,
  Wifi,
  MapPin,
  Phone,
  Mail,
  Calendar,
  User,
  ShieldCheck,
  Activity
} from 'lucide-react';

const Features = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      id: 'virtual-training',
      title: 'Virtual Reality Training',
      icon: Shield,
      color: 'from-blue-500 to-blue-600',
      description: 'Immersive disaster simulation experiences that prepare you for real-world emergencies',
      detailedDescription: 'Our VR training system provides realistic disaster scenarios in a safe, controlled environment. Users can practice emergency response procedures, learn evacuation routes, and experience various disaster types without real-world risks.',
      benefits: [
        'Realistic 3D environments',
        'Multiple disaster scenarios',
        'Progress tracking',
        'Team collaboration',
        'Performance analytics'
      ],
      stats: {
        scenarios: 50,
        users: 10000,
        completionRate: 94,
        satisfaction: 4.8
      }
    },
    {
      id: 'ai-emergency',
      title: 'AI Emergency Response',
      icon: Zap,
      color: 'from-teal-500 to-teal-600',
      description: 'Voice-activated emergency assistance with real-time guidance and support',
      detailedDescription: 'Our AI-powered emergency response system provides instant, intelligent assistance during crisis situations. It can understand natural language, assess situations, and provide step-by-step guidance tailored to specific emergency types.',
      benefits: [
        'Voice recognition',
        'Natural language processing',
        'Real-time guidance',
        'Multi-language support',
        'Emergency service integration'
      ],
      stats: {
        responseTime: '2.3s',
        accuracy: 98,
        languages: 12,
        uptime: 99.9
      }
    },
    {
      id: 'community-network',
      title: 'Community Network',
      icon: Users,
      color: 'from-purple-500 to-purple-600',
      description: 'Connect with neighbors and emergency services for coordinated disaster response',
      detailedDescription: 'Build a resilient community network where neighbors, local authorities, and emergency services can coordinate effectively during disasters. Share resources, communicate needs, and work together for community safety.',
      benefits: [
        'Neighbor connections',
        'Resource sharing',
        'Emergency alerts',
        'Volunteer coordination',
        'Service integration'
      ],
      stats: {
        communities: 500,
        members: 50000,
        responseTime: '15min',
        successRate: 96
      }
    },
    {
      id: 'smart-learning',
      title: 'Smart Learning',
      icon: Brain,
      color: 'from-green-500 to-green-600',
      description: 'Adaptive learning paths that adjust to your knowledge level and learning style',
      detailedDescription: 'Our intelligent learning system adapts to each user\'s knowledge level, learning pace, and preferred learning style. It provides personalized content, tracks progress, and adjusts difficulty to ensure optimal learning outcomes.',
      benefits: [
        'Adaptive algorithms',
        'Personalized content',
        'Progress tracking',
        'Learning analytics',
        'Certification system'
      ],
      stats: {
        courses: 200,
        completionRate: 87,
        avgTime: '2.5h',
        satisfaction: 4.7
      }
    },
    {
      id: 'interactive-education',
      title: 'Interactive Education',
      icon: BookOpen,
      color: 'from-orange-500 to-orange-600',
      description: 'Comprehensive courses and certifications in disaster preparedness',
      detailedDescription: 'Access a comprehensive library of interactive courses covering all aspects of disaster preparedness. From basic safety protocols to advanced emergency management, our courses are designed by industry experts.',
      benefits: [
        'Expert-designed courses',
        'Interactive content',
        'Certification programs',
        'Continuing education',
        'Industry recognition'
      ],
      stats: {
        courses: 150,
        instructors: 50,
        certifications: 25,
        completionRate: 89
      }
    },
    {
      id: 'myth-busting',
      title: 'Myth Busting',
      icon: Target,
      color: 'from-red-500 to-red-600',
      description: 'Evidence-based information to dispel common disaster preparedness myths',
      detailedDescription: 'Separate fact from fiction with our comprehensive myth-busting platform. Get evidence-based information, expert insights, and scientific data to make informed decisions about disaster preparedness.',
      benefits: [
        'Evidence-based content',
        'Expert verification',
        'Scientific sources',
        'Interactive quizzes',
        'Community discussions'
      ],
      stats: {
        myths: 100,
        accuracy: 99,
        sources: 500,
        updates: 'weekly'
      }
    }
  ];

  const comparisonData = [
    {
      feature: 'Virtual Reality Training',
      ourPlatform: 'Advanced VR with 50+ scenarios',
      competitors: 'Basic simulations (5-10 scenarios)',
      advantage: '10x more scenarios'
    },
    {
      feature: 'AI Response Time',
      ourPlatform: '2.3 seconds average',
      competitors: '15-30 seconds',
      advantage: '6x faster response'
    },
    {
      feature: 'Community Integration',
      ourPlatform: 'Real-time coordination',
      competitors: 'Basic messaging',
      advantage: 'Advanced networking'
    },
    {
      feature: 'Learning Adaptability',
      ourPlatform: 'AI-powered personalization',
      competitors: 'Static content',
      advantage: 'Dynamic learning paths'
    },
    {
      feature: 'Data Accuracy',
      ourPlatform: '99% verified information',
      competitors: '85-90% accuracy',
      advantage: 'Higher reliability'
    }
  ];

  const pricingTiers = [
    {
      name: 'Individual',
      price: '$29',
      period: '/month',
      description: 'Perfect for individuals and families',
      features: [
        'Basic VR training (10 scenarios)',
        'AI emergency assistance',
        'Community access',
        'Basic learning courses',
        'Email support'
      ],
      popular: false
    },
    {
      name: 'Professional',
      price: '$99',
      period: '/month',
      description: 'Ideal for emergency responders and professionals',
      features: [
        'Full VR training (50+ scenarios)',
        'Advanced AI features',
        'Priority support',
        'All learning courses',
        'Certification programs',
        'Analytics dashboard',
        'Team collaboration'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'For organizations and large communities',
      features: [
        'Unlimited VR scenarios',
        'Custom AI training',
        'Dedicated support',
        'Custom integrations',
        'Advanced analytics',
        'White-label options',
        'API access',
        'On-premise deployment'
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-teal-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-8">
              Powerful <span className="bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">Features</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto mb-12">
              Discover the comprehensive suite of disaster preparedness tools designed to keep you and your community safe.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                to="/drills"
                className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center"
              >
                <Play className="mr-3 h-6 w-6" />
                Try Demo
              </Link>
              <Link
                to="/contact"
                className="border-2 border-white text-white hover:bg-white hover:text-slate-900 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 flex items-center"
              >
                <MessageCircle className="mr-3 h-6 w-6" />
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Navigation */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {features.map((feature, index) => (
              <button
                key={feature.id}
                onClick={() => setActiveFeature(index)}
                className={`flex items-center px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeFeature === index
                    ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <feature.icon className="mr-3 h-5 w-5" />
                {feature.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Details */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className={`w-20 h-20 bg-gradient-to-r ${features[activeFeature].color} rounded-2xl flex items-center justify-center mb-6`}>
                {React.createElement(features[activeFeature].icon, { className: "h-10 w-10 text-white" })}
              </div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                {features[activeFeature].title}
              </h2>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                {features[activeFeature].detailedDescription}
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                {features[activeFeature].benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span className="text-slate-700">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-6">
                {Object.entries(features[activeFeature].stats).map(([key, value]) => (
                  <div key={key} className="text-center p-4 bg-slate-50 rounded-xl">
                    <div className="text-2xl font-bold text-slate-900 mb-1">{value}</div>
                    <div className="text-sm text-slate-600 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl p-8 shadow-2xl">
                <div className="aspect-video bg-slate-300 rounded-xl mb-6 flex items-center justify-center">
                  <Play className="h-16 w-16 text-slate-500" />
                </div>
                <div className="flex space-x-2">
                  <div className="w-20 h-12 bg-slate-300 rounded-lg"></div>
                  <div className="w-20 h-12 bg-slate-300 rounded-lg"></div>
                  <div className="w-20 h-12 bg-slate-300 rounded-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Why Choose <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Our Platform?</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              See how we compare to other disaster preparedness solutions in the market.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Feature</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-blue-600">Our Platform</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">Competitors</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-green-600">Advantage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {comparisonData.map((row, index) => (
                    <tr key={index} className="hover:bg-slate-50">
                      <td className="px-6 py-4 text-sm font-medium text-slate-900">{row.feature}</td>
                      <td className="px-6 py-4 text-sm text-blue-600">{row.ourPlatform}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{row.competitors}</td>
                      <td className="px-6 py-4 text-sm text-green-600 font-semibold">{row.advantage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Choose Your <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Plan</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Flexible pricing options to meet your needs, from individual users to large organizations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl shadow-xl p-8 ${
                  tier.popular ? 'ring-2 ring-blue-500 scale-105' : ''
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{tier.name}</h3>
                  <p className="text-slate-600 mb-4">{tier.description}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-5xl font-bold text-slate-900">{tier.price}</span>
                    <span className="text-slate-600 ml-2">{tier.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                      <span className="text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className={`w-full py-3 px-6 rounded-full font-semibold text-center transition-all duration-300 ${
                    tier.popular
                      ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white hover:from-blue-700 hover:to-teal-700'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Experience These Features?
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-3xl mx-auto">
            Join thousands of users who have already enhanced their disaster preparedness with our comprehensive platform.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              to="/drills"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all duration-300 hover:scale-105 flex items-center"
            >
              <Play className="mr-3 h-6 w-6" />
              Start Free Trial
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 flex items-center"
            >
              <MessageCircle className="mr-3 h-6 w-6" />
              Schedule Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;
