'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiArrowLeft, FiStar, FiMessageSquare, FiImage, FiCalendar } from 'react-icons/fi';
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export default function RecommendationPage({ params }) {
  const [recommendation, setRecommendation] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const { id } = params;

  useEffect(() => {
    fetchRecommendation();
    fetchReviews();
  }, [id]);

  const fetchRecommendation = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/recommendations/${id}`);
      setRecommendation(res.data);
    } catch (err) {
      console.error('Error fetching recommendation:', err);
    }
  };

  const fetchReviews = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/reviews/${id}`);
      setReviews(res.data.reviews || []);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching reviews:', err);
      setLoading(false);
    }
  };

  if (loading || !recommendation)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">Loading...</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="flex items-center gap-2 text-purple-600 hover:text-purple-700">
            <FiArrowLeft /> Back
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Images & Details */}
          <div className="lg:col-span-2">
            {/* Images Gallery */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
              {recommendation.images && recommendation.images.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 p-4">
                  {recommendation.images.map((img, idx) => (
                    <img
                      key={idx}
                      src={img.url}
                      alt={`${recommendation.title} ${idx + 1}`}
                      className="w-full h-64 object-cover rounded-lg"
                    />
                  ))}
                </div>
              ) : (
                <div className="w-full h-96 bg-gradient-to-br from-purple-300 to-pink-300 flex items-center justify-center">
                  <FiImage size={64} className="text-white opacity-50" />
                </div>
              )}
            </div>

            {/* Details */}
            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <h1 className="text-4xl font-bold text-gray-800 mb-4">{recommendation.title}</h1>

              <div className="flex items-center gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <FiStar className="text-yellow-400 fill-yellow-400" size={24} />
                  <span className="text-2xl font-bold text-gray-800">
                    {recommendation.rating?.toFixed(1) || 'N/A'}
                  </span>
                  <span className="text-gray-600">({recommendation.reviewCount} reviews)</span>
                </div>
                <span className="capitalize bg-purple-100 text-purple-600 px-4 py-2 rounded-lg font-semibold">
                  {recommendation.category}
                </span>
              </div>

              <p className="text-gray-600 text-lg mb-6">{recommendation.description}</p>

              {recommendation.address && (
                <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-700">
                    <strong>Address:</strong> {recommendation.address}
                  </p>
                </div>
              )}

              {recommendation.trending && (
                <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded">
                  <p className="text-red-700 font-semibold">🔥 This place is trending!</p>
                </div>
              )}
            </div>

            {/* Reviews Section */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">User Reviews ({reviews.length})</h2>

              {reviews.length > 0 ? (
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div key={review._id} className="border-b pb-6 last:border-b-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold text-gray-800">{review.user?.name || 'Anonymous'}</p>
                          <div className="flex items-center gap-2">
                            <div className="flex gap-1">
                              {[...Array(5)].map((_, i) => (
                                <FiStar
                                  key={i}
                                  size={16}
                                  className={
                                    i < review.rating
                                      ? 'text-yellow-400 fill-yellow-400'
                                      : 'text-gray-300'
                                  }
                                />
                              ))}
                            </div>
                            <span className="text-sm text-gray-500">
                              {new Date(review.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        {review.user?.profilePicture && (
                          <img
                            src={review.user.profilePicture}
                            alt={review.user.name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                        )}
                      </div>
                      <p className="text-gray-700 mt-2">{review.comment}</p>
                      {review.images && review.images.length > 0 && (
                        <div className="flex gap-2 mt-3">
                          {review.images.map((img, idx) => (
                            <img
                              key={idx}
                              src={img}
                              alt="Review"
                              className="w-20 h-20 object-cover rounded"
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600">No reviews yet. Be the first to review!</p>
              )}
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-1">
            {/* Write Review Card */}
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Share Your Experience</h3>

              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setNewReview({ ...newReview, rating: star })}
                      className={`transition-all transform hover:scale-110 ${
                        star <= newReview.rating
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-gray-300'
                      }`}
                    >
                      <FiStar size={28} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">Your Review</label>
                <textarea
                  value={newReview.comment}
                  onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                  placeholder="Share your experience..."
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-600 resize-none"
                  rows="4"
                />
              </div>

              <button className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 font-semibold transition-colors">
                Submit Review
              </button>

              <button className="w-full mt-3 border-2 border-purple-600 text-purple-600 py-2 rounded-lg hover:bg-purple-50 font-semibold transition-colors">
                Add to Trip Board
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
