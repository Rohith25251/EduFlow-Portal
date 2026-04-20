import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { 
  Search, 
  Filter, 
  BookOpen, 
  User, 
  Clock, 
  Award,
  Users,
  CheckCircle2,
  X
} from 'lucide-react';
import { toast } from 'sonner';

const CourseCatalog = () => {
  const { courses, enrollments, enrollInCourse, instructors } = useData();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedCourse, setSelectedCourse] = useState(null);

  const departments = ['All', ...new Set((courses || []).map(c => c.department))];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         course.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = selectedDept === 'All' || course.department === selectedDept;
    return matchesSearch && matchesDept;
  });

  const isEnrolled = (courseId) => {
    return (enrollments || []).some(e => e.studentId === user?.id && e.courseId === courseId);
  };

  const handleEnroll = (course) => {
    if (course.enrolled >= course.capacity) {
      toast.error('Course is at full capacity!');
      return;
    }
    enrollInCourse(user.id, course.id);
    toast.success(`Successfully enrolled in ${course.code}`);
    setSelectedCourse(null);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold">Course Catalog</h1>
          <p className="text-muted-foreground">Explore and enroll in available courses</p>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <input 
              type="text" 
              placeholder="Search courses..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-card border border-border rounded-xl pl-10 pr-4 py-2 w-full text-sm outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-muted-foreground" />
            <select 
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="bg-card border border-border rounded-xl px-3 py-2 text-sm outline-none"
            >
              {departments.map(dept => <option key={dept} value={dept}>{dept}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map(course => {
          const instructor = instructors.find(i => i.id === course.instructorId);
          const enrolled = isEnrolled(course.id);
          const capacityPercent = (course.enrolled / course.capacity) * 100;

          return (
            <div key={course.id} className="premium-card group hover:-translate-y-1 transition-all duration-300">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {course.code.substring(0, 2)}
                  </div>
                  <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-full ${
                    enrolled ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {enrolled ? 'Enrolled' : 'Available'}
                  </span>
                </div>
                
                <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{course.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{course.code} • {course.department}</p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <User size={16} />
                    <span>{instructor?.name}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Clock size={16} />
                    <span>{course.schedule}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Award size={16} />
                    <span>{course.credits} Credits</span>
                  </div>
                </div>

                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    <span>Capacity</span>
                    <span>{course.enrolled} / {course.capacity}</span>
                  </div>
                  <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${capacityPercent > 90 ? 'bg-rose-500' : 'bg-primary'}`}
                      style={{ width: `${capacityPercent}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => setSelectedCourse(course)}
                    className="flex-1 px-4 py-2 bg-secondary text-foreground text-sm font-bold rounded-xl hover:bg-muted transition-colors"
                  >
                    Details
                  </button>
                  {!enrolled && (
                    <button 
                      onClick={() => handleEnroll(course)}
                      className="flex-1 px-4 py-2 premium-gradient text-white text-sm font-bold rounded-xl shadow-lg shadow-primary/20 hover:opacity-90 transition-all"
                    >
                      Enroll Now
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Course Details Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in">
          <div className="bg-card w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-slide-up">
            <div className="relative h-32 premium-gradient">
              <button 
                onClick={() => setSelectedCourse(null)}
                className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors"
              >
                <X size={20} />
              </button>
              <div className="absolute -bottom-8 left-8">
                <div className="w-20 h-20 rounded-2xl bg-white shadow-xl flex items-center justify-center text-primary font-bold text-2xl border-4 border-card">
                  {selectedCourse.code.substring(0, 2)}
                </div>
              </div>
            </div>
            
            <div className="p-8 pt-12">
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-1">{selectedCourse.name}</h2>
                <p className="text-primary font-bold">{selectedCourse.code} • {selectedCourse.department}</p>
              </div>

              <div className="grid grid-cols-2 gap-8 mb-8">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Syllabus Preview</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedCourse.syllabus}
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Instructor</span>
                    <span className="font-bold">{instructors.find(i => i.id === selectedCourse.instructorId)?.name}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Schedule</span>
                    <span className="font-bold">{selectedCourse.schedule}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Credits</span>
                    <span className="font-bold">{selectedCourse.credits}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Capacity</span>
                    <span className="font-bold">{selectedCourse.enrolled} / {selectedCourse.capacity}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setSelectedCourse(null)}
                  className="flex-1 px-6 py-3 border border-border font-bold rounded-xl hover:bg-secondary transition-colors"
                >
                  Close
                </button>
                {!isEnrolled(selectedCourse.id) && (
                  <button 
                    onClick={() => handleEnroll(selectedCourse)}
                    className="flex-[2] px-6 py-3 premium-gradient text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:opacity-90 transition-all"
                  >
                    Confirm Enrollment
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseCatalog;
