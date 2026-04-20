import React from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { 
  BookOpen, 
  Download, 
  MessageSquare, 
  Trash2, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { toast } from 'sonner';

const MyCourses = () => {
  const { courses, enrollments, dropCourse, instructors } = useData();
  const { user } = useAuth();

  const myEnrollments = (enrollments || []).filter(e => e.studentId === user?.id);
  const myCourses = myEnrollments.map(e => ({
    ...(courses || []).find(c => c.id === e.courseId),
    enrollment: e
  }));

  const handleDrop = (courseId, courseCode) => {
    if (window.confirm(`Are you sure you want to drop ${courseCode}?`)) {
      dropCourse(user.id, courseId);
      toast.success(`Successfully dropped ${courseCode}`);
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold">My Courses</h1>
        <p className="text-muted-foreground">Manage your current academic workload</p>
      </div>

      <div className="space-y-6">
        {myCourses.length === 0 ? (
          <div className="premium-card p-12 text-center">
            <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 text-muted-foreground">
              <BookOpen size={40} />
            </div>
            <h3 className="text-xl font-bold mb-2">No courses enrolled yet</h3>
            <p className="text-muted-foreground mb-6">Start your academic journey by browsing the course catalog.</p>
            <button className="px-6 py-3 premium-gradient text-white font-bold rounded-xl shadow-lg">Browse Catalog</button>
          </div>
        ) : (
          myCourses.map(course => (
            <div key={course.id} className="premium-card overflow-hidden group">
              <div className="flex flex-col lg:flex-row">
                <div className="p-8 lg:flex-1">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/10 px-2 py-1 rounded-full mb-2 inline-block">
                        {course.code}
                      </span>
                      <h3 className="text-2xl font-bold">{course.name}</h3>
                      <p className="text-muted-foreground mt-1">Instructor: {instructors.find(i => i.id === course.instructorId)?.name}</p>
                    </div>
                    <button 
                      onClick={() => handleDrop(course.id, course.code)}
                      className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/5 rounded-xl transition-all"
                      title="Drop Course"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div>
                      <div className="flex justify-between text-xs font-bold uppercase text-muted-foreground mb-2">
                        <span>Course Progress</span>
                        <span>{course.enrollment.progress}%</span>
                      </div>
                      <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className="h-full premium-gradient rounded-full" 
                          style={{ width: `${course.enrollment.progress}%` }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase text-muted-foreground mb-1">Attendance</p>
                      <p className="text-lg font-bold text-emerald-500">{course.enrollment.attendance}%</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase text-muted-foreground mb-1">Upcoming</p>
                      <p className="text-sm font-bold">Quiz 3 - Oct 20</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-bold rounded-xl hover:opacity-90 transition-all shadow-md shadow-primary/20">
                      <ExternalLink size={16} />
                      Go to Course
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-secondary text-foreground text-sm font-bold rounded-xl hover:bg-muted transition-all">
                      <Download size={16} />
                      Materials
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-secondary text-foreground text-sm font-bold rounded-xl hover:bg-muted transition-all">
                      <MessageSquare size={16} />
                      Discussions
                    </button>
                  </div>
                </div>

                <div className="bg-secondary/30 border-l border-border p-8 lg:w-80">
                  <h4 className="font-bold mb-4 flex items-center justify-between">
                    Recent Grades
                    <ChevronRight size={18} className="text-muted-foreground" />
                  </h4>
                  <div className="space-y-4">
                    {[
                      { label: 'Midterm Exam', score: course.enrollment.midterm },
                      { label: 'Assignment 2', score: 92 },
                      { label: 'Assignment 1', score: 85 },
                    ].map((grade, i) => (
                      <div key={i} className="flex justify-between items-center bg-card p-3 rounded-xl border border-border/50">
                        <span className="text-xs font-medium">{grade.label}</span>
                        <span className="text-sm font-bold text-primary">{grade.score}</span>
                      </div>
                    ))}
                  </div>
                  <button className="w-full mt-6 text-xs font-bold text-primary hover:underline uppercase tracking-widest text-center">
                    View Full Gradebook
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyCourses;
