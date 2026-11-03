import React, { useState } from 'react';
import { Search, Flame, ExternalLink, Award, Gamepad2, Sparkles, ChevronDown } from 'lucide-react';

export const IncompleteBadges = ({ earnedBadges = [] }) => {
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');
  const [showAll, setShowAll] = useState(false);

  // Recommended active Arcade badges catalog
  const catalog = [
    {
      id: 'g-arch-1',
      title: 'Level 1: Cloud Architecture Game',
      type: 'Game',
      month: 'Active Game',
      points: 1,
      link: 'https://www.cloudskillsboost.google/games'
    },
    {
      id: 'g-data-2',
      title: 'Level 2: Cloud Data & Analytics Game',
      type: 'Game',
      month: 'Active Game',
      points: 1,
      link: 'https://www.cloudskillsboost.google/games'
    },
    {
      id: 'trivia-jul',
      title: 'Arcade Trivia: Cloud Fundamentals & GenAI',
      type: 'Trivia',
      month: 'Trivia Week',
      points: 1,
      link: 'https://www.cloudskillsboost.google/games'
    },
    {
      id: 'trivia-aug',
      title: 'Arcade Trivia: Infrastructure & DevOps',
      type: 'Trivia',
      month: 'Trivia Week',
      points: 1,
      link: 'https://www.cloudskillsboost.google/games'
    },
    {
      id: 'sk-res',
      title: 'Create and Manage Cloud Resources',
      type: 'Skill',
      month: 'Skill Badge',
      points: 0.5,
      link: 'https://www.cloudskillsboost.google/course_templates/653'
    },
    {
      id: 'sk-infra',
      title: 'Perform Foundational Infrastructure Tasks in Google Cloud',
      type: 'Skill',
      month: 'Skill Badge',
      points: 0.5,
      link: 'https://www.cloudskillsboost.google/course_templates/654'
    },
    {
      id: 'sk-net',
      title: 'Build and Secure Networks in Google Cloud',
      type: 'Skill',
      month: 'Skill Badge',
      points: 0.5,
      link: 'https://www.cloudskillsboost.google/course_templates/352'
    },
    {
      id: 'sk-data',
      title: 'Automate Data Tasks on Google Cloud',
      type: 'Skill',
      month: 'Skill Badge',
      points: 0.5,
      link: 'https://www.cloudskillsboost.google/course_templates/655'
    },
    {
      id: 'sk-app',
      title: 'Deploy and Manage Cloud Applications',
      type: 'Skill',
      month: 'Skill Badge',
      points: 0.5,
      link: 'https://www.cloudskillsboost.google/course_templates/656'
    },
    {
      id: 'sk-ai',
      title: 'Prompt Engineering with Vertex AI',
      type: 'Skill',
      month: 'Skill Badge',
      points: 0.5,
      link: 'https://www.cloudskillsboost.google/course_templates/657'
    },
    {
      id: 'speed-k8s',
      title: 'Speed Run: Kubernetes Cluster Mastery',
      type: 'Game',
      month: 'Speed Run',
      points: 1,
      link: 'https://www.cloudskillsboost.google/games'
    },
    {
      id: 'basecamp-cloud',
      title: 'Arcade Basecamp: Cloud Security Foundations',
      type: 'Game',
      month: 'Basecamp',
      points: 1,
      link: 'https://www.cloudskillsboost.google/games'
    }
  ];

  // Filter out badges already earned by the user
  const earnedTitlesLower = new Set(earnedBadges.map(b => (b.title || '').toLowerCase().trim()));
  const unearned = catalog.filter(item => !earnedTitlesLower.has(item.title.toLowerCase().trim()));

  const counts = {
    All: unearned.length,
    Game: unearned.filter(b => b.type === 'Game').length,
    Skill: unearned.filter(b => b.type === 'Skill').length,
    Trivia: unearned.filter(b => b.type === 'Trivia').length
  };

  const filtered = unearned.filter(item => {
    const matchesTab = activeTab === 'All' || item.type === activeTab;
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const displayedBadges = showAll ? filtered : filtered.slice(0, 6);

  return (
    <div className="app-card p-6 sm:p-8 space-y-6 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1E2A44] pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#FBBC04]" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#FBBC04]">
              Earn More Points
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-black text-[#E6EAF2]">
            Recommended Arcade Badges to Complete
          </h2>
          <p className="text-xs text-[#94A3B8]">
            Browse available challenge games, trivia, and skill badges to accelerate your swag tier standings.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#0B1220] border border-[#1E2A44]">
          {['All', 'Game', 'Skill', 'Trivia'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === tab
                  ? 'bg-[#4285F4] text-white shadow-sm'
                  : 'text-[#94A3B8] hover:text-[#E6EAF2] hover:bg-[#1E2A44]'
              }`}
            >
              <span>{tab === 'Skill' ? 'Skills' : tab}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                activeTab === tab ? 'bg-white/20 text-white' : 'bg-[#1E2A44] text-[#94A3B8]'
              }`}>
                {counts[tab]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#94A3B8]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search badges by title..."
          className="w-full pl-10 pr-4 py-2.5 bg-[#0B1220] border border-[#1E2A44] rounded-xl text-xs font-semibold text-[#E6EAF2] placeholder:text-[#94A3B8] outline-none focus:border-[#4285F4] transition-colors"
        />
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {displayedBadges.map((badge) => {
          const isSkill = badge.type === 'Skill';
          const isTrivia = badge.type === 'Trivia';

          return (
            <div
              key={badge.id}
              className="p-4 rounded-xl bg-[#0B1220] border border-[#1E2A44] space-y-3 flex flex-col justify-between hover:border-[#4285F4]/40 transition-all group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px] font-bold">
                  <span
                    className={`px-2 py-0.5 rounded-md border font-mono uppercase tracking-wider ${
                      isSkill
                        ? 'text-[#4285F4] bg-[#4285F4]/10 border-[#4285F4]/20'
                        : isTrivia
                        ? 'text-[#A855F7] bg-[#A855F7]/10 border-[#A855F7]/20'
                        : 'text-[#FBBC04] bg-[#FBBC04]/10 border-[#FBBC04]/20'
                    }`}
                  >
                    {badge.type === 'Skill' ? 'Skill Badge' : badge.type}
                  </span>
                  <span className="text-[#94A3B8] font-medium">{badge.month}</span>
                </div>

                <h3 className="text-xs sm:text-sm font-bold text-[#E6EAF2] group-hover:text-[#4285F4] transition-colors line-clamp-2">
                  {badge.title}
                </h3>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#1E2A44]">
                <div className="inline-flex items-center gap-1 text-xs font-bold text-[#FBBC04]">
                  <Flame className="w-3.5 h-3.5 fill-[#FBBC04]" />
                  <span>+{badge.points} {badge.points === 1 ? 'Point' : 'Points'}</span>
                </div>

                <a
                  href={badge.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#4285F4]/10 hover:bg-[#4285F4] text-[#4285F4] hover:text-white border border-[#4285F4]/20 text-[11px] font-bold transition-all"
                >
                  <span>Start Challenge</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {displayedBadges.length === 0 && (
        <div className="text-center py-8 text-[#94A3B8] text-xs">
          No incomplete badges found matching your search.
        </div>
      )}

      {/* Show More / Show Less Toggle */}
      {filtered.length > 6 && (
        <div className="text-center pt-2">
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#1E2A44] bg-[#0B1220] hover:bg-[#1E2A44] text-[#E6EAF2] text-xs font-bold transition-colors"
          >
            <span>{showAll ? 'Show Less' : `Show More (${filtered.length - 6} more)`}</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAll ? 'rotate-180' : ''}`} />
          </button>
        </div>
      )}
    </div>
  );
};

export default IncompleteBadges;
