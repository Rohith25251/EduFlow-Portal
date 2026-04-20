import React, { useState } from 'react';
import { X, User, BookOpen, TrendingUp, CheckSquare, Award, ChevronRight } from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const StudentDetailsModal = ({ student, enrollments, courses, onClose }) => {
  const [selectedCourseId, setSelectedCourseId] = useState(courses?.[0]?.id);
  
  if (!student || !enrollments || !courses) return null;

  const currentEnrollment = enrollments.find(e => e.courseId === selectedCourseId) || enrollments[0];
  const currentCourse = courses.find(c => c.id === selectedCourseId) || courses[0];

  const performanceData = [
    { name: 'Attendance', value: currentEnrollment.attendance, full: 100 },
    { name: 'Assignments', value: currentEnrollment.assignmentsAvg, full: 100 },
    { name: 'Midterm', value: currentEnrollment.midterm, full: 100 },
    { name: 'Final', value: currentEnrollment.final, full: 100 },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in">
      <div className="bg-card w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden animate-slide-up flex flex-col md:flex-row max-h-[90vh]">
        
        {/* Sidebar - Course Selection */}
        <div className="w-full md:w-64 bg-secondary/20 border-r border-border p-6 overflow-y-auto">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-2xl premium-gradient flex items-center justify-center text-white font-bold shadow-lg">
              {student.name[0]}
            </div>
            <div>
              <h2 className="text-lg font-bold truncate w-32">{student.name}</h2>
              <p className="text-[10px] text-muted-foreground uppercase">{student.studentId}</p>
            </div>
          </div>

          <h3 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4">Enrolled Courses</h3>
          <div className="space-y-2">
            {courses.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCourseId(c.id)}
                className={`w-full flex items-center justify-between p-3 rounded-xl transition-all text-left ${
                  selectedCourseId === c.id 
                    ? 'bg-primary text-white shadow-lg' 
                    : 'bg-card hover:bg-secondary/50 text-muted-foreground hover:text-foreground border border-border'
                }`}
              >
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase">{c.code}</span>
                  <span className="text-xs font-bold truncate w-32">{c.name}</span>
                </div>
                <ChevronRight size={14} className={selectedCourseId === c.id ? 'text-white' : 'text-muted-foreground'} />
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8 overflow-y-auto">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-2xl font-black">{currentCourse.name}</h2>
              <p className="text-sm text-primary font-bold">{currentCourse.code} • Detailed Performance Analysis</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-secondary rounded-full transition-colors">
              <X size={24} />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Overall Grade', value: currentEnrollment.overallGrade, icon: Award, color: 'text-primary' },
              { label: 'Attendance', value: `${currentEnrollment.attendance}%`, icon: CheckSquare, color: 'text-emerald-500' },
              { label: 'Assignments', value: currentEnrollment.assignmentsAvg, icon: TrendingUp, color: 'text-indigo-500' },
              { label: 'Status', value: currentEnrollment.status, icon: User, color: currentEnrollment.status === 'Pass' ? 'text-emerald-500' : 'text-amber-500' },
            ].map((stat, i) => (
              <div key={i} className="bg-secondary/30 p-4 rounded-2xl border border-border">
                <stat.icon size={16} className={`${stat.color} mb-2`} />
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">{stat.label}</p>
                <p className="text-lg font-bold">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="premium-card p-6">
              <h3 className="font-bold flex items-center gap-2 mb-6">
                <TrendingUp size={18} className="text-primary" />
                Score Breakdown
              </h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={performanceData} layout="vertical" margin={{ left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                    <XAxis type="number" domain={[0, 100]} hide />
                    <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={80} />
                    <Tooltip 
                      cursor={{ fill: 'transparent' }}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="value" fill="#0ea5e9" radius={[0, 4, 4, 0]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="flex gap-4">
              <button className="flex-1 px-6 py-4 bg-secondary font-bold rounded-xl hover:bg-muted transition-colors text-sm">
                Download {currentCourse.code} Report
              </button>
              <button className="flex-1 px-6 py-4 premium-gradient text-white font-bold rounded-xl shadow-lg transition-all text-sm">
                Send Targeted Feedback
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetailsModal;
