'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiArrowLeft, FiPlus, FiEdit2, FiTrash2, FiDollarSign, FiPieChart, FiTrendingUp } from 'react-icons/fi';
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export default function BudgetPage() {
  const [trips, setTrips] = useState([]);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [budget, setBudget] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    tripTitle: '',
    destination: '',
    startDate: '',
    endDate: '',
    dailyBudget: 0,
  });

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const res = await axios.get(`${API_BASE_URL}/trips/user/my-trips`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTrips(res.data);
    } catch (err) {
      console.error('Error fetching trips:', err);
    }
  };

  const fetchBudget = async (tripId) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${API_BASE_URL}/budget/${tripId}/summary`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBudget(res.data);
      setSelectedTrip(tripId);
    } catch (err) {
      console.error('Error fetching budget:', err);
    }
  };

  const handleGenerateItinerary = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        `${API_BASE_URL}/budget/${selectedTrip}/generate-itinerary`,
        {
          startDate: formData.startDate,
          endDate: formData.endDate,
          dailyBudget: parseFloat(formData.dailyBudget),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert('Itinerary generated successfully!');
      setShowForm(false);
      fetchBudget(selectedTrip);
    } catch (err) {
      console.error('Error generating itinerary:', err);
      alert('Error generating itinerary');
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
          <h1 className="text-4xl font-bold">Trip Budget Calculator</h1>
          <p className="mt-2 opacity-90">Smart budgeting with auto-generated itineraries</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {trips.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg shadow-lg">
            <FiDollarSign size={64} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No Trips Yet</h3>
            <p className="text-gray-600 mb-6">Create a trip board first to set up a budget</p>
            <Link
              href="/trips"
              className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 font-semibold"
            >
              Create Trip
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Trip List */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Your Trips</h2>
              <div className="space-y-2">
                {trips.map((trip) => (
                  <button
                    key={trip._id}
                    onClick={() => fetchBudget(trip._id)}
                    className={`w-full text-left p-4 rounded-lg transition-all ${
                      selectedTrip === trip._id
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                    }`}
                  >
                    <p className="font-semibold">{trip.title}</p>
                    <p className="text-sm opacity-80">{trip.destination}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Budget Details */}
            <div className="lg:col-span-2">
              {selectedTrip && budget ? (
                <div className="space-y-6">
                  {/* Summary Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg shadow-lg p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-600 text-sm">Total Budget</p>
                          <p className="text-2xl font-bold text-gray-800">${budget.totalBudget}</p>
                        </div>
                        <FiDollarSign className="text-purple-600" size={32} />
                      </div>
                    </div>

                    <div className="bg-white rounded-lg shadow-lg p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-600 text-sm">Total Spent</p>
                          <p className="text-2xl font-bold text-red-600">${budget.totalSpent}</p>
                        </div>
                        <FiTrendingUp className="text-red-600" size={32} />
                      </div>
                    </div>

                    <div className="bg-white rounded-lg shadow-lg p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-600 text-sm">Remaining</p>
                          <p className="text-2xl font-bold text-green-600">${budget.remaining}</p>
                        </div>
                        <FiPieChart className="text-green-600" size={32} />
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="bg-white rounded-lg shadow-lg p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Budget Usage</h3>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div
                        className="bg-gradient-to-r from-purple-600 to-pink-600 h-4 rounded-full transition-all"
                        style={{ width: `${Math.min(budget.percentageSpent, 100)}%` }}
                      ></div>
                    </div>
                    <p className="text-gray-600 text-sm mt-2">{budget.percentageSpent}% spent</p>
                  </div>

                  {/* Generate Itinerary Section */}
                  <div className="bg-white rounded-lg shadow-lg p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Generate Smart Itinerary</h3>

                    {!showForm ? (
                      <button
                        onClick={() => setShowForm(true)}
                        className="w-full flex items-center justify-center gap-2 bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 font-semibold transition-colors"
                      >
                        <FiPlus /> Generate Itinerary with Budget
                      </button>
                    ) : (
                      <div className="space-y-4">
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

                        <div>
                          <label className="block text-gray-700 font-semibold mb-2">Daily Budget (USD)</label>
                          <input
                            type="number"
                            value={formData.dailyBudget}
                            onChange={(e) => setFormData({ ...formData, dailyBudget: e.target.value })}
                            placeholder="e.g., 100"
                            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-600"
                          />
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={handleGenerateItinerary}
                            className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 font-semibold transition-colors"
                          >
                            Generate
                          </button>
                          <button
                            onClick={() => setShowForm(false)}
                            className="flex-1 border-2 border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50 font-semibold transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Expenses List */}
                  <div className="bg-white rounded-lg shadow-lg p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Expense Breakdown</h3>
                    {budget.expenses && budget.expenses.length > 0 ? (
                      <div className="space-y-3">
                        {budget.expenses.map((expense, idx) => (
                          <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                            <div>
                              <p className="font-semibold text-gray-800 capitalize">{expense.category}</p>
                              <p className="text-sm text-gray-600">{expense.description}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-gray-800">${expense.amount}</p>
                              <p className="text-sm text-gray-600">Spent: ${expense.spent}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-600">No expenses recorded yet</p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 bg-white rounded-lg shadow-lg">
                  <p className="text-gray-600">Select a trip to view budget details</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
