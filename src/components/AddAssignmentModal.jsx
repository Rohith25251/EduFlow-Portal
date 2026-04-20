import React, { useState } from 'react';
import { X, ClipboardList, Calendar, Tag } from 'lucide-react';
import { useData } from '../context/DataContext';
import { toast } from 'sonner';

const AddAssignmentModal = ({ isOpen, onClose, courses }) => {
  const { addAssignment } = useData();
  const [formData, setFormData] = useState({
    courseId: courses[0]?.id || '',
    title: '',
    dueDate: '',
    maxScore: 100,
    weight: 10
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    addAssignment({
      ...formData,
      courseId: Number(formData.courseId),
      maxScore: Number(formData.maxScore),
      weight: Number(formData.weight)
    });
    toast.success(`Assignment "${formData.title}" added successfully!`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in">
      <div className="bg-card w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-slide-up">
        <div className="p-6 border-b border-border flex justify-between items-center bg-secondary/10">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <ClipboardList size={20} className="text-primary" />
            Add New Assignment
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-secondary rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-muted-foreground uppercase ml-1">Target Course</label>
            <select 
              required
              className="w-full bg-secondary/50 border border-transparent focus:border-primary rounded-xl px-4 py-2 text-sm outline-none transition-all"
              value={formData.courseId}
              onChange={(e) => setFormData({...formData, courseId: e.target.value})}
            >
              {courses.map(c => <option key={c.id} value={c.id}>{c.code} - {c.name}</option>)}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-muted-foreground uppercase ml-1">Assignment Title</label>
            <input 
              type="text" 
              required
              className="w-full bg-secondary/50 border border-transparent focus:border-primary rounded-xl px-4 py-2 text-sm outline-none transition-all"
              placeholder="e.g. Mid-term Project"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-muted-foreground uppercase ml-1">Due Date</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
              <input 
                type="date" 
                required
                className="w-full bg-secondary/50 border border-transparent focus:border-primary rounded-xl pl-10 pr-4 py-2 text-sm outline-none transition-all"
                value={formData.dueDate}
                onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-muted-foreground uppercase ml-1">Max Score</label>
              <input 
                type="number" 
                required
                className="w-full bg-secondary/50 border border-transparent focus:border-primary rounded-xl px-4 py-2 text-sm outline-none transition-all"
                value={formData.maxScore}
                onChange={(e) => setFormData({...formData, maxScore: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-muted-foreground uppercase ml-1">Weight (%)</label>
              <div className="relative">
                <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                <input 
                  type="number" 
                  required
                  className="w-full bg-secondary/50 border border-transparent focus:border-primary rounded-xl pl-10 pr-4 py-2 text-sm outline-none transition-all"
                  value={formData.weight}
                  onChange={(e) => setFormData({...formData, weight: e.target.value})}
                />
              </div>
            </div>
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
              Post Assignment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddAssignmentModal;
