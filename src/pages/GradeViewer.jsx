import React from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { 
  GraduationCap, 
  TrendingUp, 
  FileText, 
  Download, 
  BarChart3,
  Calculator
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis 
} from 'recharts';

const GradeViewer = () => {
  const { courses, enrollments, students } = useData();
  const { user } = useAuth();

  const studentData = students.find(s => s.id === user.id);
  const myEnrollments = enrollments.filter(e => e.studentId === user.id);
  
  const myGrades = myEnrollments.map(e => ({
    ...e,
    course: courses.find(c => c.id === e.courseId)
  }));

  const radarData = myGrades.map(g => ({
    subject: g.course?.code,
    A: g.assignmentsAvg,
    M: g.midterm,
    F: g.final,
    fullMark: 100
  }));

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold">Academic Records</h1>
          <p className="text-muted-foreground">Detailed breakdown of your performance</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-2 bg-secondary font-bold rounded-xl hover:bg-muted transition-colors">
          <Download size={18} />
          Download Transcript
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {myGrades.map((grade) => (
            <div key={grade.id} className="premium-card overflow-hidden">
              <div className="p-6 border-b border-border bg-secondary/10 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {grade.course?.code.substring(0, 2)}
                  </div>
                  <div>
                    <h3 className="font-bold">{grade.course?.name}</h3>
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">{grade.course?.code}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-primary">{grade.overallGrade}</span>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">Final Grade</p>
                </div>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-muted-foreground uppercase">Assignments (30%)</p>
                  <p className="text-lg font-bold">{grade.assignmentsAvg} / 100</p>
                  <div className="w-full h-1 bg-secondary rounded-full">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${grade.assignmentsAvg}%` }}></div>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-muted-foreground uppercase">Midterm Exam (30%)</p>
                  <p className="text-lg font-bold">{grade.midterm} / 100</p>
                  <div className="w-full h-1 bg-secondary rounded-full">
                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${grade.midterm}%` }}></div>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-muted-foreground uppercase">Final Exam (40%)</p>
                  <p className="text-lg font-bold">{grade.final} / 100</p>
                  <div className="w-full h-1 bg-secondary rounded-full">
                    <div className="h-full bg-purple-500 rounded-full" style={{ width: `${grade.final}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-8">
          <section className="premium-card p-6">
            <h3 className="font-bold mb-6 flex items-center gap-2">
              <BarChart3 className="text-primary" size={20} />
              Performance Radar
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fontWeight: 'bold' }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="Student"
                    dataKey="F"
                    stroke="#0ea5e9"
                    fill="#0ea5e9"
                    fillOpacity={0.6}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-center text-muted-foreground mt-4 italic">Comparison based on final exam scores</p>
          </section>

          <section className="premium-card p-6 bg-primary text-white border-none shadow-xl shadow-primary/20">
            <div className="flex justify-between items-start mb-6">
              <Calculator size={24} className="text-white/80" />
              <TrendingUp size={20} className="text-white/60" />
            </div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/70 mb-1">GPA Calculator</h3>
            <p className="text-4xl font-black mb-2">{studentData?.cgpa}</p>
            <p className="text-sm text-white/70 leading-relaxed mb-6">
              Your current CGPA is 3.8. You need an average of 3.9 next semester to reach your goal of 3.85.
            </p>
            <button className="w-full py-3 bg-white/20 hover:bg-white/30 rounded-xl font-bold transition-colors">
              Simulate Next Semester
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};

export default GradeViewer;
