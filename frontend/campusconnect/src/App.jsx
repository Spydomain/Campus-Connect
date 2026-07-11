import { Route, BrowserRouter as Router, Routes, Navigate } from 'react-router-dom'
import './App.css'
import Navbar from './Pages/Component/Navbar'
import Footer from './Pages/Component/Footer'
import { Toaster } from 'react-hot-toast'
import Homepage from './Pages/Homepage'
import Login from './Pages/Login'
import Register from './Pages/Register'
import Student from './Pages/Student'
import RequestDemo from './Pages/RequestDemo'
import Announcements from './Pages/Announcement/Announcements'
import Courses from './Pages/Course/Courses'
import Events from './Pages/Events/Events'
import Enrollments from './Pages/Enrollment/Enrollments';
import Notes from './Pages/Notes/Notes';
import CreateAnnouncement from './Pages/Announcement/CreateAnnouncement'
import AnnouncementDetail from './Pages/Announcement/AnnouncementDetail';
import CreateEvent from './Pages/Events/CreateEvent';
import UpdateEvent from './Pages/Events/UpdateEvent';
import CreateCourse from './Pages/Course/CreateCourse';
import UpdateCourse from './Pages/Course/UpdateCourse';
import UploadNote from './Pages/Notes/UploadNote';
import EnrollStudent from './Pages/Enrollment/EnrollStudent';
import ActivityLogs from './Pages/Admin/ActivityLogs'
import AdminDashboard from './Pages/Admin/AdminDashboard'
import UserManagement from './Pages/Admin/UserManagement'
import AdminProfile from './Pages/Admin/AdminProfile'
import StudentDashboard from './Pages/Student/StudentDashboard'
import UpdateAnnouncement from './Pages/Announcement/UpdateAnnouncement';
import StudentProfile from './Pages/Student/StudentProfile';
import FacultyDashboard from './Pages/Faculty/FacultyDashboard'
import FacultyProfile from './Pages/Faculty/FacultyProfile'
import AdminDemoRequests from './Pages/Admin/AdminDemoRequests';
import Opportunities from './Pages/Opportunities';
import Parking from './Pages/Parking/Parking';
import GuardDashboard from './Pages/Parking/GuardDashboard';
import Cafeteria from './Pages/Cafeteria/Cafeteria';
import CafeteriaStaff from './Pages/Cafeteria/CafeteriaStaff';

const ProtectedRoute = ({ element: Element, allowedRoles }) => {
  let user = {};
  try {
    const userStr = localStorage.getItem('user');
    if (userStr && userStr !== 'undefined') user = JSON.parse(userStr);
  } catch (e) {
    console.error('Error parsing user data:', e);
  }
  
  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/login" />;
  }
  
  return Element;
};

