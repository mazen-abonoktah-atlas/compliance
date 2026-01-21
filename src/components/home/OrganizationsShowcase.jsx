import React from 'react';
import { motion } from 'framer-motion';
import { Building2, ArrowRight, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Button } from "@/components/ui/button";

const organizations = [
  { id: 1, name: 'شركة التقنية المتطورة', sector: 'التكنولوجيا', completion: 100, selfScore: 85, aiScore: 82 },
  { id: 2, name: 'التمويل العالمي المحدودة', sector: 'الخدمات المالية', completion: 95, selfScore: 78, aiScore: 71 },
  { id: 3, name: 'الصحة الأولى الطبية', sector: 'الرعاية الصحية', completion: 88, selfScore: 72, aiScore: 68 },
  { id: 4, name: 'حلول الطاقة الإيكولوجية', sector: 'الطاقة', completion: 100, selfScore: 91, aiScore: 88 },
  { id: 5, name: 'أنظمة الشبكة الآمنة', sector: 'الأمن السيبراني', completion: 100, selfScore: 89, aiScore: 91 },
  { id: 6, name: 'السحابة الرقمية المحدودة', sector: 'التكنولوجيا', completion: 92, selfScore: 82, aiScore: 79 },
];

function OrgCard({ org, index }) {
  const gap = org.selfScore - org.aiScore;
  
  const getGapInfo = () => {
    if (Math.abs(gap) <= 2) return { icon: Minus, color: 'text-slate-400', bg: 'bg-slate-100' };
    if (gap > 0) return { icon: TrendingDown, color: 'text-amber-600', bg: 'bg-amber-50' };
    return { icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' };
  };
  
  const gapInfo = getGapInfo();
  const GapIcon = gapInfo.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-2xl p-6 border border-slate-100 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-slate-900">{org.name}</h4>
            <p className="text-sm text-slate-500">{org.sector}</p>
          </div>
        </div>
        
        <div className={`p-2 rounded-lg ${gapInfo.bg}`}>
          <GapIcon className={`w-4 h-4 ${gapInfo.color}`} />
        </div>
      </div>

      {/* Completion Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-slate-500">نسبة الإنجاز</span>
          <span className="font-semibold text-slate-700">{org.completion}%</span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${org.completion}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: index * 0.1 }}
            className={`h-full rounded-full ${
              org.completion === 100 
                ? 'bg-gradient-to-r from-emerald-400 to-emerald-500' 
                : 'bg-gradient-to-r from-indigo-400 to-violet-500'
            }`}
          />
        </div>
      </div>

      {/* Scores */}
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center p-3 bg-slate-50 rounded-xl">
          <p className="text-xs text-slate-500 mb-1">التقييم الذاتي</p>
          <p className="text-xl font-bold text-indigo-600">{org.selfScore}%</p>
        </div>
        <div className="text-center p-3 bg-slate-50 rounded-xl">
          <p className="text-xs text-slate-500 mb-1">تقييم الذكاء الاصطناعي</p>
          <p className="text-xl font-bold text-emerald-600">{org.aiScore}%</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function OrganizationsShowcase() {
  return (
    <section className="relative py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              المؤسسات المشاركة
            </h2>
            <p className="text-lg text-slate-600 max-w-xl">
              تتبع تقدم التقييم ودرجات الامتثال عبر جميع الجهات المشاركة
            </p>
          </div>
          
          <Button variant="outline" className="shrink-0 group">
            عرض جميع المؤسسات
            <ArrowRight className="w-4 h-4 mr-2 rotate-180 group-hover:-translate-x-1 transition-transform" />
          </Button>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {organizations.map((org, index) => (
            <OrgCard key={org.id} org={org} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}