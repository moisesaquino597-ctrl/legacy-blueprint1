import React, { useState, useEffect } from 'react';
import { 
  BrainCircuit, 
  Cpu, 
  Shield, 
  Zap, 
  ArrowRight, 
  CheckCircle, 
  Clock, 
  Lock, 
  Users, 
  TrendingUp,
  FileText,
  Globe
} from 'lucide-react';

export default function App() {
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 59, seconds: 59 });

  // Countdown timer for urgency
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num) => num.toString().padStart(2, '0');

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-cyan-500/30 font-sans" dir="rtl">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/10 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-cyan-500/20 p-2 rounded-lg">
              <BrainCircuit className="text-cyan-500" size={28} />
            </div>
            <span className="text-xl font-bold tracking-tight">جسر الوعي <span className="text-cyan-500">2026</span></span>
          </div>
          <button className="hidden md:block bg-cyan-600 px-6 py-2 rounded-full font-bold hover:bg-cyan-500 transition-all text-sm shadow-lg shadow-cyan-600/20">
            احصل على المخطط الآن
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 text-center relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-transparent to-transparent -z-10"></div>
        
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 px-4 py-1.5 rounded-full mb-8 text-cyan-400 text-sm font-bold animate-pulse">
            <Zap size={14} /> الإصدار التقني الأول: متاح لـ 100 مبتكر فقط
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
            لا تترك مجرد ذكرى.. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              حوّل وعيك إلى أصل رقمي
            </span>
          </h1>
          <p className="text-xl text-slate-400 mb-10 leading-relaxed max-w-2xl mx-auto">
            المخطط الهندسي الكامل لبناء "التوأمة الإدراكية" وحفظ خبراتك للأجيال القادمة ككيان رقمي تفاعلي يتطور باستمرار.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-cyan-600 hover:bg-cyan-500 px-10 py-5 rounded-2xl font-black text-xl transition-all flex items-center gap-3 shadow-2xl shadow-cyan-600/40 group">
              تحميل المخطط الكامل (PDF)
              <ArrowRight className="group-hover:translate-x-[-5px] transition-transform" />
            </button>
            <div className="text-slate-500 text-sm font-medium">
              انضم لـ 142 رائد أعمال بدأوا الرحلة
            </div>
          </div>
        </div>
      </section>

      {/* Urgency Counter */}
      <div className="bg-slate-900/50 py-8 text-center border-y border-white/5 backdrop-blur-sm sticky top-20 z-40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-center items-center gap-6">
          <p className="text-rose-400 font-black text-xl flex items-center gap-3">
            <Clock size={24} />
            ينتهي عرض الإطلاق خلال: 
            <span className="bg-rose-500/10 px-3 py-1 rounded-lg border border-rose-500/20 font-mono">
              {formatNumber(timeLeft.hours)}:{formatNumber(timeLeft.minutes)}:{formatNumber(timeLeft.seconds)}
            </span>
          </p>
        </div>
      </div>

      {/* Why This Matters (The Problem) */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold leading-tight">لماذا يموت الذكاء البشري مع صاحبه؟</h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              كل يوم، تضيع آلاف السنين من الخبرة والحكمة بوفاة أصحابها. الكتب تنقل "المعلومات" فقط، لكنها لا تنقل "الروح" أو "طريقة التفكير". نحن هنا لنغير ذلك للأبد.
            </p>
            <ul className="space-y-4">
              {[
                "ضياع الخبرات النادرة بمجرد التقاعد أو الوفاة.",
                "الفجوة المعرفية بين الأجيال في العائلات والشركات.",
                "افتقار الذكاء الاصطناعي الحالي للبصمة الشخصية الحقيقية."
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="text-cyan-500 mt-1 shrink-0" size={20} />
                  <span className="text-slate-200">{text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-white/10 p-8 rounded-[3rem] relative">
            <div className="absolute -top-6 -right-6 bg-slate-900 p-4 rounded-2xl border border-white/10 shadow-xl">
              <BrainCircuit className="text-cyan-400" size={40} />
            </div>
            <h3 className="text-2xl font-bold mb-4">الحل: بروتوكول الجسر</h3>
            <p className="text-slate-400 leading-relaxed mb-6">
              هذا المخطط يوفر لك المعمارية التقنية لبناء "مخزن إدراكي" يقوم بمحاكاة منطقك، قيمك الأخلاقية، وأسلوبك في اتخاذ القرار بدقة تتجاوز 95%.
            </p>
            <div className="p-4 bg-cyan-500/5 border border-cyan-500/20 rounded-xl italic text-cyan-200 text-sm">
              "بحلول عام 2027، ستكون الأصول الإدراكية الرقمية هي الوريث الشرعي للثروة الفكرية."
            </div>
          </div>
        </div>
      </section>

      {/* Blueprint Modules */}
      <section className="py-24 px-6 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">ماذا ستجد داخل المخطط؟</h2>
            <p className="text-slate-500">145 صفحة من الهندسة المستقبلية والتحليل التقني الشامل</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Cpu size={32} />,
                title: "المعمارية التقنية",
                desc: "تفاصيل بناء محرك الوعي (Neural Core) وكيفية معالجة البيانات العاطفية."
              },
              {
                icon: <Lock size={32} />,
                title: "تشفير السيادة",
                desc: "كيفية حماية بصمتك الفكرية باستخدام تقنيات التشفير اللامركزي."
              },
              {
                icon: <TrendingUp size={32} />,
                title: "نموذج الربح الملياري",
                desc: "دراسة جدوى لـ 5 طرق لتحقيق دخل مستدام من منصات الوعي الرقمي."
              },
              {
                icon: <FileText size={32} />,
                title: "دليل القوانين",
                desc: "تشريعات الملكية الفكرية للوعي الرقمي وكيفية توريثها قانونياً."
              },
              {
                icon: <Globe size={32} />,
                title: "خارطة الطريق 2026",
                desc: "خطوات التنفيذ من البرمجة الصفرية وحتى إطلاق النموذج التفاعلي."
              },
              {
                icon: <Users size={32} />,
                title: "مجتمع المبتكرين",
                desc: "الوصول لقائمة الاتصال الخاصة بالموردين والتقنيين في هذا المجال."
              }
            ].map((item, i) => (
              <div key={i} className="bg-slate-950 border border-white/5 p-8 rounded-3xl hover:border-cyan-500/40 transition-all hover:-translate-y-2 group">
                <div className="text-cyan-500 mb-6 group-hover:scale-110 transition-transform">{item.icon}</div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing / CTA */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto bg-gradient-to-b from-cyan-600/20 to-transparent border border-cyan-500/20 p-12 rounded-[3.5rem] relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-cyan-500 text-slate-950 font-black px-10 py-2 -rotate-45 translate-x-10 translate-y-6 text-xs uppercase tracking-tighter">
            قيمة هائلة
          </div>
          <h3 className="text-3xl font-bold mb-4">امتلك المخطط الكامل اليوم</h3>
          <div className="flex items-center justify-center gap-3 mb-8">
            <span className="text-6xl font-black text-white">$197</span>
            <span className="text-slate-500 line-through text-2xl">$499</span>
          </div>
          <button className="w-full bg-white text-slate-950 py-5 rounded-2xl font-black text-xl hover:bg-cyan-50 transition-all shadow-xl mb-6">
            اشترِ المخطط وابدأ بناء مستقبلك
          </button>
          <div className="flex justify-center items-center gap-6 text-slate-500 text-sm">
            <span className="flex items-center gap-2"><Shield size={14}/> دفع آمن</span>
            <span className="flex items-center gap-2"><CheckCircle size={14}/> ضمان استعادة الأموال</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10 text-center text-slate-600">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center gap-4 mb-6">
            <div className="bg-white/5 p-2 rounded-lg hover:text-white cursor-pointer transition-colors"><Globe size={20}/></div>
            <div className="bg-white/5 p-2 rounded-lg hover:text-white cursor-pointer transition-colors"><Users size={20}/></div>
            <div className="bg-white/5 p-2 rounded-lg hover:text-white cursor-pointer transition-colors"><Shield size={20}/></div>
          </div>
          <p className="text-sm">© 2026 مشروع جسر الوعي. جميع الحقوق الفكرية والهندسية محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}

