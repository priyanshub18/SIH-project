import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Heart, 
  Award, 
  Globe, 
  Shield, 
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  Linkedin,
  Twitter,
  User,
  Lightbulb,
  Handshake,
  Building,
  Eye,
  Brain
} from 'lucide-react';

const About = () => {

  const team = [
    {
      name: 'Dr. Sarah Chen',
      role: 'CEO & Co-Founder',
      bio: 'Former emergency management director with 15+ years experience in disaster response and community resilience.',
      image: '/team/sarah-chen.jpg',
      linkedin: 'https://linkedin.com/in/sarahchen',
      twitter: 'https://twitter.com/sarahchen'
    },
    {
      name: 'Michael Rodriguez',
      role: 'CTO & Co-Founder',
      bio: 'AI and VR expert with previous experience at leading tech companies, specializing in emergency response systems.',
      image: '/team/michael-rodriguez.jpg',
      linkedin: 'https://linkedin.com/in/michaelrodriguez',
      twitter: 'https://twitter.com/michaelrod'
    },
    {
      name: 'Dr. Lisa Park',
      role: 'Head of Learning',
      bio: 'Educational psychologist and disaster preparedness expert, designing our adaptive learning systems.',
      image: '/team/lisa-park.jpg',
      linkedin: 'https://linkedin.com/in/lisapark',
      twitter: 'https://twitter.com/lisapark'
    },
    {
      name: 'James Wilson',
      role: 'Head of Community',
      bio: 'Community engagement specialist with experience building resilient neighborhoods and emergency networks.',
      image: '/team/james-wilson.jpg',
      linkedin: 'https://linkedin.com/in/jameswilson',
      twitter: 'https://twitter.com/jameswilson'
    }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Community First',
      description: 'We believe that strong communities are the foundation of effective disaster preparedness and response.'
    },
    {
      icon: Shield,
      title: 'Safety & Security',
      description: 'Every feature we build prioritizes the safety and security of our users and their communities.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We continuously push the boundaries of technology to create better emergency response solutions.'
    },
    {
      icon: Handshake,
      title: 'Collaboration',
      description: 'We work closely with emergency responders, communities, and experts to ensure our solutions are effective.'
    }
  ];

  const timeline = [
    {
      year: '2020',
      title: 'Company Founded',
      description: 'Started with a vision to revolutionize disaster preparedness through technology.',
      icon: Building
    },
    {
      year: '2021',
      title: 'First VR Prototype',
      description: 'Developed our first virtual reality disaster simulation system.',
      icon: Eye
    },
    {
      year: '2022',
      title: 'AI Integration',
      description: 'Integrated AI-powered emergency response assistance into our platform.',
      icon: Brain
    },
    {
      year: '2023',
      title: 'Community Launch',
      description: 'Launched community networking features and mobile applications.',
      icon: Users
    },
    {
      year: '2024',
      title: 'Global Expansion',
      description: 'Expanded to serve communities in 50+ countries worldwide.',
      icon: Globe
    },
    {
      year: '2025',
      title: 'Hackathon Winner',
      description: 'Won Smart India Hackathon 2025 with our comprehensive platform.',
      icon: Award
    }
  ];

  const stats = [
    { number: '50+', label: 'Countries Served' },
    { number: '100K+', label: 'Lives Protected' },
    { number: '500+', label: 'Communities' },
    { number: '98%', label: 'Success Rate' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-teal-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-8">
              About <span className="bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">ResQ</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto mb-12">
              We're on a mission to revolutionize disaster preparedness through innovative technology and community collaboration.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-slate-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Our <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Mission</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              To empower individuals and communities with the knowledge, tools, and technology needed to prepare for, respond to, and recover from disasters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center mb-6">
                  {React.createElement(value.icon, { className: "h-8 w-8 text-white" })}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{value.title}</h3>
                <p className="text-slate-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Meet Our <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Team</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              A diverse group of experts passionate about making communities safer and more resilient.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <User className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-semibold mb-4">{member.role}</p>
                <p className="text-slate-600 text-sm mb-6">{member.bio}</p>
                <div className="flex justify-center space-x-4">
                  <a href={member.linkedin} className="text-slate-400 hover:text-blue-600 transition-colors">
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a href={member.twitter} className="text-slate-400 hover:text-blue-600 transition-colors">
                    <Twitter className="h-5 w-5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Our <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Journey</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              From a small startup to a global platform, here's how we've grown and evolved.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-teal-500"></div>
            <div className="space-y-12">
              {timeline.map((event, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className="w-1/2 px-8">
                    <div className={`bg-white rounded-2xl p-8 shadow-lg ${index % 2 === 0 ? 'ml-auto' : 'mr-auto'}`}>
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full flex items-center justify-center mr-4">
                          {React.createElement(event.icon, { className: "h-6 w-6 text-white" })}
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-blue-600">{event.year}</div>
                          <h3 className="text-xl font-bold text-slate-900">{event.title}</h3>
                        </div>
                      </div>
                      <p className="text-slate-600">{event.description}</p>
                    </div>
                  </div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Get In <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Touch</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Have questions about our platform or want to learn more? We'd love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Phone className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Phone</h3>
              <p className="text-slate-600">+1 (555) 123-4567</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Mail className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Email</h3>
              <p className="text-slate-600">hello@resqplatform.com</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Office</h3>
              <p className="text-slate-600">San Francisco, CA</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/contact"
              className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center justify-center mx-auto w-fit"
            >
              <MessageCircle className="mr-3 h-6 w-6" />
              Contact Us
            </Link>
          </div>
      </div>
      </section>
    </div>
  );
};

export default About;