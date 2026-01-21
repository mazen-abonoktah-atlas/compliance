import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, AlertCircle, Info, ChevronRight, Brain, Sparkles } from 'lucide-react';
import { Badge } from "@/components/ui/badge";

const recommendations = [
  {
    id: 1,
    severity: 'high',
    category: 'أمن البيانات',
    title: 'تعزيز بروتوكولات التشفير للبيانات المخزنة',
    description: 'تظهر العديد من المؤسسات ثغرات في تطبيق تشفير AES-256 للبيانات المخزنة. يوصى باتخاذ إجراءات فورية لتلبية معايير الامتثال.',
    affectedOrgs: 12
  },
  {
    id: 2,
    severity: 'high',
    category: 'التحكم في الوصول',
    title: 'تطبيق المصادقة متعددة العوامل عبر جميع الأنظمة',
    description: 'تفتقر العديد من المؤسسات إلى تطبيق المصادقة متعددة العوامل على الأنظمة الحرجة، مما يخلق ثغرات أمنية كبيرة.',
    affectedOrgs: 8
  },
  {
    id: 3,
    severity: 'medium',
    category: 'التوثيق',
    title: 'تحديث إجراءات الاستجابة للحوادث',
    description: 'توثيق الاستجابة للحوادث قديم في العديد من المؤسسات. المراجعات والتحديثات المنتظمة ضرورية.',
    affectedOrgs: 15
  },
  {
    id: 4,
    severity: 'medium',
    category: 'التدريب',
    title: 'تحسين برامج التوعية الأمنية',
    description: 'تحتاج برامج تدريب الموظفين إلى التحديث لمعالجة التهديدات الناشئة وهجمات الهندسة الاجتماعية.',
    affectedOrgs: 23
  },
  {
    id: 5,
    severity: 'low',
    category: 'المراقبة',
    title: 'تحسين سياسات الاحتفاظ بالسجلات',
    description: 'فترات الاحتفاظ الحالية بالسجلات غير كافية للتحليل الجنائي الشامل. يُنصح بالتمديد إلى 90 يوماً كحد أدنى.',
    affectedOrgs: 18
  }
];

const severityConfig = {
  high: {
    icon: AlertTriangle,
    bgColor: 'bg-rose-500/10',
    borderColor: 'border-rose-500/30',
    textColor: 'text-rose-400',
    badge: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
    label: 'أولوية عالية'
  },
  medium: {
    icon: AlertCircle,
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/30',
    textColor: 'text-amber-400',
    badge: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    label: 'أولوية متوسطة'
  },
  low: {
    icon: Info,
    bgColor: 'bg-sky-500/10',
    borderColor: 'border-sky-500/30',
    textColor: 'text-sky-400',
    badge: 'bg-sky-500/20 text-sky-300 border-sky-500/30',
    label: 'أولوية منخفضة'
  }
};

function InsightCard({ recommendation, index }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const config = severityConfig[recommendation.severity];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={() => setIsExpanded(!isExpanded)}
      className={`
        p-6 rounded-2xl border cursor-pointer transition-all duration-300
        ${config.bgColor} ${config.borderColor}
        hover:scale-[1.02] hover:shadow-lg
      `}
    >
      <div className="flex items-start gap-4">
        <div className={`p-2 rounded-lg ${config.bgColor}`}>
          <Icon className={`w-5 h-5 ${config.textColor}`} />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <Badge variant="outline" className={`text-xs ${config.badge}`}>
              {config.label}
            </Badge>
            <Badge variant="outline" className="text-xs bg-white/5 text-slate-300 border-white/10">
              {recommendation.category}
            </Badge>
          </div>
          
          <h4 className="font-semibold text-white text-lg mb-2">
            {recommendation.title}
          </h4>
          
          <AnimatePresence>
            {isExpanded && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="text-slate-400 text-sm mb-3"
              >
                {recommendation.description}
              </motion.p>
            )}
          </AnimatePresence>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500">
              {recommendation.affectedOrgs} مؤسسة متأثرة
            </span>
            <ChevronRight className={`w-4 h-4 text-slate-500 transition-transform duration-300 ${isExpanded ? 'rotate-90' : ''}`} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function InsightsSection() {
  return (
    <section className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
            <Brain className="w-4 h-4 text-indigo-400" />
            <span className="text-sm text-slate-300">تحليل مدعوم بالذكاء الاصطناعي</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            الرؤى والتوصيات
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            حدد محرك الذكاء الاصطناعي المجالات التالية التي تتطلب الاهتمام بناءً على أنماط التقييم
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {recommendations.map((rec, index) => (
            <InsightCard key={rec.id} recommendation={rec} index={index} />
          ))}
        </div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-indigo-500/10 to-violet-500/10 border border-white/10"
        >
          <div className="flex flex-wrap items-center justify-center gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-rose-400">2</div>
              <div className="text-sm text-slate-400">أولوية عالية</div>
            </div>
            <div className="w-px h-10 bg-white/10 hidden sm:block" />
            <div>
              <div className="text-3xl font-bold text-amber-400">2</div>
              <div className="text-sm text-slate-400">أولوية متوسطة</div>
            </div>
            <div className="w-px h-10 bg-white/10 hidden sm:block" />
            <div>
              <div className="text-3xl font-bold text-sky-400">1</div>
              <div className="text-sm text-slate-400">أولوية منخفضة</div>
            </div>
            <div className="w-px h-10 bg-white/10 hidden sm:block" />
            <div>
              <div className="text-3xl font-bold text-white">76</div>
              <div className="text-sm text-slate-400">المجموع المتأثر</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}