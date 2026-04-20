import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  GraduationCap, 
  BookOpen, 
  ShieldCheck, 
  ArrowRight, 
  Mail, 
  Lock,
  ArrowLeft
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { toast } from 'sonner';

const Login = () => {
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const { students, instructors } = useData();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    
    const cleanEmail = email.trim().toLowerCase();
    
    if (role === 'student') {
      const student = students.find(s => s.email.toLowerCase() === cleanEmail);
      if (student && password.length > 0) {
        login({ ...student, role: 'student' });
        toast.success(`Welcome back, ${student.name}!`);
        navigate('/dashboard');
      } else {
        toast.error('Invalid student credentials.');
      }
    } else {
      const instructor = instructors.find(i => i.email.toLowerCase() === cleanEmail);
      if (instructor && password.length > 0) {
        login({ ...instructor, role: 'instructor' });
        toast.success(`Welcome back, ${instructor.name}!`);
        navigate('/instructor');
      } else {
        toast.error('Invalid instructor credentials.');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020617] relative overflow-hidden">
      {/* Back Button */}
      <button 
        onClick={() => navigate('/')}
        className="absolute top-8 left-8 flex items-center gap-2 text-slate-400 hover:text-white transition-colors group z-20"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm font-bold uppercase tracking-widest">Back to Home</span>
      </button>

      {/* Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]"></div>

      <div className="w-full max-w-md p-8 animate-slide-up relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 premium-gradient rounded-2xl shadow-xl mb-6 transform rotate-3">
            <GraduationCap size={32} className="text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tight mb-2">EduFlow</h1>
          <p className="text-slate-400">Portal Authentication</p>
        </div>

        <div className="glass-card p-8 border-white/10">
          <div className="flex p-1 bg-slate-900/50 rounded-xl mb-8">
            <button
              onClick={() => setRole('student')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg transition-all duration-300 ${
                role === 'student' ? 'bg-primary text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              <BookOpen size={18} />
              <span className="font-medium">Student</span>
            </button>
            <button
              onClick={() => setRole('instructor')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg transition-all duration-300 ${
                role === 'instructor' ? 'bg-primary text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShieldCheck size={18} />
              <span className="font-medium">Instructor</span>
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  placeholder="name@university.edu"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full premium-gradient text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 group hover:opacity-90 transition-all shadow-lg shadow-primary/20 mt-4"
            >
              Sign In to Portal
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-white/5 text-center">
            <p className="text-sm text-slate-400">
              New to EduFlow?{' '}
              <Link to="/signup" className="text-primary font-bold hover:underline">
                Create Account
              </Link>
            </p>
          </div>

          <p className="text-center text-xs text-slate-500 mt-8 uppercase tracking-widest">
            Secured Academic Portal
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
