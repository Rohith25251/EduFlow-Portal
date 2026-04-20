import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { 
  Users, 
  Mail, 
  Search, 
  MoreHorizontal, 
  Download,
  Filter,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { toast } from 'sonner';

const CourseRoster = () => {
  const { courses, enrollments, students, instructors } = useData();
  const { user } = useAuth();
  const [selectedCourse, setSelectedCourse] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const instructorData = instructors.find(i => i.instructorId === user.instructorId);
  const myCourses = courses.filter(c => c.instructorId === instructorData?.id);
  
  const rosterData = enrollments
    .filter(e => {
      const course = courses.find(c => c.id === e.courseId);
      const student = students.find(s => s.id === e.studentId);
      
      const matchesInstructor = course?.instructorId === instructorData?.id;
      const matchesCourse = selectedCourse === 'All' || course?.code === selectedCourse;
      const matchesSearch = student?.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           student?.studentId.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesInstructor && matchesCourse && matchesSearch;
    })
    .map(e => ({
      ...e,
      student: students.find(s => s.id === e.studentId),
      course: courses.find(c => c.id === e.courseId)
    }));

  const handleNotify = (name) => {
    toast.success(`Notification sent to ${name}`);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold">Course Roster</h1>
          <p className="text-muted-foreground">Manage students enrolled in your courses</p>
        </div>

        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <input 
              type="text" 
              placeholder="Search students..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-card border border-border rounded-xl pl-10 pr-4 py-2 w-full text-sm outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <select 
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="bg-card border border-border rounded-xl px-4 py-2 text-sm outline-none font-bold"
          >
            <option value="All">All Courses</option>
            {myCourses.map(c => <option key={c.id} value={c.code}>{c.code} - {c.name}</option>)}
          </select>
          <button className="p-2 bg-secondary rounded-xl hover:bg-muted transition-colors">
            <Download size={20} className="text-muted-foreground" />
          </button>
        </div>
      </div>

      <div className="premium-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-secondary/50 text-xs uppercase tracking-wider text-muted-foreground border-b border-border">
              <tr>
                <th className="px-8 py-5 font-bold">Student Name</th>
                <th className="px-8 py-5 font-bold">Student ID</th>
                <th className="px-8 py-5 font-bold">Course</th>
                <th className="px-8 py-5 font-bold">Major</th>
                <th className="px-8 py-5 font-bold">Status</th>
                <th className="px-8 py-5 font-bold text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rosterData.map((row, i) => (
                <tr key={i} className="hover:bg-secondary/20 transition-all duration-200">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-2xl premium-gradient flex items-center justify-center text-white font-bold shadow-md">
                        {row.student?.name?.[0]}
                      </div>
                      <div>
                        <p className="font-bold">{row.student?.name}</p>
                        <p className="text-xs text-muted-foreground">{row.student?.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 font-mono text-sm">{row.student?.studentId}</td>
                  <td className="px-8 py-5">
                    <span className="text-sm font-bold text-primary px-3 py-1 bg-primary/5 rounded-lg border border-primary/10">
                      {row.course?.code}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-sm text-muted-foreground">{row.student?.major}</td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2">
                      {row.status === 'At Risk' ? (
                        <div className="flex items-center gap-1.5 text-amber-600 bg-amber-50 px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide">
                          <AlertCircle size={12} />
                          At Risk
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide">
                          <CheckCircle2 size={12} />
                          On Track
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center justify-center gap-2">
                      <button 
                        onClick={() => handleNotify(row.student?.name)}
                        className="p-2 hover:bg-primary/10 text-muted-foreground hover:text-primary rounded-xl transition-all"
                        title="Send Notification"
                      >
                        <Mail size={18} />
                      </button>
                      <button className="p-2 hover:bg-secondary text-muted-foreground rounded-xl transition-all">
                        <MoreHorizontal size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="premium-card p-6 bg-blue-600 text-white border-none shadow-blue-500/20">
          <div className="flex items-center justify-between mb-4">
            <Users size={24} />
            <span className="text-xs font-bold bg-white/20 px-2 py-1 rounded-lg">Update</span>
          </div>
          <h3 className="text-lg font-bold mb-1">Total Enrollment</h3>
          <p className="text-3xl font-bold">{rosterData.length}</p>
          <p className="text-sm text-white/70 mt-2">Active students in all your courses</p>
        </div>
        
        <div className="premium-card p-6 border-emerald-100 bg-emerald-50 dark:bg-emerald-900/10 text-emerald-900 dark:text-emerald-100">
          <div className="flex items-center justify-between mb-4">
            <CheckCircle2 size={24} className="text-emerald-600" />
            <span className="text-xs font-bold bg-emerald-200/50 text-emerald-700 px-2 py-1 rounded-lg">Target</span>
          </div>
          <h3 className="text-lg font-bold mb-1">Pass Rate</h3>
          <p className="text-3xl font-bold text-emerald-600">94.2%</p>
          <p className="text-sm text-emerald-600/70 mt-2">Above department average (+2%)</p>
        </div>

        <button className="premium-card p-6 border-dashed border-2 flex flex-col items-center justify-center gap-3 group hover:border-primary hover:bg-primary/5 transition-all">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
            <Download size={24} />
          </div>
          <p className="font-bold text-primary">Export Full Roster</p>
          <p className="text-xs text-muted-foreground">Available in CSV, PDF, Excel</p>
        </button>
      </div>
    </div>
  );
};

export default CourseRoster;
