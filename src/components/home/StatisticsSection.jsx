import React from 'react';
import { motion } from 'framer-motion';
import { Building2, CheckCircle2, BarChart3, FileCheck } from 'lucide-react';

const stats = [
  {
    icon: Building2,
    value: '47',
    label: 'المؤسسات',
    description: 'المشاركون النشطون'
  },
  {
    icon: CheckCircle2,
    value: '84%',
    label: 'معدل الإنجاز',
    description: 'تقدم التقييم'
  },
  {
    icon: BarChart3,
    value: '75.4%',
    label: 'المتوسط العام',
    description: 'عبر جميع المعايير'
  },
  {
    icon: FileCheck,
    value: '156',
    label: 'التقييمات',
    description: 'المكتملة هذا الشهر'
  }
];

export default function StatisticsSection() {
  return (
    <section className="relative py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                
                <div className="text-4xl font-bold text-slate-900 mb-2">
                  {stat.value}
                </div>
                
                <div className="text-base font-semibold text-slate-700 mb-1">
                  {stat.label}
                </div>
                
                <div className="text-sm text-slate-500">
                  {stat.description}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}