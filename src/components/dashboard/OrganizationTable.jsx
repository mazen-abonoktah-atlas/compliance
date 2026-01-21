import React from 'react';
import { motion } from 'framer-motion';
import { Building2, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Progress } from "@/components/ui/progress";

export default function OrganizationTable({ organizations }) {
  const getGapIcon = (gap) => {
    if (Math.abs(gap) <= 2) return <Minus className="w-3 h-3 text-slate-400" />;
    if (gap > 0) return <TrendingDown className="w-3 h-3 text-amber-500" />;
    return <TrendingUp className="w-3 h-3 text-emerald-500" />;
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 60) return 'text-amber-600';
    return 'text-rose-600';
  };

  const getProgressColor = (score) => {
    if (score >= 80) return 'bg-emerald-500';
    if (score >= 60) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
    >
      <div className="p-6 border-b border-slate-100">
        <h3 className="text-lg font-semibold text-slate-800">Organization Performance</h3>
        <p className="text-sm text-slate-500 mt-1">Detailed breakdown by organization</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50">
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Organization
              </th>
              <th className="text-center px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Completion
              </th>
              <th className="text-center px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Self Score
              </th>
              <th className="text-center px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                AI Score
              </th>
              <th className="text-center px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Gap
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {organizations.map((org, index) => (
              <motion.tr
                key={org.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 + index * 0.05 }}
                className="hover:bg-slate-50 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center">
                      <Building2 className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-800 text-sm">{org.name}</p>
                      <p className="text-xs text-slate-400">{org.sector}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-xs font-medium text-slate-600">{org.completion}%</span>
                    <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all ${getProgressColor(org.completion)}`}
                        style={{ width: `${org.completion}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`font-semibold ${getScoreColor(org.selfScore)}`}>
                    {org.selfScore}%
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`font-semibold ${getScoreColor(org.aiScore)}`}>
                    {org.aiScore}%
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center gap-1">
                    {getGapIcon(org.selfScore - org.aiScore)}
                    <span className="text-sm font-medium text-slate-600">
                      {org.selfScore - org.aiScore > 0 ? '+' : ''}{org.selfScore - org.aiScore}%
                    </span>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}