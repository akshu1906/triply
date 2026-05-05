'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { FiSearch, FiMapPin, FiCompass, FiDollarSign, FiUser, FiMenu, FiX, FiTrendingUp, FiStar, FiArrowRight } from 'react-icons/fi';
import { TOP_100_CITIES, CITY_CATEGORIES } from '../lib/cities-data';

const FEATURED_CITIES = TOP_100_CITIES.filter(c => c.trending).slice(0, 6);
const TOP_PICKS = TOP_100_CITIES.sort((a, b) => b.genzRating - a.genzRating).slice(0, 3);

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [filteredCities, setFilteredCities] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    const q = e.target.value;
    setSearchQuery(q);
    if (q.trim().length === 0) {
      setFilteredCities([]);
      setShowDropdown(false);
      return;
    }
    const results = TOP_100_CITIES.filter(city =>
      city.name.toLowerCase().includes(q.toLowerCase()) ||
      city.country.toLowerCase().includes(q.toLowerCase()) ||
      city.tags.some(tag => tag.toLowerCase().includes(q.toLowerCase()))
    ).slice(0, 8);
    setFilteredCities(results);
    setShowDropdown(true);
  };

  const handleFocus = () => {
    if (searchQuery.trim().length === 0) {
      const popular = TOP_100_CITIES.sort((a, b) => b.genzRating - a.genzRating).slice(0, 8);
      setFilteredCities(popular);
      setShowDropdown(true);
    }
  };

  const selectCity = (city) => {
    setSearchQuery(city.name);
    setShowDropdown(false);
  };

  const displayedCities = activeCategory === 'all'
    ? FEATURED_CITIES
    : TOP_100_CITIES.filter(c => c.tags.includes(activeCategory) && c.trending).slice(0, 6);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
                <FiCompass size={16} className="text-white" />
              </div>
              <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                triply
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              <Link href="/explore" className="px-4 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                Explore
              </Link>
              <Link href="/trips" className="px-4 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                My Trips
              </Link>
              <Link href="/budget" className="px-4 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                Budget
              </Link>
              <div className="w-px h-5 bg-white/10 mx-2" />
              <Link href="/auth/login" className="px-4 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                Login
              </Link>
              <Link href="/auth/signup" className="px-4 py-2 text-sm bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 rounded-lg transition-all font-medium">
                Sign Up
              </Link>
            </div>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white/70 hover:text-white">
              {isMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden pb-4 border-t border-white/5 pt-4 space-y-1">
              {['Explore', 'My Trips', 'Budget', 'Login', 'Sign Up'].map(item => (
                <Link key={item} href={`/${item.toLowerCase().replace(' ', '/')}`}
                  className="block px-3 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg">
                  {item}
                </Link>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-16 overflow-hidden">
        {/* Background gradient blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-600/15 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/60 mb-8 backdrop-blur-sm">
            <FiTrendingUp size={14} className="text-fuchsia-400" />
            <span>100+ Gen Z approved destinations</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight">
            Your next trip is
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              already trending
            </span>
          </h1>

          <p className="text-lg md:text-xl text-white/50 mb-12 max-w-2xl mx-auto">
            Discover viral TikTok destinations, plan with friends, and explore places loved by Gen Z worldwide.
          </p>

          {/* Search */}
          <div ref={searchRef} className="relative max-w-2xl mx-auto">
            <div className="relative flex items-center bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl hover:border-violet-500/50 transition-all focus-within:border-violet-500/70 focus-within:bg-white/8 shadow-2xl shadow-black/50">
              <FiSearch className="absolute left-5 text-white/30" size={20} />
              <input
                type="text"
                placeholder="Search 100+ cities, countries, or vibes..."
                value={searchQuery}
                onChange={handleSearch}
                onFocus={handleFocus}
                className="w-full pl-14 pr-32 py-5 bg-transparent text-white placeholder-white/30 focus:outline-none text-base"
              />
              <Link
                href={searchQuery ? `/city/${searchQuery.toLowerCase()}` : '/explore'}
                className="absolute right-3 flex items-center gap-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
              >
                Search <FiArrowRight size={14} />
              </Link>
            </div>

            {/* Dropdown */}
            {showDropdown && filteredCities.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-[#13131a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-black/60 z-50 backdrop-blur-xl">
                <div className="px-4 py-2 border-b border-white/5">
                  <p className="text-xs text-white/30 font-medium uppercase tracking-wider">
                    {searchQuery ? 'Results' : 'Trending picks'}
                  </p>
                </div>
                {filteredCities.map((city, i) => (
                  <Link
                    key={i}
                    href={`/city/${city.name.toLowerCase()}`}
                    onClick={() => selectCity(city)}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={city.image} alt={city.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors">{city.name}</p>
                        {city.trending && (
                          <span className="text-xs px-1.5 py-0.5 bg-fuchsia-500/20 text-fuchsia-400 rounded-full border border-fuchsia-500/20">
                            🔥 hot
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-white/40 truncate">{city.country} · {city.vibes.slice(0, 2).join(' ')}</p>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-white/30">
                      <FiStar size={10} className="text-amber-400" />
                      <span>{city.genzRating}</span>
                    </div>
                  </Link>
                ))}
                <div className="border-t border-white/5 p-3">
                  <Link href="/explore" className="flex items-center justify-center gap-2 text-sm text-violet-400 hover:text-violet-300 transition-colors py-1">
                    See all 100+ destinations <FiArrowRight size={13} />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Quick tags */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {['🏖️ Beaches', '🌃 Nightlife', '🍜 Food', '📸 Aesthetic', '💸 Budget', '🌿 Nature'].map(tag => (
              <button key={tag}
                onClick={() => { setSearchQuery(tag.split(' ')[1]); handleSearch({ target: { value: tag.split(' ')[1] } }); }}
                className="px-3 py-1.5 text-xs text-white/50 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:text-white/80 hover:border-white/20 transition-all"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Trending feed teaser */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold">🔥 Trending Right Now</h2>
            <p className="text-white/40 mt-1 text-sm">Based on TikTok & Instagram trends</p>
          </div>
          <Link href="/explore" className="flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300 transition-colors border border-violet-500/30 px-4 py-2 rounded-lg hover:border-violet-400/50">
            View all <FiArrowRight size={13} />
          </Link>
        </div>

        {/* Category filters */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          {CITY_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white'
                  : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/80 border border-white/10'
              }`}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>

        {/* City grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {(displayedCities.length > 0 ? displayedCities : FEATURED_CITIES).map((city, i) => (
            <Link
              key={i}
              href="/explore"
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer"
            >
              <img
                src={city.image}
                alt={city.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Trending badge */}
              {city.trending && (
                <div className="absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 bg-fuchsia-500/90 backdrop-blur-sm text-white text-xs font-bold rounded-full">
                  🔥 Trending
                </div>
              )}

              {/* Gen Z rating */}
              <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 bg-black/50 backdrop-blur-sm text-white text-xs font-semibold rounded-full border border-white/10">
                ⭐ {city.genzRating}
              </div>

              {/* Info */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-xl font-bold text-white">{city.name}</h3>
                <p className="text-white/60 text-sm mb-2">{city.country}</p>
                <div className="flex flex-wrap gap-1.5">
                  {city.vibes.slice(0, 3).map((vibe, vi) => (
                    <span key={vi} className="text-xs px-2 py-0.5 bg-white/10 backdrop-blur-sm text-white/80 rounded-full border border-white/10">
                      {vibe}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Discover Trending Places CTA */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-900/80 via-fuchsia-900/60 to-pink-900/80" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&fit=crop')] bg-cover bg-center opacity-20" />
          <div className="relative z-10 p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs text-white/70 mb-4">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                Live feed · Updated hourly
              </div>
              <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight">
                Discover<br />
                <span className="bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
                  Trending Places
                </span>
              </h2>
              <p className="text-white/50 max-w-md">
                Explore a live feed of the hottest destinations — with photos, real reviews, and the best things to do, curated for Gen Z.
              </p>
            </div>
            <Link
              href="/explore"
              className="flex-shrink-0 flex items-center gap-3 bg-white text-black font-bold px-8 py-4 rounded-2xl hover:bg-white/90 transition-all text-lg group"
            >
              <FiCompass size={20} />
              Explore the Feed
              <FiArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 pb-24">
        <h2 className="text-3xl font-bold text-center mb-12">Everything you need to plan your trip</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: '🗺️',
              title: 'Discover Trending Places',
              desc: 'TikTok viral spots, Pinterest-worthy views, and Gen Z approved destinations — all in one feed.',
              href: '/explore',
              cta: 'Explore Feed',
              gradient: 'from-violet-600/20 to-fuchsia-600/20',
              border: 'border-violet-500/20',
            },
            {
              icon: '📌',
              title: 'Shared Trip Board',
              desc: 'Build trip boards with your squad. Drag, drop, react, and plan in real-time like Pinterest for travel.',
              href: '/trips',
              cta: 'Create Board',
              gradient: 'from-fuchsia-600/20 to-pink-600/20',
              border: 'border-fuchsia-500/20',
            },
            {
              icon: '💸',
              title: 'Smart Budget Calculator',
              desc: 'Auto-generate itineraries with cost estimates. Split with friends, track spending, and never overspend.',
              href: '/budget',
              cta: 'Plan Budget',
              gradient: 'from-pink-600/20 to-orange-600/20',
              border: 'border-pink-500/20',
            },
          ].map((f, i) => (
            <div key={i} className={`relative p-6 rounded-2xl bg-gradient-to-br ${f.gradient} border ${f.border} hover:scale-[1.02] transition-all`}>
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-white/50 text-sm mb-6 leading-relaxed">{f.desc}</p>
              <Link href={f.href} className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white transition-colors group">
                {f.cta} <FiArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
              <FiCompass size={12} />
            </div>
            <span className="font-bold text-white/80">triply</span>
          </div>
          <div className="flex gap-6 text-sm text-white/30">
            <Link href="/explore" className="hover:text-white/60 transition-colors">Explore</Link>
            <Link href="/trips" className="hover:text-white/60 transition-colors">Trips</Link>
            <Link href="/budget" className="hover:text-white/60 transition-colors">Budget</Link>
            <a href="#" className="hover:text-white/60 transition-colors">About</a>
          </div>
          <p className="text-white/20 text-xs">© 2026 Triply. Built for Gen Z.</p>
        </div>
      </footer>
    </div>
  );
}
