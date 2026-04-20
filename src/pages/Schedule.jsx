import React from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  ChevronLeft, 
  ChevronRight,
  Filter,
  Download
} from 'lucide-react';

const Schedule = () => {
  const { user } = useAuth();
  const { courses, enrollments } = useData();

  const myEnrollments = enrollments.filter(e => e.studentId === user?.id);
  const myCourses = courses.filter(c => myEnrollments.some(e => e.courseId === c.id));

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const times = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];

  // Simple parsing of "Mon/Wed 10AM" style strings
  const getCourseSlots = (scheduleStr) => {
    const slots = [];
    if (!scheduleStr) return slots;
    
    const dayParts = scheduleStr.split(' ')[0].split('/');
    const timePart = scheduleStr.split(' ')[1];
    
    dayParts.forEach(d => {
      let dayIndex = -1;
      if (d === 'Mon') dayIndex = 0;
      else if (d === 'Tue') dayIndex = 1;
      else if (d === 'Wed') dayIndex = 2;
      else if (d === 'Thu') dayIndex = 3;
      else if (d === 'Fri') dayIndex = 4;
      
      if (dayIndex !== -1) {
        slots.push({ day: dayIndex, time: timePart });
      }
    });
    return slots;
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold">Class Schedule</h1>
          <p className="text-muted-foreground">Weekly academic timetable for Fall 2024</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 bg-secondary border border-border rounded-xl hover:bg-muted transition-colors">
            <Download size={20} />
          </button>
          <div className="flex items-center gap-2 bg-card border border-border p-1 rounded-xl">
            <button className="p-2 hover:bg-secondary rounded-lg transition-colors"><ChevronLeft size={18} /></button>
            <span className="text-sm font-bold px-4">Oct 21 - Oct 25</span>
            <button className="p-2 hover:bg-secondary rounded-lg transition-colors"><ChevronRight size={18} /></button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Timetable */}
        <div className="lg:col-span-3">
          <div className="premium-card overflow-hidden">
            <div className="grid grid-cols-6 border-b border-border bg-secondary/30">
              <div className="p-4 border-r border-border"></div>
              {days.map(day => (
                <div key={day} className="p-4 text-center border-r border-border last:border-r-0">
                  <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{day.slice(0, 3)}</span>
                  <p className="font-bold text-sm">{day}</p>
                </div>
              ))}
            </div>

            <div className="relative">
              {times.map(time => (
                <div key={time} className="grid grid-cols-6 border-b border-border last:border-b-0 h-20 group">
                  <div className="p-2 text-right border-r border-border bg-secondary/10 flex items-start justify-end">
                    <span className="text-[10px] font-bold text-muted-foreground">{time}</span>
                  </div>
                  {days.map((_, dayIdx) => {
                    // Find if any course is at this time/day
                    const activeCourse = myCourses.find(c => {
                      const slots = getCourseSlots(c.schedule);
                      return slots.some(s => s.day === dayIdx && s.time?.startsWith(parseInt(time)));
                    });

                    return (
                      <div key={dayIdx} className="border-r border-border last:border-r-0 p-1 relative bg-transparent group-hover:bg-secondary/5 transition-colors">
                        {activeCourse && (
                          <div className="absolute inset-1 rounded-xl p-3 bg-primary/10 border-l-4 border-primary shadow-sm group/card hover:scale-[1.02] transition-all cursor-pointer z-10 overflow-hidden">
                            <p className="text-[10px] font-black text-primary uppercase mb-1">{activeCourse.code}</p>
                            <p className="text-[11px] font-bold truncate text-foreground">{activeCourse.name}</p>
                            <div className="flex items-center gap-1 mt-2 text-muted-foreground">
                              <MapPin size={10} />
                              <span className="text-[9px]">Room 302</span>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Course Cards Sidebar */}
        <div className="space-y-6">
          <div className="premium-card p-6">
            <h3 className="font-bold mb-6 flex items-center gap-2">
              <Calendar size={18} className="text-primary" />
              Upcoming Classes
            </h3>
            <div className="space-y-4">
              {myCourses.map((c, i) => (
                <div key={i} className="p-4 rounded-2xl bg-secondary/50 border border-border hover:border-primary/30 transition-all cursor-pointer">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-black text-primary bg-primary/10 px-2 py-0.5 rounded-lg">{c.code}</span>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock size={12} />
                      <span className="text-[10px] font-bold">{c.schedule.split(' ')[1]}</span>
                    </div>
                  </div>
                  <p className="text-sm font-bold mb-2 leading-tight">{c.name}</p>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-[10px] font-bold">
                      {c.instructorId}
                    </div>
                    <span className="text-[10px] font-medium text-muted-foreground">Dr. Alan Turing</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="premium-card p-6 bg-indigo-500/5 border-indigo-500/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500">
                <Filter size={20} />
              </div>
              <h3 className="font-bold">Reminders</h3>
            </div>
            <ul className="space-y-3">
              {[
                "Bring Lab coat for CS201",
                "Submit HW2 before CS101",
                "Guest lecture on Friday"
              ].map((r, i) => (
                <li key={i} className="flex items-center gap-3 text-xs text-muted-foreground group cursor-pointer">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 group-hover:scale-150 transition-transform"></div>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Schedule;
