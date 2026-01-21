import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Equal } from 'lucide-react';

function CircularProgress({ value, label, sublabel, color, delay = 0 }) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const progress = (value / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="flex flex-col items-center"
    >
      <div className="relative w-44 h-44">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
          {/* Background Circle */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="8"
          />
          {/* Progress Circle */}
          <motion.circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: circumference - progress }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: delay + 0.3, ease: "easeOut" }}
          />
        </svg>
        
        {/* Center Value */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: delay + 0.5 }}
            className="text-4xl font-bold text-white"
          >
            {value}%
          </motion.span>
        </div>
      </div>
      
      <h3 className="text-lg font-semibold text-white mt-4">{label}</h3>
      <p className="text-sm text-slate-400 mt-1">{sublabel}</p>
    </motion.div>
  );
}

export default function ScoreShowcase({ selfScore, aiScore }) {
  const gap = selfScore - aiScore;
  const absGap = Math.abs(gap);

  return (
    <section className="relative py-24 bg-slate-950">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            مؤشرات الأداء الإجمالية
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            رؤية شاملة لنتائج التقييم الذاتي المعتمدة من محرك الذكاء الاصطناعي
          </p>
        </motion.div>

        {/* Score Cards */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 items-center">
          <CircularProgress
            value={selfScore}
            label="التقييم الذاتي"
            sublabel="متوسط المؤسسات"
            color="#818cf8"
            delay={0}
          />

          {/* Gap Indicator */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center"
          >
            <div className={`
              w-full max-w-xs p-8 rounded-2xl border backdrop-blur-sm
              ${absGap <= 2 
                ? 'bg-emerald-500/10 border-emerald-500/30' 
                : gap > 0 
                  ? 'bg-amber-500/10 border-amber-500/30'
                  : 'bg-sky-500/10 border-sky-500/30'
              }
            `}>
              <div className="flex items-center justify-center gap-3 mb-4">
                {absGap <= 2 ? (
                  <Equal className="w-6 h-6 text-emerald-400" />
                ) : gap > 0 ? (
                  <TrendingDown className="w-6 h-6 text-amber-400" />
                ) : (
                  <TrendingUp className="w-6 h-6 text-sky-400" />
                )}
                <span className={`text-4xl font-bold ${
                  absGap <= 2 ? 'text-emerald-400' : gap > 0 ? 'text-amber-400' : 'text-sky-400'
                }`}>
                  {gap > 0 ? '+' : ''}{gap.toFixed(1)}%
                </span>
              </div>
              
              <h3 className="text-lg font-semibold text-white text-center mb-2">
                فجوة التقييم
              </h3>
              <p className="text-sm text-slate-400 text-center">
                {absGap <= 2 
                  ? 'النتائج متوافقة بشكل جيد'
                  : gap > 0 
                    ? 'التقييم الذاتي يتجاوز المصادقة بالذكاء الاصطناعي'
                    : 'تم اكتشاف تقييم ذاتي متحفظ'
                }
              </p>
            </div>
          </motion.div>

          <CircularProgress
            value={aiScore}
            label="مصادقة الذكاء الاصطناعي"
            sublabel="امتثال معتمد"
            color="#34d399"
            delay={0.1}
          />
        </div>
      </div>
    </section>
  );
}