import React from 'react';
import { Globe, Clock, Layers, ShieldCheck, CheckCircle2, BookOpen, Lightbulb, Trophy } from 'lucide-react';

export const PreCalcGuide = () => {
  const infoCards = [
    {
      num: '1',
      title: 'Public Profile Activation',
      icon: Globe,
      color: 'text-[#4285F4] bg-[#4285F4]/10 border-[#4285F4]/20',
      description: (
        <>
          To calculate your Arcade points, your Google Cloud Skills Boost profile must be set to{' '}
          <strong className="text-[#E6EAF2]">Public</strong>. Open your profile settings, enable{' '}
          <strong className="text-[#E6EAF2]">Share Profile</strong>, then copy the generated profile URL and paste it above. If your profile remains private, the calculator cannot read your badges.
        </>
      )
    },
    {
      num: '2',
      title: 'Badge Sync Latency (10m - 2h)',
      icon: Clock,
      color: 'text-[#FBBC04] bg-[#FBBC04]/10 border-[#FBBC04]/20',
      description: (
        <>
          Newly completed labs may require{' '}
          <strong className="text-[#E6EAF2]">10 minutes to 2 hours</strong> before appearing on your public profile because Google Cloud Skills Boost synchronizes badge data across multiple global servers. If a badge is missing, simply wait and analyze again later.
        </>
      )
    },
    {
      num: '3',
      title: 'Duplicate Badge Filtering',
      icon: Layers,
      color: 'text-[#34A853] bg-[#34A853]/10 border-[#34A853]/20',
      description: (
        <>
          Repeating the same Game Badge, Skill Badge, Sprint, or Challenge does not award additional Arcade points.{' '}
          <strong className="text-[#E6EAF2]">Arcade Points Calculator</strong> automatically filters duplicate completions so your calculated score matches the official Arcade rules.
        </>
      )
    },
    {
      num: '4',
      title: 'Privacy & Security',
      icon: ShieldCheck,
      color: 'text-[#4285F4] bg-[#4285F4]/10 border-[#4285F4]/20',
      description: (
        <>
          <strong className="text-[#E6EAF2]">Arcade Points Calculator</strong> performs a read-only analysis of your public profile. We never request passwords, authentication tokens, or personal account information. Your profile URL remains stored only in your browser.
        </>
      )
    }
  ];

  const checklistPhases = [
    {
      phase: 'PHASE 1',
      title: 'Daily Learning Routine',
      icon: BookOpen,
      color: 'text-[#4285F4]',
      items: [
        'Check Google Cloud Skills Boost announcements and arcade game drops.',
        'Complete at least one hands-on lab or challenge daily.',
        'Verify your earned badge appears on your public profile page.'
      ]
    },
    {
      phase: 'PHASE 2',
      title: 'Weekly Strategy & Solutions',
      icon: Lightbulb,
      color: 'text-[#FBBC04]',
      items: [
        'Prioritize Arcade Games, Trivia, and Skill Badge tracks for maximum points.',
        'Watch tutorials and walkthroughs whenever you get stuck on challenge labs.',
        'Join student cloud communities to collaborate and discuss solutions.'
      ]
    },
    {
      phase: 'PHASE 3',
      title: 'Monthly Verification & Rewards',
      icon: Trophy,
      color: 'text-[#34A853]',
      items: [
        'Verify your milestone points and total score with this Arcade Calculator.',
        'Check milestone bonus eligibility (Milestones 1 to 4).',
        'Aim for Trooper (50), Ranger (75), Champion (95), or Legend (120) swag tiers.'
      ]
    }
  ];

  return (
    <div className="space-y-12 max-w-5xl mx-auto text-left">
      {/* 4 Guidance Info Cards Grid */}
      <section className="space-y-4">
        <div className="text-center space-y-1 max-w-xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#4285F4]">
            Official Guidelines & Tips
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-[#E6EAF2]">
            Arcade Points Evaluation Guide
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {infoCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="app-card p-6 space-y-3 relative hover:border-[#4285F4]/40 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl border ${card.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#E6EAF2]">
                    {card.title}
                  </h3>
                </div>
                <p className="text-xs text-[#94A3B8] leading-relaxed font-medium">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* The 2026 Student Learning & Practice Checklist */}
      <section className="app-card p-6 sm:p-8 space-y-6 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1E2A44] pb-5">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#34A853]/10 text-[#34A853] border border-[#34A853]/20">
              <CheckCircle2 className="w-3.5 h-3.5" />
              STUDENT GUIDE
            </span>
            <h2 className="text-lg sm:text-xl font-black text-[#E6EAF2]">
              The 2026 Student Learning & Practice Checklist
            </h2>
            <p className="text-xs text-[#94A3B8] font-medium">
              Stay consistent every week to maximize your Google Cloud Arcade progress while mastering practical cloud engineering.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {checklistPhases.map((phase, idx) => {
            const Icon = phase.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-xl bg-[#0B1220] border border-[#1E2A44] space-y-3.5 flex flex-col justify-between hover:border-[#1E2A44]/80 transition-all"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold font-mono uppercase tracking-wider text-[#94A3B8]">
                      {phase.phase}
                    </span>
                    <Icon className={`w-4 h-4 ${phase.color}`} />
                  </div>
                  <h3 className="text-sm font-bold text-[#E6EAF2]">
                    {phase.title}
                  </h3>
                </div>

                <ul className="space-y-2 text-xs text-[#94A3B8] font-medium">
                  {phase.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-[#34A853] font-bold mt-0.5">✔</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default PreCalcGuide;