function App() {
  let user = {};
  try {
    const userStr = localStorage.getItem('user');
    if (userStr && userStr !== 'undefined') user = JSON.parse(userStr);
  } catch (e) {
    console.error('Error parsing user data:', e);
  }
  const userRole = user.role || null;
  
  return (
    <Router>
      <Toaster/>
      <Navbar/>
      <div className="pt-20 min-h-screen">
      <Routes>
        <Route path='/' element={<Homepage/>} />
        <Route path='/announcements' element={<Announcements/>} />
        <Route path='/events' element={<Events/>} />
        <Route path='/courses' element={<Courses/>} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/opportunities" element={<Opportunities />} />
        <Route 
          path="/enrollments" 
          element={
            <ProtectedRoute 
              element={<Enrollments />} 
            allowedRoles={['admin', 'student', 'faculty']} 
            />
          } 
        />
        <Route path='/createannouncement' element={
          <ProtectedRoute 
            element={<CreateAnnouncement userRole={userRole}/>} 
            allowedRoles={['admin', 'faculty']} 
          />
        } />
        <Route path="/announcement/:id" element={<AnnouncementDetail />} />
        <Route path='/create-event' element={
          <ProtectedRoute 
            element={<CreateEvent/>} 
            allowedRoles={['admin', 'faculty']} 
          />
        } />
        <Route path='/update-event/:id' element={
          <ProtectedRoute 
            element={<UpdateEvent/>} 
            allowedRoles={['admin', 'faculty']} 
          />
        } />
        <Route path="/create-course" element={
          <ProtectedRoute 
            element={<CreateCourse />} 
            allowedRoles={['admin', 'faculty']} 
          />
        } />
        <Route path="/update-course/:id" element={
          <ProtectedRoute 
            element={<UpdateCourse />} 
            allowedRoles={['admin', 'faculty']} 
          />
        } />
        <Route 
          path="/upload-note" 
          element={
            <ProtectedRoute 
              element={<UploadNote />} 
              allowedRoles={['admin', 'faculty']} 
            />
          } 
        />
        <Route path="/enroll-student" element={
          <ProtectedRoute 
            element={<EnrollStudent />} 
            allowedRoles={['admin', 'faculty']} 
          />
        } />

        <Route path='/login' element={<Login/>} />
        <Route path='/request-demo' element={<RequestDemo/>} />
        <Route path='/register' element={
          <ProtectedRoute 
            element={<Register />} 
            allowedRoles={['admin']} 
          />
        } />
        
        <Route path='/admindashboard' element={
          <ProtectedRoute 
            element={<AdminDashboard />} 
            allowedRoles={['admin']} 
          />
        } />
        <Route path='/admin-dashboard' element={
          <ProtectedRoute 
            element={<AdminDashboard />} 
            allowedRoles={['admin']} 
          />
        } />
        <Route path='/studentdashboard' element={
          <ProtectedRoute 
            element={<StudentDashboard />} 
            allowedRoles={['student', 'admin']} 
          />
        } />
        <Route path='/facultydashboard' element={
          <ProtectedRoute 
            element={<FacultyDashboard />} 
            allowedRoles={['faculty', 'admin']} 
          />
        } />
        <Route path="/create-announcement" element={
          <ProtectedRoute 
            element={<CreateAnnouncement />} 
            allowedRoles={['admin', 'faculty']} 
          />
        } />
        <Route path="/activity-logs" element={
          <ProtectedRoute 
            element={<ActivityLogs />} 
            allowedRoles={['admin']} 
          />
        } />
        <Route path="/user-management" element={
          <ProtectedRoute 
            element={<UserManagement />} 
            allowedRoles={['admin']} 
          />
        } />
        <Route path="/admin-profile" element={
          <ProtectedRoute 
            element={<AdminProfile />} 
            allowedRoles={['admin']} 
          />
        } />
        <Route path="/admin/demo-requests" element={
          <ProtectedRoute 
            element={<AdminDemoRequests />} 
            allowedRoles={['admin']} 
          />
        } />
        <Route path="/student-profile" element={
          <ProtectedRoute 
            element={<StudentProfile />} 
            allowedRoles={['student', 'admin']} 
          />
        } />
        <Route path="/update-announcement/:id" element={
          <ProtectedRoute 
            element={<UpdateAnnouncement />} 
            allowedRoles={['admin', 'faculty']} 
          />
        } />
        <Route path="/faculty-dashboard" element={
          <ProtectedRoute 
            element={<FacultyDashboard />} 
            allowedRoles={['faculty', 'admin']} 
          />
        } />
        <Route path="/faculty-profile" element={
          <ProtectedRoute 
            element={<FacultyProfile />} 
            allowedRoles={['faculty', 'admin']} 
          />
        } />

        {/* Parking Routes */}
        <Route path="/parking" element={
          <ProtectedRoute 
            element={<Parking />} 
            allowedRoles={['admin', 'student', 'faculty', 'guard']} 
          />
        } />
        <Route path="/guard-dashboard" element={
          <ProtectedRoute 
            element={<GuardDashboard />} 
            allowedRoles={['admin', 'guard']} 
          />
        } />

        {/* Cafeteria Routes */}
        <Route path="/cafeteria" element={
          <ProtectedRoute 
            element={<Cafeteria />} 
            allowedRoles={['admin', 'student', 'faculty', 'cafeteria_staff']} 
          />
        } />
        <Route path="/cafeteria-staff" element={
          <ProtectedRoute 
            element={<CafeteriaStaff />} 
            allowedRoles={['admin', 'cafeteria_staff']} 
          />
        } />
      </Routes>
      </div>
      <Footer />
    </Router>
  )
}

export default App