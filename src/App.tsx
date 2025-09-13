import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import Features from './pages/Features';
import About from './pages/About';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';
import EmergencyCommunication from './pages/EmergencyCommunication';
import GamifiedLearning from './pages/GamifiedLearning';
import InteractiveEducation from './pages/InteractiveEducation';
import MythBusting from './pages/MythBusting';
import PostDisasterReflection from './pages/PostDisasterReflection';
import VirtualDrills from './pages/VirtualDrills';
import VoiceAgent from './pages/VoiceAgent';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
        <Navigation />
        <main className="pt-16 lg:pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/features" element={<Features />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/emergency" element={<EmergencyCommunication />} />
            <Route path="/learning" element={<GamifiedLearning />} />
            <Route path="/education" element={<InteractiveEducation />} />
            <Route path="/myths" element={<MythBusting />} />
            <Route path="/reflection" element={<PostDisasterReflection />} />
            <Route path="/drills" element={<VirtualDrills />} />
            <Route path="/voice" element={<VoiceAgent />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;