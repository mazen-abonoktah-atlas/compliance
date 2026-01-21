import React from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, TrendingUp, Minus } from 'lucide-react';

export default function GapIndicator({ selfScore, aiScore }) {
  const gap = selfScore - aiScore;
  const absGap = Math.abs(gap);
  
  const getGapStatus = () => {
    if (absGap <= 2) return { label: 'Aligned', color: 'emerald', icon: Minus };
    if (gap > 0) return { label: 'Overestimated', color: 'amber', icon: TrendingDown };
    return { label: 'Underestimated', color: 'sky', icon: TrendingUp };
  };
  
  const status = getGapStatus();
  const Icon = status.icon;
  
  const colorClasses = {
    emerald: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    amber: 'bg-amber-50 border-amber-200 text-amber-700',
    sky: 'bg-sky-50 border-sky-200 text-sky-700',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.8, duration: 0.5 }}
      className={`rounded-2xl border-2 p-6 ${colorClasses[status.color]}`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider opacity-70">
          Assessment Gap
        </h3>
        <Icon className="w-5 h-5" />
      </div>
      
      <div className="flex items-end gap-2">
        <span className="text-4xl font-bold">
          {gap > 0 ? '+' : ''}{gap.toFixed(1)}%
        </span>
        <span className="text-sm font-medium mb-1 opacity-70">
          {status.label}
        </span>
      </div>
      
      {/* Visual bar representation */}
      <div className="mt-4 relative h-2 bg-white/50 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(absGap * 5, 100)}%` }}
          transition={{ delay: 1, duration: 0.8 }}
          className={`absolute h-full rounded-full ${
            status.color === 'emerald' ? 'bg-emerald-400' :
            status.color === 'amber' ? 'bg-amber-400' : 'bg-sky-400'
          }`}
        />
      </div>
      
      <p className="text-xs mt-3 opacity-70">
        {gap > 2 
          ? 'Organizations tend to rate themselves higher than AI validation'
          : gap < -2
          ? 'Organizations are being conservative in self-assessment'
          : 'Self-assessment closely matches AI validation'}
      </p>
    </motion.div>
  );
}