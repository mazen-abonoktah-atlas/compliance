import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, AlertCircle, Info, ChevronRight } from 'lucide-react';
import { Badge } from "@/components/ui/badge";

export default function RecommendationCard({ recommendation, index }) {
  const severityConfig = {
    high: {
      icon: AlertTriangle,
      color: 'bg-rose-50 border-rose-200',
      iconColor: 'text-rose-500',
      badge: 'bg-rose-100 text-rose-700 border-rose-200',
      label: 'High Priority'
    },
    medium: {
      icon: AlertCircle,
      color: 'bg-amber-50 border-amber-200',
      iconColor: 'text-amber-500',
      badge: 'bg-amber-100 text-amber-700 border-amber-200',
      label: 'Medium Priority'
    },
    low: {
      icon: Info,
      color: 'bg-sky-50 border-sky-200',
      iconColor: 'text-sky-500',
      badge: 'bg-sky-100 text-sky-700 border-sky-200',
      label: 'Low Priority'
    }
  };

  const config = severityConfig[recommendation.severity];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className={`rounded-xl border p-4 ${config.color} hover:shadow-md transition-all duration-300 cursor-pointer group`}
    >
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg bg-white/60 ${config.iconColor}`}>
          <Icon className="w-4 h-4" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="outline" className={`text-xs font-medium ${config.badge}`}>
              {config.label}
            </Badge>
            <Badge variant="outline" className="text-xs font-medium bg-white/60">
              {recommendation.category}
            </Badge>
          </div>
          
          <h4 className="font-semibold text-slate-800 text-sm mb-1">
            {recommendation.title}
          </h4>
          
          <p className="text-xs text-slate-600 line-clamp-2">
            {recommendation.description}
          </p>
          
          <div className="flex items-center gap-1 mt-2 text-xs font-medium text-slate-500 group-hover:text-slate-700 transition-colors">
            <span>{recommendation.affectedOrgs} organizations affected</span>
            <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}