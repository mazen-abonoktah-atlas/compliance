import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Brain, Menu, X } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-slate-950/90 backdrop-blur-md border-b border-white/10' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold text-white">مركز التقييم</span>
              <span className="hidden sm:inline text-lg font-bold text-indigo-400 mr-1">الذكي</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-slate-300 hover:text-white transition-colors font-medium">
              نظرة عامة
            </a>
            <a href="#" className="text-slate-300 hover:text-white transition-colors font-medium">
              المؤسسات
            </a>
            <a href="#" className="text-slate-300 hover:text-white transition-colors font-medium">
              المعايير
            </a>
            <a href="#" className="text-slate-300 hover:text-white transition-colors font-medium">
              التقارير
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-white/10">
              تسجيل الدخول
            </Button>
            <Button className="bg-white text-slate-900 hover:bg-slate-100">
              ابدأ الآن
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden py-4 border-t border-white/10"
          >
            <div className="flex flex-col gap-4">
              <a href="#" className="text-slate-300 hover:text-white py-2">نظرة عامة</a>
              <a href="#" className="text-slate-300 hover:text-white py-2">المؤسسات</a>
              <a href="#" className="text-slate-300 hover:text-white py-2">المعايير</a>
              <a href="#" className="text-slate-300 hover:text-white py-2">التقارير</a>
              <div className="flex gap-4 pt-4 border-t border-white/10">
                <Button variant="outline" className="flex-1 border-white/20 text-white">تسجيل الدخول</Button>
                <Button className="flex-1 bg-white text-slate-900">ابدأ الآن</Button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}