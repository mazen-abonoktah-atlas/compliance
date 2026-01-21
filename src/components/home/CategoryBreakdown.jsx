import React from 'react';
import { motion } from 'framer-motion';

const categories = [
  { name: 'الأمن', selfScore: 82, aiScore: 76, icon: '🛡️' },
  { name: 'الحوكمة', selfScore: 75, aiScore: 72, icon: '⚖️' },
  { name: 'العمليات', selfScore: 79, aiScore: 74, icon: '⚙️' },
  { name: 'الامتثال', selfScore: 71, aiScore: 65, icon: '📋' },
  { name: 'التدريب', selfScore: 68, aiScore: 62, icon: '📚' },
  { name: 'التوثيق', selfScore: 85, aiScore: 81, icon: '📄' },
];

function CategoryBar({ category, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{category.icon}</span>
          <span className="font-semibold text-slate-800">{category.name}</span>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-indigo-600 font-medium">{category.selfScore}%</span>
          <span className="text-slate-400">/</span>
          <span className="text-emerald-600 font-medium">{category.aiScore}%</span>
        </div>
      </div>
      
      <div className="relative h-3 bg-slate-100 rounded-full overflow-hidden">
        {/* Self Assessment Bar */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${category.selfScore}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: index * 0.1 + 0.2 }}
          className="absolute inset-y-0 left-0 bg-indigo-200 rounded-full"
        />
        {/* AI Score Bar */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${category.aiScore}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"
        />
      </div>
    </motion.div>
  );
}

export default function CategoryBreakdown() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
              الأداء حسب
              <span className="block text-indigo-600">فئة المعيار</span>
            </h2>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              يقوم محرك الذكاء الاصطناعي بالتحقق من التقييمات الذاتية عبر ست فئات امتثال رئيسية،
              مما يوفر رؤى تفصيلية ويحدد مجالات التحسين.
            </p>
            
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-indigo-500" />
                <span className="text-slate-600">نتيجة معتمدة بالذكاء الاصطناعي</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-indigo-200" />
                <span className="text-slate-600">التقييم الذاتي</span>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Bars */}
          <div className="space-y-6">
            {categories.map((category, index) => (
              <CategoryBar key={category.name} category={category} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}