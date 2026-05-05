'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiArrowLeft, FiHeart, FiShare2, FiStar, FiMapPin } from 'react-icons/fi';
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export default function CityPage({ params }) {
  const [recommendations, setRecommendations] = useState([]);
  const [filters, setFilters] = useState({ category: '' });
  const [loading, setLoading] = useState(true);
  const { city } = params;

  useEffect(() => {
    fetchRecommendations();
  }, [city, filters]);

  const fetchRecommendations = async () => {
    try {
      setLoading(true);
      const query = new URLSearchParams({
        city: city.charAt(0).toUpperCase() + city.slice(1),
        ...(filters.category && { category: filters.category }),
      });

      const res = await axios.get(`${API_BASE_URL}/recommendations?${query}`);
      setRecommendations(res.data);
    } catch (err) {
      console.error('Error fetching recommendations:', err);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['restaurant', 'attraction', 'hotel', 'activity', 'nightlife', 'shopping', 'cafe'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2 mb-4 hover:opacity-80">
            <FiArrowLeft /> Back
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold">
            {city.charAt(0).toUpperCase() + city.slice(1)}
          </h1>
          <p className="mt-2 text-lg opacity-90">Discover trending places and local favorites</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilters({ category: '' })}
              className={`px-4 py-2 rounded-lg transition-all ${
                filters.category === ''
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilters({ category: cat })}
                className={`px-4 py-2 rounded-lg transition-all capitalize ${
                  filters.category === cat
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">Loading recommendations...</p>
          </div>
        ) : recommendations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recommendations.map((rec) => (
              <Link key={rec._id} href={`/recommendation/${rec._id}`}>
                <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2 cursor-pointer">
                  <div className="relative overflow-hidden bg-gray-200 h-48">
                    {rec.images && rec.images.length > 0 ? (
                      <img
                        src={rec.images[0].url}
                        alt={rec.title}
                        className="w-full h-full object-cover hover:scale-110 transition-transform"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-purple-300 to-pink-300 flex items-center justify-center">
                        <FiMapPin size={48} className="text-white opacity-50" />
                      </div>
                    )}
                    {rec.trending && (
                      <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-lg text-sm font-semibold">
                        Trending
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <h3 className="font-bold text-lg mb-2 text-gray-800">{rec.title}</h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{rec.description}</p>

                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1">
                        <FiStar className="text-yellow-400 fill-yellow-400" />
                        <span className="font-semibold text-gray-700">
                          {rec.rating?.toFixed(1) || 'N/A'}
                        </span>
                        <span className="text-gray-500 text-sm">({rec.reviewCount} reviews)</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <span className="inline-block bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-xs font-semibold capitalize">
                        {rec.category}
                      </span>
                      {rec.viralCount > 0 && (
                        <span className="inline-block bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-xs font-semibold">
                          {rec.viralCount} Viral
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No recommendations found for this filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
