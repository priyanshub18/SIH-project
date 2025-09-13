import React from 'react';
import AdminDashboard from '../components/AdminDashboard';

const AdminDashboardPage = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Admin <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Dashboard</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Manage and monitor disaster preparedness activities across your organization.
          </p>
        </div>
        <AdminDashboard />
      </div>
    </div>
  );
};

export default AdminDashboardPage;
