-- EDUFLOW: ADVANCED ACADEMIC MANAGEMENT SYSTEM
-- SUPABASE BACKEND SCHEMA

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Students Table
CREATE TABLE students (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  student_id TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  major TEXT,
  year INTEGER,
  cgpa DECIMAL(3,2) DEFAULT 0.0,
  completed_credits INTEGER DEFAULT 0,
  total_credits INTEGER DEFAULT 120,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Instructors Table
CREATE TABLE instructors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  instructor_id TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  department TEXT,
  role TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Courses Table
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  credits INTEGER NOT NULL,
  instructor_id UUID REFERENCES instructors(id),
  schedule TEXT,
  capacity INTEGER,
  enrolled INTEGER DEFAULT 0,
  semester TEXT,
  department TEXT,
  syllabus TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Enrollments Table
CREATE TABLE enrollments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID REFERENCES students(id),
  course_id UUID REFERENCES courses(id),
  attendance INTEGER DEFAULT 100,
  assignments_avg INTEGER DEFAULT 0,
  midterm INTEGER DEFAULT 0,
  final INTEGER DEFAULT 0,
  overall_grade TEXT DEFAULT 'N/A',
  status TEXT DEFAULT 'Enrolled',
  progress INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(student_id, course_id)
);

-- 5. Assignments Table
CREATE TABLE assignments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id UUID REFERENCES courses(id),
  title TEXT NOT NULL,
  due_date DATE,
  max_score INTEGER DEFAULT 100,
  weight INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. Announcements Table
CREATE TABLE announcements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id UUID REFERENCES courses(id),
  instructor_id UUID REFERENCES instructors(id),
  title TEXT NOT NULL,
  content TEXT,
  date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- SEED DATA

-- Insert Instructors
INSERT INTO instructors (name, instructor_id, email, department, role) VALUES
('Dr. Alan Turing', 'I001', 'turing@university.edu', 'Computer Science', 'Professor'),
('Dr. Emmy Noether', 'I002', 'noether@university.edu', 'Mathematics', 'Associate Professor'),
('Dr. Richard Feynman', 'I003', 'feynman@university.edu', 'Physics', 'Professor');

-- Insert Students
INSERT INTO students (name, student_id, email, major, year, cgpa, completed_credits) VALUES
('John Doe', 'S001', 'john@university.edu', 'Computer Science', 2, 3.8, 45),
('Alice Smith', 'S002', 'alice@university.edu', 'Mathematics', 3, 3.9, 75),
('Emma Wilson', 'S004', 'emma@university.edu', 'Computer Science', 4, 3.5, 105),
('Charlie Brown', 'S005', 'charlie@university.edu', 'Mathematics', 2, 3.4, 42),
('Rohith', 'S006', 'rohith@university.edu', 'Computer Science', 1, 3.8, 12);
