import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { 
  BookOpen, 
  Clock, 
  CalendarDays,
  BellRing,
  ArrowUpRight,
  ChevronRight,
  ClipboardList,
  GraduationCap
} from 'lucide-react';

const StudentDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { courses, enrollments, announcements, students, assignments } = useData();

  const studentData = students?.find(s => s.id === user?.id) || user || {};
  const myEnrollments = enrollments?.filter(e => e.studentId === studentData?.id) || [];
  const myCourses = courses?.filter(c => myEnrollments.some(e => e.courseId === c.id)) || [];

  // Get upcoming assignments for enrolled courses
  const upcomingAssignments = (assignments || [])
    .filter(a => myCourses.some(c => c.id === a.courseId))
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 4);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header Profile Summary */}
      <div className="bg-card p-8 rounded-3xl border border-border shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-2xl premium-gradient flex items-center justify-center text-white shadow-xl">
            <GraduationCap size={40} />
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-1">Welcome back, {studentData?.name}!</h1>
            <p className="text-muted-foreground">{studentData.major} • Year {studentData.year}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <div className="bg-secondary/50 px-6 py-3 rounded-2xl border border-border">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">GPA</p>
            <p className="text-xl font-bold text-primary">{studentData.cgpa || '0.0'}</p>
          </div>
          <div className="bg-secondary/50 px-6 py-3 rounded-2xl border border-border">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Credits</p>
            <p className="text-xl font-bold text-primary">{studentData.completedCredits || '0'}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Enrolled Courses List */}
        <div className="lg:col-span-2 space-y-6">
          <section>
            <div className="flex items-center justify-between mb-4 px-2">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <BookOpen className="text-primary" size={20} />
                My Active Courses
              </h2>
              <button 
                onClick={() => navigate('/my-courses')}
                className="text-primary text-sm font-bold hover:underline"
              >
                Manage All
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myCourses.length > 0 ? (
                myCourses.map(course => {
                  const enrollment = myEnrollments.find(e => e.courseId === course.id);
                  return (
                    <div key={course.id} className="premium-card p-6 hover:-translate-y-1 transition-all group cursor-pointer" onClick={() => navigate('/my-courses')}>
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <span className="text-[10px] uppercase font-bold text-primary tracking-widest bg-primary/10 px-2 py-0.5 rounded-full">{course.code}</span>
                          <h3 className="font-bold text-lg mt-1 group-hover:text-primary transition-colors">{course.name}</h3>
                        </div>
                        <ChevronRight className="text-muted-foreground group-hover:text-primary transition-all" size={20} />
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-xs font-bold text-muted-foreground mb-1.5 uppercase tracking-tighter">
                            <span>Progress</span>
                            <span className="text-foreground">{enrollment?.progress}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                            <div 
                              className="h-full premium-gradient rounded-full" 
                              style={{ width: `${enrollment?.progress}%` }}
                            ></div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between pt-2">
                          <div className="flex items-center gap-3 text-[10px] font-bold text-muted-foreground uppercase">
                            <span className="flex items-center gap-1"><Clock size={12} /> {course.schedule}</span>
                          </div>
                          <div className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-md">
                            {enrollment?.overallGrade || 'N/A'} Grade
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="md:col-span-2 premium-card p-12 text-center border-dashed">
                  <p className="text-muted-foreground italic mb-4">No active courses found.</p>
                  <button onClick={() => navigate('/catalog')} className="px-6 py-2 premium-gradient text-white font-bold rounded-xl shadow-lg">Browse Catalog</button>
                </div>
              )}
            </div>
          </section>

          {/* Assignments Detailed Section */}
          <section className="premium-card overflow-hidden">
            <div className="p-6 border-b border-border flex justify-between items-center bg-secondary/10">
              <h3 className="font-bold flex items-center gap-2">
                <ClipboardList size={20} className="text-primary" />
                Detailed Assignments
              </h3>
            </div>
            <div className="divide-y divide-border">
              {upcomingAssignments.length > 0 ? (
                upcomingAssignments.map(asgn => {
                  const course = courses.find(c => c.id === asgn.courseId);
                  const isSoon = new Date(asgn.dueDate) - new Date() < 864000000; // 10 days
                  return (
                    <div key={asgn.id} className="p-5 flex items-center justify-between hover:bg-secondary/20 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isSoon ? 'bg-rose-100 text-rose-600' : 'bg-primary/10 text-primary'}`}>
                          <CalendarDays size={20} />
                        </div>
                        <div>
                          <h4 className="font-bold text-sm">{asgn.title}</h4>
                          <p className="text-xs text-muted-foreground">{course?.code} • {course?.name}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-xs font-bold ${isSoon ? 'text-rose-600' : 'text-muted-foreground'}`}>Due {asgn.dueDate}</p>
                        <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{asgn.weight}% of Grade</p>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="p-8 text-center text-muted-foreground italic text-sm">
                  No upcoming assignments.
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Sidebar Announcements & Motivation */}
        <div className="space-y-8">
          <section className="premium-card p-6 border-primary/10 bg-primary/5">
            <h3 className="font-bold mb-6 flex items-center gap-2">
              <BellRing className="text-primary" size={18} />
              Recent Announcements
            </h3>
            <div className="space-y-6">
              {announcements.filter(ann => myCourses.some(c => c.id === ann.courseId)).slice(0, 3).map(ann => (
                <div key={ann.id} className="relative pl-6 border-l-2 border-primary/20">
                  <div className="absolute left-[-5px] top-0 w-2 h-2 bg-primary rounded-full"></div>
                  <h4 className="font-bold text-sm mb-1">{ann.title}</h4>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-2">{ann.content}</p>
                  <span className="text-[10px] text-primary font-bold uppercase">{ann.date}</span>
                </div>
              ))}
            </div>
          </section>

          <div className="bg-[#020617] rounded-3xl p-8 text-white relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="font-bold text-lg mb-2">Academic Roadmap</h3>
              <p className="text-sm text-slate-400 mb-6 leading-relaxed">Keep track of your semester goals and milestones to stay ahead.</p>
              <button className="flex items-center gap-2 text-primary font-bold text-sm group-hover:gap-3 transition-all">
                View Learning Resources <ArrowUpRight size={16} />
              </button>
            </div>
            <div className="absolute top-[-20%] right-[-20%] w-48 h-48 bg-primary/20 rounded-full blur-[60px]"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
