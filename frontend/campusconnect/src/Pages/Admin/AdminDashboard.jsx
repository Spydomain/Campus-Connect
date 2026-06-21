import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaUsers, FaBullhorn, FaChartBar, FaUserPlus, FaBook,
  FaCalendarAlt, FaClipboardList, FaStickyNote, FaUserGraduate,
  FaDatabase, FaArrowRight, FaBolt, FaBell
} from 'react-icons/fa';
import { 
  getAllUsers, getAllCourses, getAllAnnouncements, 
  getAllEvents, getAllActivityLogs, getAllNotes, getAllEnrollments
} from '../../API/API';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalUsers: 0, totalStudents: 0, totalFaculty: 0, totalAdmins: 0,
    totalCourses: 0, totalAnnouncements: 0, totalEvents: 0,
    totalEnrollments: 0, totalNotes: 0
  });
  const [recentActivities, setRecentActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
    fetchRecentActivity();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const [usersRes, coursesRes, announcementsRes, eventsRes, notesRes, enrollmentsRes] = await Promise.allSettled([
        getAllUsers(), getAllCourses(), getAllAnnouncements(),
        getAllEvents(), getAllNotes(), getAllEnrollments()
      ]);

      let totalUsers = 0, totalStudents = 0, totalFaculty = 0, totalAdmins = 0;
      if (usersRes.status === 'fulfilled' && usersRes.value?.data?.success) {
        const users = usersRes.value.data.users || [];
        totalUsers = users.length;
        totalStudents = users.filter(user => user.role === 'student').length;
        totalFaculty = users.filter(user => user.role === 'faculty').length;
        totalAdmins = users.filter(user => user.role === 'admin').length;
      }

      setStats({
        totalUsers, totalStudents, totalFaculty, totalAdmins,
        totalCourses: coursesRes.status === 'fulfilled' ? (coursesRes.value.data.courses?.length || 0) : 0,
        totalAnnouncements: announcementsRes.status === 'fulfilled' ? (announcementsRes.value.data.announcements?.length || 0) : 0,
        totalEvents: eventsRes.status === 'fulfilled' ? (eventsRes.value.data.events?.length || 0) : 0,
        totalEnrollments: enrollmentsRes.status === 'fulfilled' ? (enrollmentsRes.value.data.enrollments?.length || 0) : 0,
        totalNotes: notesRes.status === 'fulfilled' ? (notesRes.value.data.notes?.length || 0) : 0
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecentActivity = async () => {
    try {
      const response = await getAllActivityLogs();
      if (response?.data?.success) {
        const activities = response.data.logs.slice(0, 5).map(log => ({
          icon: getActivityIcon(log.action, log.entityType),
          text: formatActivityDescription(log.action, log.entityType, log.description),
          user: log.user,
          time: new Date(log.timestamp).toLocaleString(),
          userRole: log.userRole
        }));
        setRecentActivities(activities);
      }
    } catch (error) {
      setRecentActivities([]);
    }
  };

  const getActivityIcon = (action, entityType) => {
    if (action === 'login' || action === 'login_failed') return FaUserGraduate;
    if (entityType === 'announcement') return FaBullhorn;
    if (entityType === 'course') return FaBook;
    if (entityType === 'event') return FaCalendarAlt;
    if (entityType === 'notes') return FaStickyNote;
    if (entityType === 'enrollment') return FaClipboardList;
    if (entityType === 'user') return FaUsers;
    return FaDatabase;
  };

  const formatActivityDescription = (action, entityType, description) => {
    if (description) return description;
    if (action === 'login') return 'User logged in successfully';
    if (action === 'login_failed') return 'Failed login attempt';
    if (action === 'CREATE') return `Created new ${entityType}`;
    if (action === 'UPDATE') return `Updated ${entityType}`;
    if (action === 'DELETE') return `Deleted ${entityType}`;
    return `${action} ${entityType}`;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#f8fafc]">
        <div className="relative w-24 h-24">
          <div className="absolute inset-0 rounded-full border-t-4 border-blue-500 animate-spin"></div>
          <div className="absolute inset-2 rounded-full border-r-4 border-purple-500 animate-spin" style={{ animationDirection: 'reverse' }}></div>
          <div className="absolute inset-4 rounded-full border-b-4 border-indigo-500 animate-spin"></div>
        </div>
      </div>
    );
  }

  const statCards = [
    { title: "Total Users", value: stats.totalUsers, icon: FaUsers, color: "from-blue-500 to-cyan-400", sub: `${stats.totalStudents} Students` },
    { title: "Active Courses", value: stats.totalCourses, icon: FaBook, color: "from-purple-500 to-indigo-500", sub: "Available Programs" },
    { title: "Enrollments", value: stats.totalEnrollments, icon: FaClipboardList, color: "from-pink-500 to-rose-400", sub: "Active Submissions" },
    { title: "Study Notes", value: stats.totalNotes, icon: FaStickyNote, color: "from-amber-400 to-orange-500", sub: "Uploaded Resources" },
    { title: "Events", value: stats.totalEvents, icon: FaCalendarAlt, color: "from-emerald-400 to-teal-500", sub: "Upcoming Activities" },
    { title: "Announcements", value: stats.totalAnnouncements, icon: FaBullhorn, color: "from-red-500 to-rose-600", sub: "System Broadcasts" }
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-24 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-400/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 tracking-tight mb-2">
              Admin Command Center
            </h1>
            <p className="text-gray-500 font-medium">Monitor system metrics and manage campus operations in real-time.</p>
          </div>
          <div className="flex gap-3">
            <button className="p-3 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all text-gray-600 hover:text-blue-600">
              <FaBell className="w-5 h-5" />
            </button>
            <button
              onClick={() => navigate('/user-management')}
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-[0_0_20px_rgba(79,70,229,0.4)] transition-all transform hover:-translate-y-0.5"
            >
              <FaUserPlus className="mr-2" /> Manage Users
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {statCards.map((stat, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.1)] transition-all duration-300 transform hover:-translate-y-1 group">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 font-medium mb-1">{stat.title}</p>
                  <h3 className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</h3>
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{stat.sub}</span>
                </div>
                <div className={`p-4 rounded-2xl bg-gradient-to-br ${stat.color} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Areas */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Recent Activity Timeline */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600"><FaBolt className="w-4 h-4" /></div>
                  <h2 className="text-xl font-bold text-gray-800">Live Activity Log</h2>
                </div>
                <button
                  onClick={() => navigate('/activity-logs')}
                  className="text-sm font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 group"
                >
                  View All <FaArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              <div className="p-6">
                {recentActivities.length > 0 ? (
                  <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-blue-200 before:to-transparent">
                    {recentActivities.map((activity, index) => (
                      <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                        {/* Icon Marker */}
                        <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-blue-100 text-blue-600 shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                          <activity.icon className="w-4 h-4" />
                        </div>
                        {/* Content Card */}
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-gray-100 bg-white shadow-sm group-hover:shadow-md transition-all">
                          <div className="flex flex-col gap-1">
                            <span className="text-sm font-bold text-gray-800">{activity.text}</span>
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                              <span className="font-semibold text-blue-600">{activity.user}</span>
                              <span className="px-2 py-0.5 bg-gray-100 rounded-md uppercase text-[10px] tracking-wide">{activity.userRole}</span>
                              <span>• {activity.time}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                      <FaDatabase className="w-8 h-8 text-gray-300" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-800">No recent activity</h3>
                    <p className="text-gray-500 max-w-sm mt-2">The system is quiet right now. Actions taken by users will be recorded here.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Quick Actions Panel */}
          <div>
            <div className="bg-white rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden sticky top-28">
              <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                <h2 className="text-xl font-bold text-gray-800">Quick Tools</h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { title: "Demo Requests", icon: FaClipboardList, color: "text-blue-600", bg: "bg-blue-50", hover: "hover:border-blue-200 hover:bg-blue-50/50", route: '/admin/demo-requests' },
                    { title: "Manage Users", icon: FaUsers, color: "text-blue-600", bg: "bg-blue-50", hover: "hover:border-blue-200 hover:bg-blue-50/50", route: '/user-management' },
                    { title: "Add New User", icon: FaUserPlus, color: "text-emerald-600", bg: "bg-emerald-50", hover: "hover:border-emerald-200 hover:bg-emerald-50/50", route: '/user-management' },
                    { title: "Manage Courses", icon: FaBook, color: "text-purple-600", bg: "bg-purple-50", hover: "hover:border-purple-200 hover:bg-purple-50/50", route: '/courses' },
                    { title: "System Logs", icon: FaChartBar, color: "text-orange-600", bg: "bg-orange-50", hover: "hover:border-orange-200 hover:bg-orange-50/50", route: '/activity-logs' }
                  ].map((action, idx) => (
                    <button
                      key={idx}
                      onClick={() => navigate(action.route)}
                      className={`flex items-center gap-4 p-4 rounded-xl border border-transparent ${action.hover} transition-all duration-200 text-left w-full group`}
                    >
                      <div className={`p-3 rounded-lg ${action.bg} ${action.color} group-hover:scale-110 transition-transform`}>
                        <action.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800">{action.title}</h4>
                        <p className="text-xs text-gray-500 mt-0.5">Click to configure</p>
                      </div>
                      <FaArrowRight className="w-4 h-4 text-gray-300 group-hover:text-gray-500 group-hover:translate-x-1 transition-all" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

