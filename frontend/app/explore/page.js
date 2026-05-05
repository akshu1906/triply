'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiSearch, FiHeart, FiShare2, FiBookmark, FiCompass, FiTrendingUp, FiFilter, FiX, FiStar, FiArrowLeft, FiInstagram, FiZap } from 'react-icons/fi';
import { TOP_100_CITIES, CITY_CATEGORIES } from '../../lib/cities-data';

const SORT_OPTIONS = [
  { id: 'trending', label: '🔥 Trending' },
  { id: 'rating', label: '⭐ Top Rated' },
  { id: 'budget', label: '💸 Budget Friendly' },
  { id: 'new', label: '✨ Most Viral' },
];

export default function ExplorePage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('trending');
  const [liked, setLiked] = useState({});
  const [saved, setSaved] = useState({});
  const [expandedCity, setExpandedCity] = useState(null);
  const [visibleCount, setVisibleCount] = useState(12);

  const toggleLike = (cityName) => setLiked(prev => ({ ...prev, [cityName]: !prev[cityName] }));
  const toggleSave = (cityName) => setSaved(prev => ({ ...prev, [cityName]: !prev[cityName] }));

  const filtered = TOP_100_CITIES
    .filter(city => {
      const matchSearch = !search ||
        city.name.toLowerCase().includes(search.toLowerCase()) ||
        city.country.toLowerCase().includes(search.toLowerCase()) ||
        city.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
      const matchCat = activeCategory === 'all' || city.tags.includes(activeCategory);
      return matchSearch && matchCat;
    })
    .sort((a, b) => {
      if (sortBy === 'trending') return b.trendingScore - a.trendingScore;
      if (sortBy === 'rating') return b.genzRating - a.genzRating;
      if (sortBy === 'budget') return a.budget?.length - b.budget?.length;
      if (sortBy === 'new') return b.genzRating * (b.trending ? 1.1 : 1) - a.genzRating * (a.trending ? 1.1 : 1);
      return 0;
    });

  const visible = filtered.slice(0, visibleCount);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-[#0a0a0f]/90 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/" className="flex items-center gap-2 text-white/50 hover:text-white transition-colors">
              <FiArrowLeft size={16} />
              <span className="text-sm">Back</span>
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
                <FiCompass size={14} />
              </div>
              <span className="font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                Discover
              </span>
            </div>
            <div className="flex items-center gap-1.5 ml-auto px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              <span className="text-xs text-green-400 font-medium">{filtered.length} destinations</span>
            </div>
          </div>

          {/* Search bar */}
          <div className="relative mb-4">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
            <input
              type="text"
              placeholder="Search cities, countries, vibes..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-10 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500/50 focus:bg-white/8 transition-all"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60">
                <FiX size={14} />
              </button>
            )}
          </div>

          {/* Category pills */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {CITY_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/25'
                    : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/70 border border-white/8'
                }`}
              >
                {cat.emoji} {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sort bar */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <p className="text-sm text-white/40">
          Showing <span className="text-white font-semibold">{visible.length}</span> of <span className="text-white font-semibold">{filtered.length}</span> places
        </p>
        <div className="flex gap-2">
          {SORT_OPTIONS.map(opt => (
            <button
              key={opt.id}
              onClick={() => setSortBy(opt.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                sortBy === opt.id
                  ? 'bg-white/10 text-white border border-white/20'
                  : 'text-white/40 hover:text-white/60'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Feed */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
        {visible.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-4xl mb-4">🏜️</p>
            <p className="text-white/50 text-lg">No destinations found</p>
            <button onClick={() => { setSearch(''); setActiveCategory('all'); }} className="mt-4 text-violet-400 text-sm hover:text-violet-300">
              Clear filters
            </button>
          </div>
        ) : (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
            {visible.map((city, i) => (
              <CityCard
                key={city.name}
                city={city}
                index={i}
                liked={liked[city.name]}
                saved={saved[city.name]}
                expanded={expandedCity === city.name}
                onLike={() => toggleLike(city.name)}
                onSave={() => toggleSave(city.name)}
                onExpand={() => setExpandedCity(expandedCity === city.name ? null : city.name)}
              />
            ))}
          </div>
        )}

        {/* Load more */}
        {visibleCount < filtered.length && (
          <div className="text-center mt-12">
            <button
              onClick={() => setVisibleCount(v => v + 12)}
              className="px-8 py-3 bg-white/5 border border-white/10 text-white/70 rounded-xl hover:bg-white/10 hover:text-white hover:border-white/20 transition-all text-sm font-medium"
            >
              Load more destinations · {filtered.length - visibleCount} remaining
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function CityCard({ city, index, liked, saved, expanded, onLike, onSave, onExpand }) {
  const [likeCount] = useState(Math.floor(Math.random() * 40000) + 5000);
  const [activeReview, setActiveReview] = useState(0);

  const budgetColors = {
    '$': 'text-green-400 bg-green-400/10 border-green-400/20',
    '$$': 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
    '$$$': 'text-orange-400 bg-orange-400/10 border-orange-400/20',
    '$$$$': 'text-red-400 bg-red-400/10 border-red-400/20',
  };

  return (
    <div
      className="break-inside-avoid rounded-2xl overflow-hidden bg-[#13131a] border border-white/5 hover:border-white/10 transition-all duration-300 group"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: index % 3 === 0 ? '280px' : '220px' }}>
        <img
          src={city.image}
          alt={city.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#13131a] via-[#13131a]/20 to-transparent" />

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {city.trending && (
            <span className="flex items-center gap-1 px-2.5 py-1 bg-fuchsia-500 text-white text-xs font-bold rounded-full shadow-lg">
              🔥 Trending
            </span>
          )}
          <span className={`px-2 py-1 text-xs font-bold rounded-full border ${budgetColors[city.budget] || budgetColors['$$']}`}>
            {city.budget}
          </span>
        </div>

        {/* Gen Z Rating */}
        <div className="absolute top-3 right-3">
          <div className="flex items-center gap-1 px-2.5 py-1 bg-black/60 backdrop-blur-sm text-white text-xs font-semibold rounded-full border border-white/10">
            <FiZap size={10} className="text-amber-400" fill="currentColor" />
            {city.genzRating}
          </div>
        </div>

        {/* Platform icons */}
        <div className="absolute bottom-3 right-3 flex gap-1.5">
          <div className="w-6 h-6 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-full flex items-center justify-center">
            <FiInstagram size={10} className="text-white" />
          </div>
          <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center border border-white/20">
            <span className="text-white text-[8px] font-black">TT</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* City name + country */}
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-lg font-bold text-white leading-tight">{city.name}</h3>
            <p className="text-xs text-white/40 flex items-center gap-1 mt-0.5">
              <FiCompass size={10} />
              {city.country}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-white/30">Flight from</p>
            <p className="text-xs font-semibold text-violet-400">{city.flightFrom || '~$500'}</p>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-white/60 leading-relaxed mb-3">{city.description}</p>

        {/* Vibes */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {city.vibes.map((vibe, vi) => (
            <span key={vi} className="text-xs px-2 py-1 bg-white/5 text-white/60 rounded-lg border border-white/8">
              {vibe}
            </span>
          ))}
        </div>

        {/* Things to do preview */}
        <div className="mb-4">
          <p className="text-xs font-semibold text-white/30 uppercase tracking-wider mb-2">Top Things To Do</p>
          <div className="space-y-1.5">
            {city.thingsToDo.slice(0, expanded ? undefined : 3).map((thing, ti) => (
              <div key={ti} className="flex items-center gap-2 text-xs text-white/60">
                <span className="w-1 h-1 rounded-full bg-violet-400 flex-shrink-0" />
                {thing}
              </div>
            ))}
            {!expanded && city.thingsToDo.length > 3 && (
              <button onClick={onExpand} className="text-xs text-violet-400 hover:text-violet-300 transition-colors">
                +{city.thingsToDo.length - 3} more activities
              </button>
            )}
            {expanded && (
              <button onClick={onExpand} className="text-xs text-white/30 hover:text-white/50 transition-colors">
                Show less
              </button>
            )}
          </div>
        </div>

        {/* Reviews */}
        {city.reviews && city.reviews.length > 0 && (
          <div className="bg-white/3 rounded-xl p-3 mb-4 border border-white/5">
            <div className="flex items-center gap-1 mb-2">
              <p className="text-xs font-semibold text-white/30 uppercase tracking-wider">
                {city.reviews[activeReview].platform === 'tiktok' ? '📱 TikTok' : '📸 Instagram'} Review
              </p>
              <span className="text-xs text-white/20 ml-auto">
                ❤️ {(city.reviews[activeReview].likes / 1000).toFixed(1)}k
              </span>
            </div>
            <div className="flex items-start gap-2">
              <img
                src={city.reviews[activeReview].avatar}
                alt={city.reviews[activeReview].user}
                className="w-7 h-7 rounded-full object-cover flex-shrink-0"
              />
              <div>
                <p className="text-xs font-semibold text-white/60 mb-1">@{city.reviews[activeReview].user}</p>
                <p className="text-xs text-white/70 leading-relaxed italic">"{city.reviews[activeReview].text}"</p>
              </div>
            </div>
            {city.reviews.length > 1 && (
              <div className="flex gap-1 mt-2 justify-end">
                {city.reviews.map((_, ri) => (
                  <button
                    key={ri}
                    onClick={() => setActiveReview(ri)}
                    className={`w-1.5 h-1.5 rounded-full transition-all ${ri === activeReview ? 'bg-violet-400' : 'bg-white/20'}`}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Best season + hashtags */}
        <div className="flex items-center gap-2 text-xs text-white/30 mb-4">
          <span>🗓️ {city.bestSeason}</span>
          <span className="w-1 h-1 rounded-full bg-white/20" />
          <span className="text-violet-400/60">{city.tiktokTag}</span>
        </div>

        {/* Action row */}
        <div className="flex items-center gap-2 pt-3 border-t border-white/5">
          <button
            onClick={onLike}
            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all ${
              liked ? 'text-pink-400 bg-pink-400/10 border border-pink-400/20' : 'text-white/40 hover:text-pink-400 hover:bg-pink-400/5'
            }`}
          >
            <FiHeart size={13} fill={liked ? 'currentColor' : 'none'} />
            <span>{liked ? 'Liked' : 'Like'}</span>
          </button>

          <button
            onClick={onSave}
            className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all ${
              saved ? 'text-amber-400 bg-amber-400/10 border border-amber-400/20' : 'text-white/40 hover:text-amber-400 hover:bg-amber-400/5'
            }`}
          >
            <FiBookmark size={13} fill={saved ? 'currentColor' : 'none'} />
            <span>{saved ? 'Saved' : 'Save'}</span>
          </button>

          <button className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg text-white/40 hover:text-white/60 hover:bg-white/5 transition-all">
            <FiShare2 size={13} />
            <span>Share</span>
          </button>

          <Link
            href={`/city/${city.name.toLowerCase()}`}
            className="ml-auto flex items-center gap-1.5 text-xs px-4 py-1.5 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white rounded-lg transition-all font-semibold"
          >
            Plan trip
          </Link>
        </div>
      </div>
    </div>
  );
}
