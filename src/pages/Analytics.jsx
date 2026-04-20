import React from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  BookOpen, 
  Award,
  ArrowUpRight,
  Filter
} from 'lucide-react';

const Analytics = () => {
  const { courses, enrollments, instructors } = useData();
  const { user } = useAuth();

  const instructorData = instructors.find(i => i.id === user?.id) || user;
  const myCourses = courses.filter(c => c.instructorId === instructorData.id);
  const myEnrollments = enrollments.filter(e => myCourses.some(c => c.id === e.courseId));

  // 1. Grade Distribution Data
  const gradeCounts = myEnrollments.reduce((acc, curr) => {
    const grade = curr.overallGrade || 'N/A';
    acc[grade] = (acc[grade] || 0) + 1;
    return acc;
  }, {});

  const gradeDistData = [
    { name: 'A', value: gradeCounts['A'] || 0, color: '#10b981' },
    { name: 'B', value: gradeCounts['B'] || 0, color: '#3b82f6' },
    { name: 'C', value: gradeCounts['C'] || 0, color: '#6366f1' },
    { name: 'D', value: gradeCounts['D'] || 0, color: '#f59e0b' },
    { name: 'F', value: gradeCounts['F'] || 0, color: '#ef4444' },
  ];

  // 2. Performance by Course
  const coursePerformanceData = myCourses.map(course => {
    const courseEnrolled = enrollments.filter(e => e.courseId === course.id);
    const avgGrade = courseEnrolled.length > 0 
      ? courseEnrolled.reduce((acc, curr) => acc + (curr.assignmentsAvg || 0), 0) / courseEnrolled.length
      : 0;
    const avgAttendance = courseEnrolled.length > 0
      ? courseEnrolled.reduce((acc, curr) => acc + (curr.attendance || 0), 0) / courseEnrolled.length
      : 0;
    
    return {
      name: course.code,
      grade: Math.round(avgGrade),
      attendance: Math.round(avgAttendance)
    };
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold">Academic Analytics</h1>
          <p className="text-muted-foreground">Deep-dive into student performance across your courses</p>
        </div>
        <div className="flex items-center gap-3 bg-card border border-border px-4 py-2 rounded-xl">
          <Filter size={18} className="text-muted-foreground" />
          <span className="text-sm font-medium">Fall Semester 2024</span>
        </div>
      </div>

      {/* High Level Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Overall GPA Avg', value: '3.64', icon: Award, trend: '+0.2' },
          { label: 'Passing Rate', value: '94.2%', icon: TrendingUp, trend: '+1.5%' },
          { label: 'Total Students', value: myEnrollments.length, icon: Users, trend: '+4' },
          { label: 'Engagement', value: '88%', icon: BookOpen, trend: '-2%' },
        ].map((stat, i) => (
          <div key={i} className="premium-card p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <stat.icon size={20} />
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${
                stat.trend.startsWith('+') ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
              }`}>
                {stat.trend}
              </span>
            </div>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Grade Distribution Chart */}
        <div className="premium-card p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-lg">Grade Distribution</h3>
            <div className="flex gap-4">
              {gradeDistData.map(d => (
                <div key={d.name} className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-muted-foreground">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }}></div>
                  {d.name}
                </div>
              ))}
            </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gradeDistData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{ fill: 'rgba(0,0,0,0.02)' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={40}>
                  {gradeDistData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Course Performance Comparison */}
        <div className="premium-card p-8">
          <h3 className="font-bold text-lg mb-8">Course Comparison (Avg Scores)</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={coursePerformanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Line type="monotone" dataKey="grade" stroke="#3b82f6" strokeWidth={3} dot={{ r: 6, fill: '#3b82f6' }} activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="attendance" stroke="#10b981" strokeWidth={3} dot={{ r: 6, fill: '#10b981' }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-8 mt-4">
            <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase">
              <div className="w-3 h-0.5 bg-blue-500"></div> Avg Grade
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase">
              <div className="w-3 h-0.5 bg-emerald-500"></div> Avg Attendance
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Course Insights */}
      <div className="premium-card overflow-hidden">
        <div className="p-6 border-b border-border bg-secondary/10">
          <h3 className="font-bold">Course-Specific Insights</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-secondary/30 text-[10px] uppercase font-bold tracking-widest text-muted-foreground border-b border-border">
              <tr>
                <th className="px-6 py-4">Course</th>
                <th className="px-6 py-4">Students</th>
                <th className="px-6 py-4">Avg Grade</th>
                <th className="px-6 py-4">At Risk</th>
                <th className="px-6 py-4">Engagement</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {myCourses.map((course, i) => {
                const enr = enrollments.filter(e => e.courseId === course.id);
                const atRisk = enr.filter(e => e.status === 'At Risk').length;
                return (
                  <tr key={i} className="hover:bg-secondary/10 transition-colors">
                    <td className="px-6 py-4 font-bold">{course.code}</td>
                    <td className="px-6 py-4">{enr.length}</td>
                    <td className="px-6 py-4 font-bold text-primary">84%</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${atRisk > 0 ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}`}>
                        {atRisk} Students
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-secondary rounded-full overflow-hidden">
                          <div className="h-full bg-primary" style={{ width: '85%' }}></div>
                        </div>
                        <span className="text-[10px] font-bold">85%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button className="p-2 hover:bg-primary/10 text-primary rounded-lg transition-colors">
                        <ArrowUpRight size={18} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
