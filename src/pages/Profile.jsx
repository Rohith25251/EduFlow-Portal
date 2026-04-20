import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Briefcase, 
  Calendar, 
  Award, 
  Shield, 
  Camera,
  Settings,
  Edit2,
  Lock,
  Globe,
  ArrowLeft
} from 'lucide-react';
import { toast } from 'sonner';
import ChangePasswordModal from '../components/ChangePasswordModal';

const Profile = () => {
  const { user } = useAuth();
  const { students, instructors } = useData();
  const [isEditing, setIsEditing] = useState(false);
  const [isPassModalOpen, setIsPassModalOpen] = useState(false);

  const userData = user?.role === 'student' 
    ? (students.find(s => s.id === user.id) || user)
    : (instructors.find(i => i.id === user.id) || user);

  const handleUpdate = (e) => {
    e.preventDefault();
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Profile Header Card */}
      <div className="premium-card overflow-hidden">
        <div className="h-48 premium-gradient relative">
          <button className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors">
            <Camera size={20} />
          </button>
        </div>
        <div className="px-8 pb-8">
          <div className="relative flex flex-col md:flex-row items-end gap-6 -mt-16 mb-6">
            <div className="w-32 h-32 rounded-3xl bg-card border-4 border-card shadow-2xl overflow-hidden group relative">
              <div className="w-full h-full premium-gradient flex items-center justify-center text-white text-4xl font-bold">
                {userData.name?.[0]}
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer">
                <Camera size={24} className="text-white" />
              </div>
            </div>
            <div className="flex-1 pb-2">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-black">{userData.name}</h1>
                  <p className="text-muted-foreground font-medium flex items-center gap-2 mt-1">
                    {user?.role === 'student' ? (
                      <><Award size={16} className="text-primary" /> {userData.major} • Year {userData.year}</>
                    ) : (
                      <><Briefcase size={16} className="text-primary" /> Senior Instructor • {userData.department} Dept.</>
                    )}
                  </p>
                </div>
                <button 
                  onClick={() => setIsEditing(!isEditing)}
                  className="flex items-center gap-2 px-6 py-2.5 bg-secondary font-bold rounded-xl hover:bg-muted transition-colors border border-border"
                >
                  <Edit2 size={18} />
                  {isEditing ? 'Cancel Editing' : 'Edit Profile'}
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-border">
            <div className="space-y-6">
              <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground">Contact Information</h3>
              <div className="space-y-4">
                {[
                  { icon: Mail, label: 'Email', value: userData.email || 'n/a' },
                  { icon: Phone, label: 'Phone', value: '+1 (555) 000-0000' },
                  { icon: MapPin, label: 'Location', value: 'Academic Block B, Room 402' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground">
                      <item.icon size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase">{item.label}</p>
                      <p className="text-sm font-medium">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6 md:col-span-2">
              <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground">Personal Information</h3>
              <form onSubmit={handleUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground">Display Name</label>
                  <input 
                    type="text" 
                    defaultValue={userData.name}
                    disabled={!isEditing}
                    className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground">Account Type</label>
                  <div className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-2.5 text-sm capitalize font-bold text-primary">
                    {user?.role}
                  </div>
                </div>
                {user?.role === 'student' ? (
                  <>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground">Major/Department</label>
                      <input type="text" defaultValue={userData.major} disabled={!isEditing} className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-60" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground">Student ID</label>
                      <input type="text" defaultValue={userData.studentId} disabled={true} className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-2.5 text-sm outline-none disabled:opacity-60 font-mono" />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground">Department</label>
                      <input type="text" defaultValue={userData.department} disabled={!isEditing} className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-60" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground">Office Hours</label>
                      <input type="text" defaultValue="Mon/Wed 2pm-4pm" disabled={!isEditing} className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-60" />
                    </div>
                  </>
                )}
                {isEditing && (
                  <div className="md:col-span-2 pt-4">
                    <button type="submit" className="px-10 py-3 premium-gradient text-white font-bold rounded-xl shadow-lg">
                      Save Changes
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Account Settings & Security Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="premium-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <Shield size={24} className="text-primary" />
            <h3 className="font-bold text-lg">Security Settings</h3>
          </div>
          <div className="space-y-4">
            <button 
              onClick={() => setIsPassModalOpen(true)}
              className="w-full flex items-center justify-between p-4 bg-secondary/50 rounded-2xl border border-border hover:border-primary/30 transition-all text-sm font-bold group"
            >
              <div className="flex items-center gap-3">
                <Lock size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
                Change Password
              </div>
              <ArrowLeft className="rotate-180 text-muted-foreground" size={16} />
            </button>
            <button className="w-full flex items-center justify-between p-4 bg-secondary/50 rounded-2xl border border-border hover:border-primary/30 transition-all text-sm font-bold group">
              <div className="flex items-center gap-3">
                <Globe size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
                Two-Factor Authentication
              </div>
              <span className="text-[10px] px-2 py-1 bg-rose-100 text-rose-700 rounded-lg">Disabled</span>
            </button>
          </div>
        </div>

        <div className="premium-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <Settings size={24} className="text-indigo-500" />
            <h3 className="font-bold text-lg">Preference Settings</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-2xl border border-border">
              <div>
                <p className="text-sm font-bold">Email Notifications</p>
                <p className="text-xs text-muted-foreground">Weekly course summaries</p>
              </div>
              <div className="w-10 h-6 bg-primary rounded-full relative">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-2xl border border-border">
              <div>
                <p className="text-sm font-bold">Privacy Mode</p>
                <p className="text-xs text-muted-foreground">Hide GPA from other students</p>
              </div>
              <div className="w-10 h-6 bg-slate-300 rounded-full relative">
                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ChangePasswordModal 
        isOpen={isPassModalOpen} 
        onClose={() => setIsPassModalOpen(false)} 
      />
    </div>
  );
};

export default Profile;
