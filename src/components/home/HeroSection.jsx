import React from 'react';
import { motion } from 'framer-motion';
import { Brain, ArrowRight, Shield, CheckCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-violet-500/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl" />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm text-slate-300">منصة امتثال مدعومة بالذكاء الاصطناعي</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              نظام التقييم الذاتي
              <span className="block bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
                الذكي والمتطور
              </span>
              للمؤسسات
            </h1>

            <p className="text-lg text-slate-400 leading-relaxed mb-8 max-w-xl">
              تمكين المؤسسات من خلال التحقق من الامتثال المدعوم بالذكاء الاصطناعي. 
              قيّم وتحقق وحسّن توافقك مع المعايير بثقة ودقة عالية.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100 px-8 font-semibold">
                ابدأ التقييم
                <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 px-8">
                اعرف المزيد
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span>أمان على مستوى المؤسسات</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>متوافق مع ISO</span>
              </div>
              <div className="flex items-center gap-2">
                <Brain className="w-4 h-4 text-emerald-400" />
                <span>معتمد بالذكاء الاصطناعي</span>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Abstract Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Central Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ 
                    boxShadow: [
                      '0 0 60px rgba(99, 102, 241, 0.3)',
                      '0 0 100px rgba(99, 102, 241, 0.5)',
                      '0 0 60px rgba(99, 102, 241, 0.3)'
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-32 h-32 rounded-3xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center"
                >
                  <Brain className="w-16 h-16 text-white" />
                </motion.div>
              </div>

              {/* Orbiting Elements */}
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20 + i * 5, repeat: Infinity, ease: "linear" }}
                >
                  <div 
                    className="absolute w-4 h-4 rounded-full bg-gradient-to-r from-indigo-400 to-violet-400"
                    style={{
                      top: '50%',
                      left: i === 0 ? '0%' : i === 1 ? '15%' : '5%',
                      transform: 'translateY(-50%)'
                    }}
                  />
                </motion.div>
              ))}

              {/* Circular Rings */}
              <div className="absolute inset-8 rounded-full border border-white/5" />
              <div className="absolute inset-16 rounded-full border border-white/10" />
              <div className="absolute inset-24 rounded-full border border-white/5" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent" />
    </section>
  );
}