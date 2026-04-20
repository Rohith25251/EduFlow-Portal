import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { toast } from 'sonner';

const DataContext = createContext(null);

// Helper to convert snake_case to camelCase
const toCamel = (obj) => {
  if (!obj) return obj;
  if (Array.isArray(obj)) return obj.map(v => toCamel(v));
  const n = {};
  Object.keys(obj).forEach(k => {
    const ck = k.replace(/_([a-z])/g, (m, p1) => p1.toUpperCase());
    n[ck] = obj[k];
  });
  return n;
};

export const DataProvider = ({ children }) => {
  const [students, setStudents] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [
        { data: studentsData },
        { data: instructorsData },
        { data: coursesData },
        { data: enrollmentsData },
        { data: assignmentsData },
        { data: announcementsData }
      ] = await Promise.all([
        supabase.from('students').select('*'),
        supabase.from('instructors').select('*'),
        supabase.from('courses').select('*'),
        supabase.from('enrollments').select('*'),
        supabase.from('assignments').select('*'),
        supabase.from('announcements').select('*')
      ]);

      setStudents(toCamel(studentsData) || []);
      setInstructors(toCamel(instructorsData) || []);
      setCourses(toCamel(coursesData) || []);
      setEnrollments(toCamel(enrollmentsData) || []);
      setAssignments(toCamel(assignmentsData) || []);
      setAnnouncements(toCamel(announcementsData) || []);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to sync with database');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const enrollInCourse = async (studentId, courseId) => {
    try {
      const { data, error } = await supabase
        .from('enrollments')
        .insert([{ student_id: studentId, course_id: courseId }])
        .select();

      if (error) throw error;
      await fetchData();
      toast.success('Successfully enrolled');
      return toCamel(data[0]);
    } catch (error) {
      toast.error('Enrollment failed');
    }
  };

  const dropCourse = async (studentId, courseId) => {
    try {
      const { error } = await supabase
        .from('enrollments')
        .delete()
        .match({ student_id: studentId, course_id: courseId });

      if (error) throw error;
      await fetchData();
    } catch (error) {
      toast.error('Failed to drop course');
    }
  };

  const updateGrades = async (enrollmentId, grades) => {
    // Map frontend camelCase grades back to snake_case for Supabase
    const dbGrades = {
      assignments_avg: grades.assignmentsAvg,
      midterm: grades.midterm,
      final: grades.final,
      overall_grade: grades.overallGrade,
      status: grades.status,
      attendance: grades.attendance
    };
    // Filter out undefined
    Object.keys(dbGrades).forEach(key => dbGrades[key] === undefined && delete dbGrades[key]);

    try {
      const { error } = await supabase
        .from('enrollments')
        .update(dbGrades)
        .eq('id', enrollmentId);

      if (error) throw error;
      await fetchData();
      toast.success('Grades synced to cloud');
    } catch (error) {
      toast.error('Failed to update grades');
    }
  };

  const postAnnouncement = async (announcement) => {
    try {
      const { error } = await supabase
        .from('announcements')
        .insert([{
          course_id: announcement.courseId,
          instructor_id: announcement.instructorId,
          title: announcement.title,
          content: announcement.content
        }]);

      if (error) throw error;
      await fetchData();
      toast.success('Announcement synced');
    } catch (error) {
      toast.error('Failed to post announcement');
    }
  };

  const registerStudent = async (studentData) => {
    try {
      const { data, error } = await supabase
        .from('students')
        .insert([{
          name: studentData.name,
          student_id: studentData.studentId || `S${Date.now().toString().slice(-4)}`,
          email: studentData.email,
          major: studentData.major,
          year: studentData.year || 1
        }])
        .select();

      if (error) throw error;
      await fetchData();
      return toCamel(data[0]);
    } catch (error) {
      console.error('Registration error:', error);
      toast.error('Registration failed: ' + error.message);
    }
  };

  const registerInstructor = async (instructorData) => {
    try {
      const { data, error } = await supabase
        .from('instructors')
        .insert([{
          name: instructorData.name,
          instructor_id: instructorData.instructorId || `I${Date.now().toString().slice(-4)}`,
          email: instructorData.email,
          department: instructorData.department,
          role: instructorData.role || 'Assistant Professor'
        }])
        .select();

      if (error) throw error;
      await fetchData();
      return toCamel(data[0]);
    } catch (error) {
      console.error('Registration error:', error);
      toast.error('Registration failed: ' + error.message);
    }
  };

  const addCourse = async (courseData) => {
    try {
      const { data, error } = await supabase
        .from('courses')
        .insert([{
          code: courseData.code,
          name: courseData.name,
          credits: courseData.credits,
          instructor_id: courseData.instructorId,
          schedule: courseData.schedule,
          capacity: courseData.capacity,
          semester: courseData.semester,
          department: courseData.department,
          syllabus: courseData.syllabus
        }])
        .select();

      if (error) throw error;
      await fetchData();
      toast.success('Course created in cloud');
      return toCamel(data[0]);
    } catch (error) {
      toast.error('Failed to create course');
    }
  };

  const addAssignment = async (assignmentData) => {
    try {
      const { data, error } = await supabase
        .from('assignments')
        .insert([{
          course_id: assignmentData.courseId,
          title: assignmentData.title,
          due_date: assignmentData.dueDate,
          max_score: assignmentData.maxScore,
          weight: assignmentData.weight
        }])
        .select();

      if (error) throw error;
      await fetchData();
      toast.success('Assignment synced');
      return toCamel(data[0]);
    } catch (error) {
      toast.error('Failed to post assignment');
    }
  };

  return (
    <DataContext.Provider value={{ 
      students,
      instructors,
      courses,
      enrollments,
      assignments,
      announcements,
      loading,
      enrollInCourse, 
      dropCourse, 
      updateGrades,
      postAnnouncement,
      registerStudent,
      registerInstructor,
      addCourse,
      addAssignment,
      refreshData: fetchData
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
