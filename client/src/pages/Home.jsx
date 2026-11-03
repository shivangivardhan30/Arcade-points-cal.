import React, { useState, useEffect } from 'react';
import { ProfileInput } from '../components/ProfileInput';
import { LoadingState } from '../components/LoadingState';
import { HeroSection } from '../components/HeroSection';
import { SummaryCards } from '../components/SummaryCards';
import { PointsBreakdown } from '../components/PointsBreakdown';
import { NextGoalCard } from '../components/NextGoalCard';
import { TierProgress } from '../components/TierProgress';
import { BadgeTracker } from '../components/BadgeTracker';
import { FacilitatorProgress } from '../components/FacilitatorProgress';
import { NextActions } from '../components/NextActions';
import { Timeline } from '../components/Timeline';
import { PreCalcGuide } from '../components/PreCalcGuide';
import { IncompleteBadges } from '../components/IncompleteBadges';
import { HowItWorks } from '../components/HowItWorks';
import { FAQ } from '../components/FAQ';
import { About } from '../components/About';
import { Footer } from '../components/Footer';

import { fetchProfileData } from '../services/profileService';
import { calculateArcadeMetrics } from '../services/calculatorService';
import { Cloud, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Home = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [metrics, setMetrics] = useState(null);

  // Auto-restore cached profile on mount if present
  useEffect(() => {
    try {
      const cached = localStorage.getItem('active_arcade_profile');
      if (cached) {
        const parsed = JSON.parse(cached);
        const calculated = calculateArcadeMetrics(parsed);
        if (calculated) {
          setMetrics(calculated);
        }
      }
    } catch (e) {
      console.warn('Could not load cached profile:', e);
    }
  }, []);

  const handleCalculate = async (profileUrl) => {
    setLoading(true);
    setError('');

    try {
      const profileData = await fetchProfileData(profileUrl);
      const calculatedMetrics = calculateArcadeMetrics(profileData);
      setMetrics(calculatedMetrics);
      // Persist active profile for dashboard and session continuity
      localStorage.setItem('active_arcade_profile', JSON.stringify(profileData));
    } catch (err) {
      console.error(err);
      setError(
        err.message ||
          'Unable to calculate your Arcade points. Your Google Skills Boost profile could not be read. Please make sure your profile is public and try again.'
      );
      setMetrics(null);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setMetrics(null);
    setError('');
    localStorage.removeItem('active_arcade_profile');
  };

  return (
    <div className="space-y-12">
      {/* HERO INPUT SECTION */}
      <section className="text-center py-4 sm:py-8 space-y-5 max-w-4xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#4285F4]/30 bg-[#4285F4]/10 text-[#4285F4] text-xs font-bold uppercase tracking-wider shadow-sm"
        >
          <Cloud className="w-4 h-4 text-[#4285F4]" />
          <span>Google Cloud Arcade • Points Calculator & Tools</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-black text-[#E6EAF2] tracking-tight leading-[1.15]"
        >
          GOOGLE CLOUD ARCADE <br />
          <span className="text-[#4285F4]">POINTS CALCULATOR</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-xs sm:text-sm text-[#94A3B8] max-w-2xl mx-auto font-medium leading-relaxed"
        >
          Calculate your official Google Cloud Arcade points, analyze skill badge breakdowns, track facilitator cohort milestones, and review swag rewards eligibility.
        </motion.p>

        {/* Calculator Input Box */}
        <div id="calculator" className="pt-2">
          <ProfileInput
            onCalculate={handleCalculate}
            loading={loading}
            error={error}
            setError={setError}
            onReset={handleReset}
            hasResults={!!metrics}
          />
        </div>
      </section>

      {/* LOADING STATE */}
      {loading && <LoadingState />}

      {/* CALCULATED RESULTS DASHBOARD */}
      <AnimatePresence>
        {metrics && !loading && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="space-y-10 pt-4"
          >
            {/* Top Hero Journey Banner */}
            <HeroSection
              metrics={metrics}
              onCalculateAgain={() => {
                const el = document.querySelector('#calculator');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              onReset={handleReset}
            />

            {/* 1. Summary Cards (Skill Badges, Game Badges, Bonus, Current Tier) */}
            <SummaryCards metrics={metrics} />

            {/* 2. Points Breakdown & Next Goal Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <PointsBreakdown metrics={metrics} />
              <NextGoalCard metrics={metrics} />
            </div>

            {/* 3. Tier Progress & Facilitator Progress Grid */}
            <div id="milestones" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <TierProgress metrics={metrics} />
              <FacilitatorProgress metrics={metrics} />
            </div>

            {/* 4. Earned Badges Tracker */}
            <div id="badges">
              <BadgeTracker metrics={metrics} />
            </div>

            {/* 5. Incomplete / Recommended Arcade Badges */}
            <IncompleteBadges earnedBadges={metrics.badges || []} />

            {/* 6. Actionable Next Steps & Timeline */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <NextActions metrics={metrics} />
              <Timeline metrics={metrics} />
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* PRE-CALCULATION EDUCATIONAL GUIDES (When no profile evaluated yet) */}
      {!metrics && !loading && (
        <div className="space-y-12">
          <PreCalcGuide />
          <HowItWorks />
        </div>
      )}

      {/* COMMON INFORMATION SECTIONS */}
      <FAQ />
      <About />

      {/* FOOTER */}
      <Footer />
    </div>
  );
};

export default Home;
