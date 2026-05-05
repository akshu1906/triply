'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiArrowLeft, FiMail, FiLock, FiUser } from 'react-icons/fi';
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [usernameAvailable, setUsernameAvailable] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Check username availability in real-time
    if (name === 'username' && value.length >= 3) {
      checkUsername(value);
    }
  };

  const checkUsername = async (username) => {
    try {
      const res = await axios.get(`${API_BASE_URL}/auth/check-username/${username}`);
      setUsernameAvailable(res.data.available);
    } catch (err) {
      setUsernameAvailable(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!usernameAvailable) {
      setError('Username is not available');
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(`${API_BASE_URL}/auth/register`, {
        name: formData.name,
        username: formData.username,
        email: formData.email,
        password: formData.password,
      });

      localStorage.setItem('token', res.data.token);
      window.location.href = '/';
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link href="/" className="flex items-center gap-2 text-white hover:opacity-80 mb-8">
          <FiArrowLeft /> Back
        </Link>

        <div className="bg-white rounded-lg shadow-2xl p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Join Triply</h1>
          <p className="text-gray-600 mb-8">Start planning your amazing trips today</p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
              <div className="flex items-center gap-3 border-2 border-gray-300 rounded-lg px-4 py-3 focus-within:border-purple-600">
                <FiUser className="text-gray-400" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="flex-1 outline-none bg-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Username</label>
              <div className="flex items-center gap-3 border-2 border-gray-300 rounded-lg px-4 py-3 focus-within:border-purple-600">
                <FiUser className="text-gray-400" />
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="johndoe_123"
                  className="flex-1 outline-none bg-transparent"
                  required
                />
                {formData.username.length >= 3 && (
                  <span className={usernameAvailable ? 'text-green-600' : 'text-red-600'}>
                    {usernameAvailable ? '✓' : '✗'}
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-500 mt-1">3-20 characters, letters, numbers, underscores only</p>
              {usernameAvailable === false && formData.username.length >= 3 && (
                <p className="text-xs text-red-600 mt-1">Username is already taken</p>
              )}
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Email Address</label>
              <div className="flex items-center gap-3 border-2 border-gray-300 rounded-lg px-4 py-3 focus-within:border-purple-600">
                <FiMail className="text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="flex-1 outline-none bg-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Password</label>
              <div className="flex items-center gap-3 border-2 border-gray-300 rounded-lg px-4 py-3 focus-within:border-purple-600">
                <FiLock className="text-gray-400" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="flex-1 outline-none bg-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Confirm Password</label>
              <div className="flex items-center gap-3 border-2 border-gray-300 rounded-lg px-4 py-3 focus-within:border-purple-600">
                <FiLock className="text-gray-400" />
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="flex-1 outline-none bg-transparent"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 font-semibold transition-all disabled:opacity-50"
            >
              {loading ? 'Creating Account...' : 'Sign Up'}
            </button>
          </form>

          <p className="text-center text-gray-600 mt-6">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-purple-600 hover:text-purple-700 font-semibold">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
