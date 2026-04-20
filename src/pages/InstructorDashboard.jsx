import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { 
  Users, 
  BookOpen, 
  CheckSquare, 
  TrendingUp,
  Plus,
  FileText,
  Send,
  AlertCircle,
  ChevronRight,
  Search,
  ClipboardList
} from 'lucide-react';
import { toast } from 'sonner';
import AddCourseModal from '../components/AddCourseModal';
import StudentDetailsModal from '../components/StudentDetailsModal';
import AddAssignmentModal from '../components/AddAssignmentModal';

const InstructorDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { courses, enrollments, students, instructors } = useData();
  
  const [isAddCourseOpen, setIsAddCourseOpen] = useState(false);
  const [isAddAssignmentOpen, setIsAddAssignmentOpen] = useState(false);
  const [selectedPerformance, setSelectedPerformance] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const instructorData = instructors?.find(i => i.id === user?.id) || user || {};
  const myCourses = courses?.filter(c => c.instructorId === instructorData?.id) || [];
  const filteredEnrollments = enrollments?.filter(e => myCourses.some(c => c.id === e.courseId)) || [];
  const totalStudents = new Set(filteredEnrollments.map(e => e.studentId)).size;

  const studentTableData = Object.values(
    (enrollments || [])
      .filter(e => {
        const course = courses.find(c => c.id === e.courseId);
        const student = students.find(s => s.id === e.studentId);
        const matchesInstructor = course?.instructorId === instructorData.id;
        const matchesSearch = student?.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             student?.studentId.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesInstructor && matchesSearch;
      })
      .reduce((acc, e) => {
        if (!acc[e.studentId]) {
          acc[e.studentId] = {
            student: students.find(s => s.id === e.studentId),
            enrollments: [],
            courses: []
          };
        }
        acc[e.studentId].enrollments.push(e);
        acc[e.studentId].courses.push(courses.find(c => c.id === e.courseId));
        return acc;
      }, {})
  );

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header Summary */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-card p-8 rounded-3xl border border-border shadow-sm">
        <div>
          <h1 className="text-3xl font-bold mb-1">Welcome, {instructorData.name}</h1>
          <p className="text-muted-foreground">{instructorData.department} Department • Instructor Dashboard</p>
        </div>
        <button 
          onClick={() => setIsAddCourseOpen(true)}
          className="flex items-center gap-2 px-6 py-3 premium-gradient text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:opacity-90 transition-all"
        >
          <Plus size={20} />
          Create New Course
        </button>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Enrolled Students', value: totalStudents, icon: Users, color: 'bg-blue-500' },
          { label: 'Active Courses', value: myCourses.length, icon: BookOpen, color: 'bg-indigo-500' },
          { label: 'Avg. Attendance', value: '92.4%', icon: CheckSquare, color: 'bg-emerald-500' },
        ].map((stat, i) => (
          <div key={i} className="premium-card p-6 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl ${stat.color} flex items-center justify-center text-white shadow-lg`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium uppercase tracking-widest text-[10px]">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Student Management Table */}
        <div className="lg:col-span-2 space-y-6">
          <div className="premium-card overflow-hidden">
            <div className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-border bg-secondary/10">
              <h3 className="font-bold text-lg">Student Performance Overview</h3>
              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                <input 
                  type="text" 
                  placeholder="Search student..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-card border border-border rounded-xl pl-10 pr-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-secondary/30 text-[10px] uppercase font-bold tracking-widest text-muted-foreground border-b border-border">
                  <tr>
                    <th className="px-6 py-4">Student</th>
                    <th className="px-6 py-4">Course</th>
                    <th className="px-6 py-4">Grade</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {studentTableData.length > 0 ? (
                    studentTableData.map((row, i) => (
                      <tr key={i} className="hover:bg-secondary/20 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold">
                              {row.student?.name?.[0]}
                            </div>
                            <div>
                              <p className="font-bold text-sm">{row.student?.name}</p>
                              <p className="text-[10px] text-muted-foreground">{row.student?.studentId}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-1 max-w-[200px]">
                            {row.courses.map((course, idx) => (
                              <span key={idx} className="text-[9px] font-bold text-primary bg-primary/5 px-1.5 py-0.5 rounded-md border border-primary/10">
                                {course?.code}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-6 py-4 font-bold text-sm">
                          {row.enrollments.length > 1 
                            ? `${(row.enrollments.reduce((acc, curr) => acc + (curr.assignmentsAvg || 0), 0) / row.enrollments.length).toFixed(1)}% (Avg)`
                            : row.enrollments[0]?.overallGrade || 'N/A'
                          }
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-col gap-1">
                            {row.enrollments.map((enr, idx) => (
                              <span key={idx} className={`text-[8px] font-black px-1.5 py-0.5 rounded-full w-fit ${
                                enr.status === 'Pass' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                              }`}>
                                {enr.status}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <button 
                            onClick={() => setSelectedPerformance(row)}
                            className="p-2 hover:bg-primary/10 text-primary rounded-xl transition-all"
                            title="View Analysis"
                          >
                            <ChevronRight size={18} />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="px-6 py-12 text-center text-muted-foreground italic">
                        No students found in your courses yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sidebar Actions & At-Risk */}
        <div className="space-y-8">
          <section className="premium-card p-6">
            <h3 className="font-bold mb-6 flex items-center gap-2">
              <FileText size={18} className="text-primary" />
              Quick Actions
            </h3>
            <div className="space-y-3">
              <button 
                onClick={() => setIsAddAssignmentOpen(true)}
                className="w-full flex items-center justify-between p-4 rounded-2xl bg-secondary/50 hover:bg-secondary transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
                    <ClipboardList size={20} />
                  </div>
                  <span className="text-sm font-bold text-left">Post Assignment</span>
                </div>
                <ChevronRight size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </button>
              
              <button 
                onClick={() => toast.success('Announcement portal opened')}
                className="w-full flex items-center justify-between p-4 rounded-2xl bg-secondary/50 hover:bg-secondary transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
                    <Send size={20} />
                  </div>
                  <span className="text-sm font-bold text-left">Post Announcement</span>
                </div>
                <ChevronRight size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </button>

              <button 
                onClick={() => navigate('/instructor/roster')}
                className="w-full flex items-center justify-between p-4 rounded-2xl bg-secondary/50 hover:bg-secondary transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                    <Users size={20} />
                  </div>
                  <span className="text-sm font-bold text-left">Course Roster</span>
                </div>
                <ChevronRight size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </button>
            </div>
          </section>

          <section className="premium-card p-6 border-amber-100 bg-amber-50 dark:bg-amber-900/10">
            <h3 className="font-bold mb-4 flex items-center gap-2 text-amber-700 dark:text-amber-400">
              <AlertCircle size={18} />
              Performance Alerts
            </h3>
            <div className="space-y-4">
              {enrollments.filter(e => e.status === 'At Risk').map((e, i) => {
                const s = students.find(stud => stud.id === e.studentId);
                const c = courses.find(course => course.id === e.courseId);
                if (!s || !c || c.instructorId !== instructorData.id) return null;
                return (
                  <div key={i} className="flex items-center justify-between p-3 bg-white dark:bg-card/50 rounded-xl border border-amber-200/50">
                    <div>
                      <p className="text-sm font-bold">{s.name}</p>
                      <p className="text-[10px] text-muted-foreground uppercase">{c.code} • {e.attendance}% Att.</p>
                    </div>
                    <button 
                      onClick={() => toast.success(`Email reminder sent to ${s.name}`)}
                      className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-1 rounded-lg hover:bg-amber-200 transition-colors"
                    >
                      Remind
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* Modals */}
      <AddCourseModal 
        isOpen={isAddCourseOpen} 
        onClose={() => setIsAddCourseOpen(false)} 
      />
      
      <AddAssignmentModal 
        isOpen={isAddAssignmentOpen} 
        onClose={() => setIsAddAssignmentOpen(false)} 
        courses={myCourses}
      />
      
      {selectedPerformance && (
        <StudentDetailsModal 
          student={selectedPerformance.student}
          enrollments={selectedPerformance.enrollments}
          courses={selectedPerformance.courses}
          onClose={() => setSelectedPerformance(null)}
        />
      )}
    </div>
  );
};

export default InstructorDashboard;
