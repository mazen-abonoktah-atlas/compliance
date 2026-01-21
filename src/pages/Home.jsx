import React from 'react';
import Navbar from '@/components/home/Navbar';
import HeroSection from '@/components/home/HeroSection';
import ScoreShowcase from '@/components/home/ScoreShowcase';
import StatisticsSection from '@/components/home/StatisticsSection';
import CategoryBreakdown from '@/components/home/CategoryBreakdown';
import InsightsSection from '@/components/home/InsightsSection';
import OrganizationsShowcase from '@/components/home/OrganizationsShowcase';
import FooterSection from '@/components/home/FooterSection';

export default function Home() {
  // Mock data for scores
  const overallSelfScore = 78.5;
  const overallAiScore = 72.3;

  return (
    <div className="min-h-screen bg-slate-950" dir="rtl">
      {/* Fixed Navigation */}
      <Navbar />
      
      {/* Hero Section - Dark with gradient */}
      <HeroSection />
      
      {/* Score Showcase - Dark section */}
      <ScoreShowcase selfScore={overallSelfScore} aiScore={overallAiScore} />
      
      {/* Statistics - Light section */}
      <StatisticsSection />
      
      {/* Category Breakdown - Light to dark transition */}
      <CategoryBreakdown />
      
      {/* AI Insights - Dark section */}
      <InsightsSection />
      
      {/* Organizations Showcase - Light section */}
      <OrganizationsShowcase />
      
      {/* Footer - Dark */}
      <FooterSection />
    </div>
  );
}