import React, { useState, useEffect } from 'react';
import axios from 'axios';

import { useNavigate } from 'react-router-dom';
import {
  FaBook,
  FaUsers,
  FaStickyNote,
  FaBullhorn,
  FaCalendarAlt,
  FaGraduationCap,
  FaPlus,
  FaEye,
  FaUserCheck,
  FaFileUpload,
  FaBolt,
  FaArrowRight
} from 'react-icons/fa';
import { 
  getFacultyCourses, 
  getAllAnnouncements, 
  
  getFacultyEvents,
  getFacultyStats,
  getFacultyEnrollments,
  getFacultyNotes
} from './facultyAPI';

const FacultyDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    courses: 0,
    announcements: 0,
    events: 0,
    totalStudents: 0,
    notes: 0
  });
  const [recentEnrollments, setRecentEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const userData = JSON.parse(localStorage.getItem('user') || '{}');
  setUser(userData);
  if (userData?.id) {
    fetchFacultyData(userData);
  }
}, []);

const fetchFacultyData = async (userData) => {
  try {
    setLoading(true);
    const token = localStorage.getItem('token');
    if (!token || !userData.id) {
      console.error('❌ No authentication data found');
      navigate('/login');
      return;
    }

    console.log('🔄 Fetching faculty data for user:', userData.username);

    // Use Promise.allSettled to handle partial failures gracefully
    const results = await Promise.allSettled([
      getFacultyCourses(),
      getAllAnnouncements(),
      getFacultyEvents(),
      getFacultyEnrollments(),
      getFacultyNotes()
    ]);

    console.log('📊 API Results:', results);

    // Extract data from successful calls
    const courses = results[0].status === 'fulfilled' ? results[0].value?.data?.courses || [] : [];
    const announcements = results[1].status === 'fulfilled' ? results[1].value?.data?.announcements || [] : [];
    const events = results[2].status === 'fulfilled' ? results[2].value?.data?.events || [] : [];
    const enrollments = results[3].status === 'fulfilled' ? results[3].value?.data?.enrollments || [] : [];
    const notes = results[4].status === 'fulfilled' ? results[4].value?.data?.notes || [] : [];

    console.log('📈 Final counts:');
    console.log(`- Courses: ${courses.length}`);
    console.log(`- Announcements: ${announcements.length}`);
    console.log(`- Events: ${events.length}`);
    console.log(`- Enrollments: ${enrollments.length}`);
    console.log(`- Notes: ${notes.length}`);

    // If announcements and events failed, try direct API calls with manual filtering
    let finalAnnouncements = announcements;
    let finalEvents = events;

    if (announcements.length === 0) {
      try {
        console.log('🔄 Trying direct announcements call...');
        const directAnnouncementRes = await axios.get('http://localhost:5000/api/announcement', {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        const allAnnouncements = directAnnouncementRes.data?.announcements || [];
        finalAnnouncements = allAnnouncements.filter(ann => 
          ann.createdBy === userData.id || ann.creator?.id === userData.id
        );
        console.log(`✅ Found ${finalAnnouncements.length} announcements via direct call`);
      } catch (directError) {
        console.log('❌ Direct announcements call also failed');
      }
    }

    if (events.length === 0) {
      try {
        console.log('🔄 Trying direct events call...');
        const directEventRes = await axios.get('http://localhost:5000/api/event', {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        const allEvents = directEventRes.data?.events || [];
        finalEvents = allEvents.filter(event => 
          event.createdBy === userData.id || event.organizer === userData.username
        );
        console.log(`✅ Found ${finalEvents.length} events via direct call`);
      } catch (directError) {
        console.log('❌ Direct events call also failed');
      }
    }

    const finalStats = {
      courses: courses.length,
      announcements: finalAnnouncements.length,
      events: finalEvents.length,
      totalStudents: enrollments.length,
      notes: notes.length
    };

    console.log('🎯 Setting final stats:', finalStats);
    setStats(finalStats);
    setRecentEnrollments(enrollments.slice(0, 5));

    // Log what endpoints are working vs not working
    console.log('📋 API Endpoint Status:');
    console.log(`✅ Courses: Working (${courses.length} found)`);
    console.log(`${finalAnnouncements.length > 0 ? '✅' : '❌'} Announcements: ${finalAnnouncements.length > 0 ? 'Working' : 'No working endpoint found'} (${finalAnnouncements.length} found)`);
    console.log(`${finalEvents.length > 0 ? '✅' : '❌'} Events: ${finalEvents.length > 0 ? 'Working' : 'No working endpoint found'} (${finalEvents.length} found)`);
    console.log(`${enrollments.length > 0 ? '✅' : '❌'} Enrollments: ${enrollments.length > 0 ? 'Working' : 'No data'} (${enrollments.length} found)`);
    console.log(`✅ Notes: Working (${notes.length} found)`);

  } catch (error) {
    console.error('💥 Error loading faculty dashboard data:', error);
    setStats({
      courses: 0,
      announcements: 0,
      events: 0,
      totalStudents: 0,
      notes: 0
    });
    setRecentEnrollments([]);
  } finally {
    setLoading(false);
  }
};


  const quickActions = [
    {
      title: 'Create Course',
      description: 'Add a new course to your curriculum',
      icon: FaBook,
      color: 'bg-blue-600',
      hoverColor: 'hover:bg-blue-700',
      action: () => navigate('/create-course')
    },
    {
      title: 'Upload Notes',
      description: 'Share course materials with students',
      icon: FaFileUpload,
      color: 'bg-green-600',
      hoverColor: 'hover:bg-green-700',
      action: () => navigate('/upload-note')
    },
    {
      title: 'New Announcement',
      description: 'Post important information',
      icon: FaBullhorn,
      color: 'bg-purple-600',
      hoverColor: 'hover:bg-purple-700',
      action: () => navigate('/createannouncement')
    },
    {
      title: 'Create Event',
      description: 'Schedule upcoming activities',
      icon: FaCalendarAlt,
      color: 'bg-orange-600',
      hoverColor: 'hover:bg-orange-700',
      action: () => navigate('/create-event')
    },
    {
      title: 'Enroll Student',
      description: 'Add students to your courses',
      icon: FaUserCheck,
      color: 'bg-teal-600',
      hoverColor: 'hover:bg-teal-700',
      action: () => navigate('/enroll-student')
    }
  ];

  const navigationCards = [
    {
      title: 'My Courses',
      description: 'Manage your courses and view enrollments',
      icon: FaBook,
      count: stats.courses,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      action: () => navigate('/courses')
    },
    {
      title: 'Student Enrollments',
      description: 'View and manage student enrollments',
      icon: FaUsers,
      count: stats.totalStudents,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      action: () => navigate('/enrollments')
    },
    {
      title: 'Course Notes',  
      description: 'Upload and manage course materials',
      icon: FaStickyNote,
      count: stats.notes || 0, // Add fallback to 0
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      action: () => navigate('/notes')
    },
    {
      title: 'My Announcements',
      description: 'View and edit your announcements',
      icon: FaBullhorn,
      count: stats.announcements,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      action: () => navigate('/faculty/announcements')
    },
    {
      title: 'My Events',
      description: 'Manage your scheduled events',
      icon: FaCalendarAlt,
      count: stats.events,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      action: () => navigate('/faculty/events')
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="ml-4">Loading dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-24 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      {/* Decorative background blur */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-400/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600 tracking-tight mb-2">Faculty Dashboard</h1>
          <p className="text-gray-600 mt-1 text-lg">
            Welcome back, <strong className="text-blue-700">{user?.username}!</strong> Manage your courses and engage with your students.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          {[
            { label: 'My Courses', value: stats.courses, icon: FaBook, color: 'text-blue-600', bg: 'bg-blue-100', border: 'border-blue-200' },
            { label: 'Total Students', value: stats.totalStudents, icon: FaUsers, color: 'text-emerald-600', bg: 'bg-emerald-100', border: 'border-emerald-200' },
            { label: 'Course Notes', value: stats.notes || 0, icon: FaStickyNote, color: 'text-purple-600', bg: 'bg-purple-100', border: 'border-purple-200' },
            { label: 'Announcements', value: stats.announcements, icon: FaBullhorn, color: 'text-orange-600', bg: 'bg-orange-100', border: 'border-orange-200' },
            { label: 'My Events', value: stats.events, icon: FaCalendarAlt, color: 'text-rose-600', bg: 'bg-rose-100', border: 'border-rose-200' }
          ].map((stat, idx) => (
            <div key={idx} className={`bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border ${stat.border} p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1`}>
              <div className="flex items-center">
                <div className={`p-3 ${stat.bg} rounded-xl shadow-inner`}>
                  <stat.icon className={`w-7 h-7 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{stat.label}</p>
                  <p className="text-3xl font-extrabold text-gray-800">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <FaBolt className="text-amber-500" /> Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={action.action}
                className={`${action.color} ${action.hoverColor} text-white p-5 rounded-2xl shadow-md transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex flex-col items-center text-center group`}
              >
                <div className="bg-white/20 p-3 rounded-full mb-3 group-hover:bg-white/30 transition-colors">
                  <action.icon className="w-6 h-6" />
                </div>
                <span className="font-bold text-sm tracking-wide">{action.title}</span>
                <span className="text-xs opacity-80 mt-1 leading-tight">{action.description}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation Cards */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Management Areas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {navigationCards.map((card, index) => (
              <div
                key={index}
                onClick={card.action}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:border-blue-100 transition-all duration-300 cursor-pointer group"
              >
                <div className="flex items-start">
                  <div className={`p-4 ${card.bgColor} rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                    <card.icon className={`w-7 h-7 ${card.color}`} />
                  </div>
                  <div className="ml-5 flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">{card.title}</h3>
                      <span className={`text-2xl font-black ${card.color}`}>{card.count}</span>
                    </div>
                    <p className="text-gray-500 text-sm mt-1">{card.description}</p>
                    <div className="mt-4 inline-flex items-center text-sm font-semibold text-blue-600 group-hover:text-blue-700">
                      View details <FaArrowRight className="ml-2 w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Enrollments Section */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <FaUsers className="text-green-500" /> Recent Enrollments
            </h2>
            <button
              onClick={() => navigate('/enrollments')}
              className="px-4 py-2 bg-white text-blue-600 border border-blue-100 rounded-lg hover:bg-blue-50 text-sm font-bold flex items-center gap-2 transition-colors"
            >
              View All <FaArrowRight className="w-3 h-3" />
            </button>
          </div>
          
          {recentEnrollments.length > 0 ? (
            <div className="bg-white rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Student
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Course
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Enrolled Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {recentEnrollments.map((enrollment, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                              <FaUsers className="h-4 w-4 text-blue-600" />
                            </div>
                            <div className="ml-3">
                              <div className="text-sm font-medium text-gray-900">
                                {enrollment.student?.username || enrollment.studentEmail}
                              </div>
                              <div className="text-sm text-gray-500">
                                {enrollment.student?.email || enrollment.studentEmail}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            {enrollment.course?.title || enrollment.courseCode}
                          </div>
                          <div className="text-sm text-gray-500">
                            {enrollment.course?.courseCode || enrollment.courseCode}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(enrollment.enrolledAt || enrollment.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                            Active
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaUsers className="h-10 w-10 text-gray-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">No Recent Enrollments</h3>
              <p className="text-gray-500 mb-6 max-w-sm mx-auto">You haven't enrolled any students recently. Click below to add a student to your course.</p>
              <button
                onClick={() => navigate('/enroll-student')}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl hover:shadow-lg transition-all"
              >
                <FaUserCheck className="mr-2 h-5 w-5" />
                Enroll a Student
              </button>
            </div>
          )}
        </div>

        {/* Faculty Guidelines */}
        <div className="bg-gradient-to-br from-blue-900 to-indigo-900 rounded-3xl shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[50px]"></div>
          <div className="relative p-8 md:p-10">
            <h2 className="text-2xl font-extrabold text-white mb-8 flex items-center">
              <div className="p-2 bg-white/10 rounded-lg mr-4">
                <FaGraduationCap className="w-8 h-8 text-blue-200" />
              </div>
              Faculty Best Practices
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-colors">
                <h3 className="font-bold text-blue-100 mb-4 text-lg">Course Management</h3>
                <ul className="text-blue-50/80 space-y-3 font-medium">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div> Create and manage your courses</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div> Upload course materials and notes</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div> Monitor student enrollments</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div> Enroll students in your courses</li>
                </ul>
              </div>
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-colors">
                <h3 className="font-bold text-blue-100 mb-4 text-lg">Communication</h3>
                <ul className="text-blue-50/80 space-y-3 font-medium">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div> Post announcements for your courses</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div> Schedule important events and deadlines</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div> Share updates with enrolled students</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div> Track student progress and attendance</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;
