import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  GraduationCap, 
  BookOpen, 
  Users, 
  Award, 
  ArrowRight, 
  CheckCircle2,
  ShieldCheck,
  Zap,
  Globe
} from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-primary/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#020617]/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div 
            onClick={() => navigate(user?.role === 'student' ? '/dashboard' : user?.role === 'instructor' ? '/instructor' : '/')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
              <GraduationCap size={24} />
            </div>
            <span className="font-bold text-2xl tracking-tight text-white">EduFlow</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <button 
              onClick={() => navigate('/login')}
              className="px-6 py-2.5 rounded-xl border border-slate-700 hover:border-primary hover:bg-primary/5 transition-all"
            >
              Log In
            </button>
            <button 
              onClick={() => navigate('/signup')}
              className="px-6 py-2.5 premium-gradient text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:opacity-90 transition-all"
            >
              Join for Free
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold mb-8 animate-bounce-subtle">
              <Zap size={16} />
              <span>Version 2.0 is now live</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-none">
              Empower Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Academic Journey</span>
            </h1>
            <p className="text-xl text-slate-400 mb-12 leading-relaxed max-w-2xl mx-auto">
              The next-generation Course Management System designed for modern institutions. 
              Seamless collaboration between students and instructors.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={() => navigate('/signup')}
                className="w-full sm:w-auto px-10 py-5 premium-gradient text-white text-lg font-black rounded-2xl shadow-2xl shadow-primary/30 hover:scale-105 transition-all flex items-center justify-center gap-3"
              >
                Get Started Now
                <ArrowRight size={22} />
              </button>
              <button 
                onClick={() => navigate('/login')}
                className="w-full sm:w-auto px-10 py-5 bg-slate-800/50 backdrop-blur-sm border border-slate-700 text-white text-lg font-bold rounded-2xl hover:bg-slate-800 transition-all"
              >
                Enter Portal
              </button>
            </div>
          </div>
        </div>

        {/* Abstract Background Elements */}
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[150px] -z-10"></div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-slate-800 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: 'Active Students', value: '15,000+', icon: Users },
              { label: 'Courses Offered', value: '450+', icon: BookOpen },
              { label: 'Success Rate', value: '98%', icon: Award },
              { label: 'Global Reach', value: '25+', icon: Globe },
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <div className="text-3xl font-black text-white">{stat.value}</div>
                <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-20">
            <h2 className="text-4xl font-black text-white mb-4">Engineered for Excellence</h2>
            <p className="text-slate-400 max-w-xl text-lg">Everything you need to manage your academic lifecycle in one powerful platform.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: 'Role-Based Dashboards', 
                desc: 'Tailored experiences for students and instructors with high-density information architecture.',
                icon: ShieldCheck,
                color: 'text-blue-400'
              },
              { 
                title: 'Real-time Analytics', 
                desc: 'Deep-dive into performance metrics with advanced charting and automated reporting tools.',
                icon: Zap,
                color: 'text-amber-400'
              },
              { 
                title: 'Assignment Control', 
                desc: 'Full-lifecycle assignment management, from posting to detailed instructor feedback.',
                icon: BookOpen,
                color: 'text-indigo-400'
              },
            ].map((feature, i) => (
              <div key={i} className="p-10 rounded-3xl bg-slate-900/50 border border-slate-800 hover:border-primary/50 transition-all group">
                <feature.icon className={`${feature.color} mb-6`} size={32} />
                <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 premium-gradient rounded-lg flex items-center justify-center text-white">
              <GraduationCap size={18} />
            </div>
            <span className="font-bold text-xl text-white">EduFlow</span>
          </div>
          <p className="text-slate-500 text-sm">© 2024 EduFlow Management System. All rights reserved.</p>
          <div className="flex gap-6 text-sm font-medium text-slate-400">
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
