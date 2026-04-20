import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  GraduationCap, 
  Calendar, 
  User, 
  LogOut,
  Library,
  Users,
  BarChart3,
  ClipboardList
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs) => twMerge(clsx(inputs));

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const studentLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Course Catalog', path: '/catalog', icon: Library },
    { name: 'My Courses', path: '/my-courses', icon: BookOpen },
    { name: 'Grades', path: '/grades', icon: GraduationCap },
    { name: 'Schedule', path: '/schedule', icon: Calendar },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  const instructorLinks = [
    { name: 'Dashboard', path: '/instructor', icon: LayoutDashboard },
    { name: 'Course Roster', path: '/instructor/roster', icon: Users },
    { name: 'Grade Entry', path: '/instructor/grades', icon: ClipboardList },
    { name: 'Analytics', path: '/instructor/analytics', icon: BarChart3 },
    { name: 'Profile', path: '/instructor/profile', icon: User },
  ];

  const links = user?.role === 'student' ? studentLinks : instructorLinks;

  return (
    <aside className="w-64 bg-card border-r border-border hidden md:flex flex-col">
      <div className="p-6">
        <div 
          onClick={() => navigate(user?.role === 'student' ? '/dashboard' : '/instructor')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
            <GraduationCap size={24} />
          </div>
          <span className="font-bold text-xl tracking-tight">EduFlow</span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) => cn(
              "nav-item",
              isActive && "active"
            )}
          >
            <link.icon size={20} />
            <span>{link.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-border">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2 text-muted-foreground hover:text-destructive hover:bg-destructive/5 rounded-lg transition-colors"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
