import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { 
  ClipboardList, 
  Save, 
  RefreshCw, 
  Search, 
  Calculator,
  ChevronDown,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { toast } from 'sonner';

const GradeManagement = () => {
  const { courses, enrollments, students, instructors, updateGrades } = useData();
  const { user } = useAuth();
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [localGrades, setLocalGrades] = useState({});

  const instructorData = instructors.find(i => i.id === user.id);
  const myCourses = courses.filter(c => c.instructorId === instructorData?.id);

  const courseEnrollments = enrollments.filter(e => e.courseId === selectedCourse?.id);

  const handleGradeChange = (enrollmentId, field, value) => {
    setLocalGrades(prev => ({
      ...prev,
      [enrollmentId]: {
        ...(prev[enrollmentId] || courseEnrollments.find(e => e.id === enrollmentId)),
        [field]: Number(value)
      }
    }));
  };

  const calculateOverall = (eId) => {
    const data = localGrades[eId] || courseEnrollments.find(e => e.id === eId);
    const score = (data.assignmentsAvg * 0.3) + (data.midterm * 0.3) + (data.final * 0.4);
    
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
  };

  const handleSave = () => {
    Object.keys(localGrades).forEach(eId => {
      const g = localGrades[eId];
      const overall = calculateOverall(eId);
      updateGrades(Number(eId), { ...g, overallGrade: overall });
    });
    toast.success(`Grades updated for ${selectedCourse.code}`);
    setLocalGrades({});
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold">Grade Management</h1>
          <p className="text-muted-foreground">Enter and manage student assessments</p>
        </div>

        <div className="flex items-center gap-4">
          <button 
            disabled={!selectedCourse || Object.keys(localGrades).length === 0}
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-2 premium-gradient text-white font-bold rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save size={18} />
            Save Changes
          </button>
        </div>
      </div>

      {!selectedCourse ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myCourses.map(course => (
            <button 
              key={course.id}
              onClick={() => setSelectedCourse(course)}
              className="premium-card p-8 text-left group transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <ClipboardList size={24} />
              </div>
              <h3 className="text-xl font-bold mb-1">{course.code}</h3>
              <p className="text-muted-foreground mb-4">{course.name}</p>
              <div className="flex items-center gap-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">
                <span>{enrollments.filter(e => e.courseId === course.id).length} Students</span>
                <span>•</span>
                <span>{course.credits} Credits</span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between bg-secondary/30 p-4 rounded-2xl border border-border">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setSelectedCourse(null)}
                className="p-2 hover:bg-card rounded-lg transition-colors text-muted-foreground"
              >
                <ChevronDown size={20} className="rotate-90" />
              </button>
              <div>
                <h3 className="font-bold">{selectedCourse.name}</h3>
                <p className="text-xs text-muted-foreground">{selectedCourse.code} • Gradebook</p>
              </div>
            </div>
            <div className="flex items-center gap-6 text-sm font-medium">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                Assignments (30%)
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                Midterm (30%)
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                Final Exam (40%)
              </div>
            </div>
          </div>

          <div className="premium-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-secondary/50 text-[10px] uppercase font-bold tracking-wider text-muted-foreground border-b border-border">
                  <tr>
                    <th className="px-6 py-4">Student</th>
                    <th className="px-6 py-4">Attendance (%)</th>
                    <th className="px-6 py-4">Assignments (Avg)</th>
                    <th className="px-6 py-4">Midterm Score</th>
                    <th className="px-6 py-4">Final Exam</th>
                    <th className="px-6 py-4">Calculated Grade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {courseEnrollments.map((e) => {
                    const student = students.find(s => s.id === e.studentId);
                    const current = localGrades[e.id] || e;
                    
                    return (
                      <tr key={e.id} className="hover:bg-secondary/10 transition-colors">
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-bold text-sm">{student?.name}</p>
                            <p className="text-[10px] text-muted-foreground">{student?.studentId}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <input 
                            type="number" 
                            value={current.attendance}
                            onChange={(ev) => handleGradeChange(e.id, 'attendance', ev.target.value)}
                            className="w-20 bg-secondary/50 border border-transparent focus:border-primary rounded-lg px-3 py-1.5 text-sm outline-none font-bold"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <input 
                            type="number" 
                            value={current.assignmentsAvg}
                            onChange={(ev) => handleGradeChange(e.id, 'assignmentsAvg', ev.target.value)}
                            className="w-20 bg-secondary/50 border border-transparent focus:border-primary rounded-lg px-3 py-1.5 text-sm outline-none font-bold"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <input 
                            type="number" 
                            value={current.midterm}
                            onChange={(ev) => handleGradeChange(e.id, 'midterm', ev.target.value)}
                            className="w-20 bg-secondary/50 border border-transparent focus:border-primary rounded-lg px-3 py-1.5 text-sm outline-none font-bold"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <input 
                            type="number" 
                            value={current.final}
                            onChange={(ev) => handleGradeChange(e.id, 'final', ev.target.value)}
                            className="w-20 bg-secondary/50 border border-transparent focus:border-primary rounded-lg px-3 py-1.5 text-sm outline-none font-bold"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <span className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold">
                              {calculateOverall(e.id)}
                            </span>
                            <Calculator size={14} className="text-muted-foreground" />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Lock size={14} />
              Grades will be visible to students after saving
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GradeManagement;
