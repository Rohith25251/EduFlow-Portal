import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

// Pages
import Login from './pages/Login';
import StudentDashboard from './pages/StudentDashboard';
import InstructorDashboard from './pages/InstructorDashboard';
import CourseCatalog from './pages/CourseCatalog';
import MyCourses from './pages/MyCourses';
import CourseRoster from './pages/CourseRoster';
import GradeManagement from './pages/GradeManagement';
import GradeViewer from './pages/GradeViewer';
import SignUp from './pages/SignUp';
import LandingPage from './pages/LandingPage';
import Analytics from './pages/Analytics';
import Profile from './pages/Profile';
import Schedule from './pages/Schedule';

// Components
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Placeholder from './components/Placeholder';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();
  
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={user.role === 'student' ? '/dashboard' : '/instructor'} replace />;
  }
  
  return children;
};

const DashboardLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="p-4 md:p-8 overflow-auto animate-in">
          {children}
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <Toaster position="top-right" richColors />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            
            {/* Student Routes */}
            <Route path="/" element={<LandingPage />} />
            
            <Route path="/dashboard" element={
              <ProtectedRoute allowedRoles={['student']}>
                <DashboardLayout><StudentDashboard /></DashboardLayout>
              </ProtectedRoute>
            } />
            <Route path="/catalog" element={
              <ProtectedRoute allowedRoles={['student']}>
                <DashboardLayout><CourseCatalog /></DashboardLayout>
              </ProtectedRoute>
            } />
            <Route path="/my-courses" element={
              <ProtectedRoute allowedRoles={['student']}>
                <DashboardLayout><MyCourses /></DashboardLayout>
              </ProtectedRoute>
            } />
            <Route path="/grades" element={
              <ProtectedRoute allowedRoles={['student']}>
                <DashboardLayout><GradeViewer /></DashboardLayout>
              </ProtectedRoute>
            } />
            <Route path="/schedule" element={
              <ProtectedRoute allowedRoles={['student']}>
                <DashboardLayout><Schedule /></DashboardLayout>
              </ProtectedRoute>
            } />
            <Route path="/profile" element={
              <ProtectedRoute allowedRoles={['student']}>
                <DashboardLayout><Profile /></DashboardLayout>
              </ProtectedRoute>
            } />

            {/* Instructor Routes */}
            <Route path="/instructor" element={
              <ProtectedRoute allowedRoles={['instructor']}>
                <DashboardLayout><InstructorDashboard /></DashboardLayout>
              </ProtectedRoute>
            } />
            <Route path="/instructor/roster" element={
              <ProtectedRoute allowedRoles={['instructor']}>
                <DashboardLayout><CourseRoster /></DashboardLayout>
              </ProtectedRoute>
            } />
            <Route path="/instructor/grades" element={
              <ProtectedRoute allowedRoles={['instructor']}>
                <DashboardLayout><GradeManagement /></DashboardLayout>
              </ProtectedRoute>
            } />
            <Route path="/instructor/analytics" element={
              <ProtectedRoute allowedRoles={['instructor']}>
                <DashboardLayout><Analytics /></DashboardLayout>
              </ProtectedRoute>
            } />
            <Route path="/instructor/profile" element={
              <ProtectedRoute allowedRoles={['instructor']}>
                <DashboardLayout><Profile /></DashboardLayout>
              </ProtectedRoute>
            } />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
