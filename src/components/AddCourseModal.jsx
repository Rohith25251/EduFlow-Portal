import React, { useState } from 'react';
import { X, BookOpen, Clock, Award, Building } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';

const AddCourseModal = ({ isOpen, onClose }) => {
  const { addCourse } = useData();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    credits: 3,
    schedule: '',
    capacity: 30,
    department: '',
    syllabus: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    addCourse({
      ...formData,
      instructorId: user.id,
      credits: Number(formData.credits),
      capacity: Number(formData.capacity)
    });
    toast.success(`Course ${formData.code} added successfully!`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in">
      <div className="bg-card w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden animate-slide-up">
        <div className="p-6 border-b border-border flex justify-between items-center bg-secondary/10">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <BookOpen size={20} className="text-primary" />
            Add New Course
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-secondary rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-muted-foreground uppercase ml-1">Course Name</label>
              <input 
                type="text" 
                required
                className="w-full bg-secondary/50 border border-transparent focus:border-primary rounded-xl px-4 py-2 text-sm outline-none transition-all"
                placeholder="e.g. Advanced AI"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-muted-foreground uppercase ml-1">Course Code</label>
              <input 
                type="text" 
                required
                className="w-full bg-secondary/50 border border-transparent focus:border-primary rounded-xl px-4 py-2 text-sm outline-none transition-all"
                placeholder="e.g. CS401"
                value={formData.code}
                onChange={(e) => setFormData({...formData, code: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-muted-foreground uppercase ml-1">Credits</label>
              <input 
                type="number" 
                required
                className="w-full bg-secondary/50 border border-transparent focus:border-primary rounded-xl px-4 py-2 text-sm outline-none transition-all"
                value={formData.credits}
                onChange={(e) => setFormData({...formData, credits: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-muted-foreground uppercase ml-1">Capacity</label>
              <input 
                type="number" 
                required
                className="w-full bg-secondary/50 border border-transparent focus:border-primary rounded-xl px-4 py-2 text-sm outline-none transition-all"
                value={formData.capacity}
                onChange={(e) => setFormData({...formData, capacity: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-muted-foreground uppercase ml-1">Schedule</label>
            <div className="relative">
              <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
              <input 
                type="text" 
                required
                className="w-full bg-secondary/50 border border-transparent focus:border-primary rounded-xl pl-10 pr-4 py-2 text-sm outline-none transition-all"
                placeholder="e.g. Mon/Wed 2PM"
                value={formData.schedule}
                onChange={(e) => setFormData({...formData, schedule: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-muted-foreground uppercase ml-1">Department</label>
            <div className="relative">
              <Building className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
              <input 
                type="text" 
                required
                className="w-full bg-secondary/50 border border-transparent focus:border-primary rounded-xl pl-10 pr-4 py-2 text-sm outline-none transition-all"
                placeholder="e.g. Computer Science"
                value={formData.department}
                onChange={(e) => setFormData({...formData, department: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-muted-foreground uppercase ml-1">Syllabus Summary</label>
            <textarea 
              required
              rows={3}
              className="w-full bg-secondary/50 border border-transparent focus:border-primary rounded-xl px-4 py-2 text-sm outline-none transition-all resize-none"
              placeholder="What will students learn?"
              value={formData.syllabus}
              onChange={(e) => setFormData({...formData, syllabus: e.target.value})}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-border font-bold rounded-xl hover:bg-secondary transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="flex-[2] px-6 py-3 premium-gradient text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:opacity-90 transition-all"
            >
              Create Course
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCourseModal;
