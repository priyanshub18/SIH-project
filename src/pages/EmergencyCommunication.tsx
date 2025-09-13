import EmergencyCommunication from '../components/EmergencyCommunication';

const EmergencyCommunicationPage = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Emergency <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">Communication</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay connected during emergencies with our advanced communication tools and real-time alerts.
          </p>
        </div>
        <EmergencyCommunication />
      </div>
    </div>
  );
};

export default EmergencyCommunicationPage;
