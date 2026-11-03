import React, { useState } from 'react';
import { Search, ArrowRight, AlertCircle, X, ExternalLink, ShieldCheck, Zap, Award, Target } from 'lucide-react';
import { validateProfileUrl } from '../utils/validation';

export const ProfileInput = ({ onCalculate, loading, error, setError, onReset, hasResults, initialUrl = '' }) => {
  const [url, setUrl] = useState(() => initialUrl || localStorage.getItem('arcade_profile_url') || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (setError) setError('');

    const trimmed = url.trim();
    if (!trimmed) {
      if (setError) setError('Please enter your Google Cloud Skills Boost public profile URL');
      return;
    }

    const validation = validateProfileUrl(trimmed);
    if (!validation.isValid) {
      if (setError) setError(validation.errorMessage);
      return;
    }

    localStorage.setItem('arcade_profile_url', trimmed);
    if (onCalculate) {
      onCalculate(trimmed);
    }
  };

  const handleClear = () => {
    setUrl('');
    localStorage.removeItem('arcade_profile_url');
    if (setError) setError('');
    if (onReset) onReset();
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-4 text-left">
      <div className="bg-[#111A2E] border border-[#1E2A44] rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
        {/* Glow ambient background effect */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#4285F4]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[#34A853]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Card Header */}
        <div className="flex items-center gap-3 border-b border-[#1E2A44] pb-4">
          <div className="p-2.5 rounded-xl bg-[#4285F4]/10 text-[#4285F4] border border-[#4285F4]/20">
            <Target className="w-5 h-5 text-[#4285F4]" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#E6EAF2]">
              Enter Your Google Cloud Skills Boost Profile
            </h2>
            <p className="text-xs text-[#94A3B8]">
              Instant Arcade points calculation, skill badges parsing & milestone progress
            </p>
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#E6EAF2]">
              Cloud Skills Boost Public Profile URL
            </label>
            <div className="relative flex items-center">
              <Search className="absolute left-4 w-5 h-5 text-[#4285F4] shrink-0" />
              <input
                type="text"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  if (error && setError) setError('');
                }}
                placeholder="https://www.skills.google/public_profiles/... or mock"
                className="w-full pl-12 pr-12 py-3.5 bg-[#0B1220] border border-[#1E2A44] rounded-xl text-xs sm:text-sm font-semibold text-[#E6EAF2] placeholder:text-[#94A3B8] outline-none focus:border-[#4285F4] transition-colors"
                disabled={loading}
              />
              {url && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="absolute right-3.5 p-1 rounded-lg text-[#94A3B8] hover:text-[#E6EAF2] hover:bg-[#1E2A44] transition-colors"
                  title="Clear input"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <p className="text-[11px] text-[#94A3B8] leading-relaxed pt-0.5">
              Make sure your Google Cloud Skills profile is set to <strong>Public</strong> and contains your earned badges for accurate arcade points calculation.
            </p>
          </div>

          {/* Quick link to Skills Boost profile paths */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <a
              href="https://www.skills.google/profile/paths"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4285F4] hover:text-blue-400 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Know your public profile link</span>
            </a>

            <div className="flex items-center gap-2">
              {hasResults && onReset && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="py-3 px-4 rounded-xl border border-[#1E2A44] text-[#94A3B8] hover:bg-[#0B1220] hover:text-[#E6EAF2] font-bold text-xs transition-colors"
                >
                  Reset
                </button>
              )}

              <button
                type="submit"
                disabled={loading}
                className="py-3.5 px-6 rounded-xl bg-[#4285F4] hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-[#4285F4]/20 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Calculating Points...</span>
                  </>
                ) : (
                  <>
                    <span>Calculate Arcade Points</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </form>

        {/* Feature Checkpoints Row */}
        <div className="pt-4 border-t border-[#1E2A44] grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-[#94A3B8] font-medium">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#34A853] shrink-0" />
            <span>Fast & accurate arcade points calculation</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#4285F4] shrink-0" />
            <span>Detailed skill badge & game badge tracking</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#FBBC04] shrink-0" />
            <span>Facilitator milestone & bonus calculation</span>
          </div>
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-[#34A853] shrink-0" />
            <span>Swag tiers progression: Trooper to Legend</span>
          </div>
        </div>
      </div>

      {/* User-friendly Error Display */}
      {error && (
        <div className="p-4 bg-[#EA4335]/10 border border-[#EA4335]/30 rounded-xl text-[#EA4335] text-xs font-semibold space-y-1">
          <div className="flex items-center gap-2 font-bold text-[#EA4335]">
            <AlertCircle className="w-4 h-4 shrink-0 text-[#EA4335]" />
            <span>Profile Evaluation Notice</span>
          </div>
          <p className="pl-6 text-[11px] opacity-90 leading-relaxed">
            {error}
          </p>
        </div>
      )}
    </div>
  );
};

export default ProfileInput;
