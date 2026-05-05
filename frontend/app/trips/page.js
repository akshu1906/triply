'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiArrowLeft, FiPlus, FiEdit2, FiTrash2, FiUsers, FiDollarSign, FiMapPin } from 'react-icons/fi';
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export default function TripsPage() {
  const [trips, setTrips] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    destination: '',
    startDate: '',
    endDate: '',
    budget: 0,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(`${API_BASE_URL}/trips`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTrips([res.data, ...trips]);
      setFormData({ title: '', destination: '', startDate: '', endDate: '', budget: 0 });
      setShowCreateForm(false);
    } catch (err) {
      console.error('Error creating trip:', err);
      alert('Please login to create a trip');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2 mb-4 hover:opacity-80">
            <FiArrowLeft /> Back
          </Link>
          <h1 className="text-4xl font-bold">My Trip Boards</h1>
          <p className="mt-2 opacity-90">Create shared trip boards and plan with friends</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Create Trip Button */}
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="mb-8 flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors font-semibold"
        >
          <FiPlus /> Create New Board
        </button>

        {/* Create Trip Form */}
        {showCreateForm && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Create Trip Board</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Trip Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., Paris Summer 2025"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-600"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Destination</label>
                <input
                  type="text"
                  value={formData.destination}
                  onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                  placeholder="e.g., Paris, France"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-600"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Start Date</label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-600"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">End Date</label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-600"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-gray-700 font-semibold mb-2">Budget (USD)</label>
                <input
                  type="number"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  placeholder="0"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-600"
                />
              </div>

              <div className="md:col-span-2 flex gap-4">
                <button
                  type="submit"
                  className="flex-1 bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 font-semibold transition-colors"
                >
                  Create Board
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 font-semibold transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Empty State */}
        {trips.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg shadow-lg">
            <FiMapPin size={64} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No Trip Boards Yet</h3>
            <p className="text-gray-600 mb-6">Create your first trip board to start planning with friends!</p>
            <button
              onClick={() => setShowCreateForm(true)}
              className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 font-semibold"
            >
              Create First Board
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trips.map((trip) => (
              <div key={trip._id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all">
                {trip.coverImage && (
                  <img src={trip.coverImage} alt={trip.title} className="w-full h-48 object-cover" />
                )}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{trip.title}</h3>
                  <div className="flex items-center gap-2 text-gray-600 mb-3">
                    <FiMapPin size={16} />
                    {trip.destination}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 mb-3">
                    <FiDollarSign size={16} />
                    ${trip.budget?.total || 0}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 mb-6">
                    <FiUsers size={16} />
                    {trip.collaborators?.length || 0} collaborators
                  </div>

                  <div className="flex gap-2">
                    <Link
                      href={`/trips/${trip._id}`}
                      className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 text-center font-semibold transition-colors"
                    >
                      View
                    </Link>
                    <button className="flex-1 border-2 border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50 font-semibold transition-colors">
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
