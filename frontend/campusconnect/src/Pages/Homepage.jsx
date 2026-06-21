import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaGraduationCap, FaChalkboardTeacher, FaUniversity, 
  FaCoffee, FaCar, FaRegCalendarAlt, FaComments, 
  FaBookOpen, FaChartLine, FaShieldAlt, FaArrowRight, FaCheckCircle, FaBullhorn, FaPlay
} from 'react-icons/fa';

const Homepage = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  let user = null;
  try {
    const userData = localStorage.getItem('user');
    if (userData && userData !== 'undefined') {
      user = JSON.parse(userData);
    }
  } catch (e) {
    console.error('Error parsing user data:', e);
  }

  const handleCtaClick = () => {
    if (token && user) {
      if (user.role === 'admin') navigate('/admindashboard');
      else if (user.role === 'faculty') navigate('/facultydashboard');
      else if (user.role === 'student') navigate('/studentdashboard');
      else navigate('/dashboard');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] font-sans text-gray-900 overflow-x-hidden selection:bg-blue-200">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 h-[800px] w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      {/* Hero Section */}
      <div className="relative z-10 pt-32 pb-20 lg:pt-40 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-6 leading-tight">
            The Operating System <br className="hidden md:block" />
            for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Modern Campuses</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg md:text-xl text-gray-500 mx-auto mb-10 leading-relaxed font-medium">
            Unify academics, communication, and campus services in one beautiful ecosystem. Stop juggling platforms and start connecting your campus.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 items-center">
            <button 
              onClick={handleCtaClick}
              className="w-full sm:w-auto px-8 py-3.5 text-base font-semibold rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-blue-500/25 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              {token ? 'Go to Dashboard' : 'Access Portal'} <FaArrowRight />
            </button>
            <button 
              onClick={() => navigate('/request-demo')}
              className="w-full sm:w-auto px-8 py-3.5 text-base font-semibold rounded-xl text-gray-700 bg-white border border-gray-200 hover:border-gray-300 hover:bg-gray-50 shadow-sm transition-all flex items-center justify-center gap-2"
            >
              Request Demo
            </button>
          </div>
        </div>

        {/* Hero Visual (Pure CSS Glassmorphic Dashboard UI) */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#fafafa] z-20 h-full w-full pointer-events-none translate-y-32"></div>
          
          <div className="relative h-[400px] w-full flex justify-center perspective-1000">
            {/* Aurora Background Effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 rounded-full blur-[100px] opacity-30 animate-[pulse_8s_ease-in-out_infinite]"></div>
            
            {/* Main Floating Card */}
            <div className="absolute z-10 w-[600px] bg-white/70 backdrop-blur-xl border border-white/80 shadow-2xl rounded-2xl p-6 transform rotate-x-12 hover:rotate-x-0 hover:-translate-y-4 transition-all duration-700">
              <div className="flex justify-between items-center mb-6">
                <div className="flex gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <FaUniversity className="text-blue-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Campus Overview</h3>
                    <p className="text-xs text-gray-500">Live system status</p>
                  </div>
                </div>
                <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Optimal</div>
              </div>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-white/60 p-4 rounded-xl border border-white">
                  <div className="text-gray-500 text-xs font-medium mb-1">Active Students</div>
                  <div className="text-2xl font-bold text-gray-900">14,205</div>
                  <div className="text-xs text-green-600 mt-1">+12% this week</div>
                </div>
                <div className="bg-white/60 p-4 rounded-xl border border-white">
                  <div className="text-gray-500 text-xs font-medium mb-1">Live Classes</div>
                  <div className="text-2xl font-bold text-gray-900">342</div>
                  <div className="text-xs text-blue-600 mt-1">Currently ongoing</div>
                </div>
                <div className="bg-white/60 p-4 rounded-xl border border-white">
                  <div className="text-gray-500 text-xs font-medium mb-1">Cafeteria</div>
                  <div className="text-2xl font-bold text-gray-900">Moderate</div>
                  <div className="text-xs text-amber-600 mt-1">45 min wait time</div>
                </div>
              </div>
              <div className="h-24 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100 relative overflow-hidden">
                <svg className="absolute bottom-0 w-full h-16" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path d="M0,100 C20,20 50,80 100,0 L100,100 Z" fill="#3B82F6" opacity="0.1" />
                  <path d="M0,100 C30,60 60,40 100,20 L100,100 Z" fill="#4F46E5" opacity="0.2" />
                </svg>
              </div>
            </div>

            {/* Side Floating Card 1 */}
            <div className="absolute z-0 left-[10%] top-12 w-64 bg-white/60 backdrop-blur-md border border-white/50 shadow-xl rounded-xl p-4 transform -rotate-12 hover:-rotate-6 hover:-translate-y-2 transition-all duration-500">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <FaBookOpen className="text-purple-600 text-sm" />
                </div>
                <div className="font-bold text-sm text-gray-800">Latest Notes</div>
              </div>
              <div className="space-y-2">
                <div className="h-2 bg-gray-200/60 rounded w-full"></div>
                <div className="h-2 bg-gray-200/60 rounded w-3/4"></div>
                <div className="h-2 bg-gray-200/60 rounded w-5/6"></div>
              </div>
            </div>

            {/* Side Floating Card 2 */}
            <div className="absolute z-0 right-[10%] top-20 w-64 bg-white/60 backdrop-blur-md border border-white/50 shadow-xl rounded-xl p-4 transform rotate-12 hover:rotate-6 hover:-translate-y-2 transition-all duration-500">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <FaCoffee className="text-emerald-600 text-sm" />
                </div>
                <div className="font-bold text-sm text-gray-800">Order Ready</div>
              </div>
              <div className="flex gap-2">
                <div className="w-12 h-12 bg-gray-200/60 rounded-lg"></div>
                <div className="space-y-2 flex-1 pt-1">
                  <div className="h-2 bg-gray-200/60 rounded w-full"></div>
                  <div className="h-2 bg-gray-200/60 rounded w-1/2"></div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Modern Bento Grid Features */}
      <div id="features" className="py-24 relative z-20 bg-white border-t border-gray-100 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 md:text-center max-w-3xl mx-auto">
            <h2 className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">Comprehensive Modules</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Everything you need, <br className="hidden md:block"/>nothing you don't.</h3>
            <p className="text-lg text-gray-500">We've eliminated the bloat of traditional LMS platforms to deliver a streamlined, intuitive experience for your entire institution.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
            {/* Large Feature Card (Spans 2 cols) */}
            <div className="md:col-span-2 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-3xl p-8 border border-blue-100/50 flex flex-col justify-between group hover:shadow-lg transition-all duration-300">
              <div>
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 border border-gray-100">
                  <FaChartLine className="text-blue-600 text-xl" />
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-2">Real-time Analytics Dashboard</h4>
                <p className="text-gray-600 max-w-sm">Track engagement, course progress, and cafeteria orders in real-time with beautiful, interactive charts.</p>
              </div>
              {/* CSS Decorative Chart replacing the image */}
              <div className="self-end w-4/5 h-28 bg-white/60 backdrop-blur-md rounded-t-xl border-t border-x border-white/80 p-5 flex items-end gap-3 overflow-hidden shadow-sm">
                {[30, 50, 45, 80, 60, 95, 75, 100].map((h, i) => (
                  <div key={i} className="relative flex-1 h-full flex items-end group/bar">
                    <div className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-sm transition-all duration-700 ease-out hover:opacity-80 cursor-pointer" style={{ height: `${h}%` }}></div>
                    {/* Tooltip on hover */}
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity z-10 whitespace-nowrap">+{h}%</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Standard Feature Card */}
            <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-gray-300 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center mb-6 border border-purple-100">
                  <FaBookOpen className="text-purple-600 text-xl" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Academic Core</h4>
                <p className="text-gray-500 text-sm">Seamless course enrollments, grade management, and secure notes sharing.</p>
              </div>
            </div>

            {/* Standard Feature Card */}
            <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-gray-300 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 border border-emerald-100">
                  <FaCoffee className="text-emerald-600 text-xl" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Smart Campus</h4>
                <p className="text-gray-500 text-sm">Digital food ordering, cafeteria tracking, and parking management system.</p>
              </div>
            </div>

            {/* Large Feature Card (Spans 2 cols) */}
            <div className="md:col-span-2 bg-gray-900 rounded-3xl p-8 border border-gray-800 flex flex-col justify-between group hover:shadow-xl transition-all duration-300 relative overflow-hidden">
              <div className="absolute right-0 top-0 w-64 h-64 bg-blue-500 rounded-full blur-[100px] opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white/10 rounded-2xl backdrop-blur flex items-center justify-center mb-6 border border-white/10">
                  <FaShieldAlt className="text-white text-xl" />
                </div>
                <h4 className="text-2xl font-bold text-white mb-2">Enterprise-Grade Security</h4>
                <p className="text-gray-400 max-w-md">Strict Role-Based Access Control (RBAC), secure file sanitization, and data encryption built in from day one.</p>
              </div>
              <div className="relative z-10 flex gap-4">
                <span className="px-3 py-1 bg-white/10 border border-white/10 rounded-full text-xs text-white/80 font-medium tracking-wide">JWT Auth</span>
                <span className="px-3 py-1 bg-white/10 border border-white/10 rounded-full text-xs text-white/80 font-medium tracking-wide">Path Sanitization</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Value Prop / The Problem */}
      <div id="solutions" className="py-24 bg-[#fafafa] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Why switch to CampusConnect?</h2>
              <p className="text-lg text-gray-600 mb-8">Legacy university portals are fragmented. Students check one app for grades, another for food, and use emails for announcements. We unified it.</p>
              
              <div className="space-y-6">
                {[
                  { icon: FaBullhorn, title: "Centralized Communication", desc: "No more missed emails. Push announcements directly to student dashboards." },
                  { icon: FaCar, title: "Beyond Academics", desc: "Manage parking spots and cafeteria orders, reducing physical queues." },
                  { icon: FaUniversity, title: "Full Administrative Control", desc: "Manage users, track activity logs, and oversee the entire institution from a command center." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center border border-blue-200">
                      <item.icon className="text-blue-600" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900">{item.title}</h4>
                      <p className="text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Visual Right Side */}
            <div className="relative">
              <div className="aspect-square rounded-full bg-blue-50 border border-blue-100 absolute -inset-4 md:-inset-8 -z-10 transform translate-x-8 translate-y-8"></div>
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-200 relative z-10">
                <FaComments className="text-4xl text-blue-600 mb-6 opacity-80" />
                <blockquote className="text-2xl font-semibold text-gray-900 leading-snug mb-6">
                  "CampusConnect brings academics, communication, campus services, and student life together in one unified platform, creating a smarter campus experience."
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                  <div>
                    <div className="font-bold text-gray-900">The Vision</div>
                    <div className="text-sm text-gray-500">Lean Canvas UVP</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Target Audience */}
      <div id="audience" className="py-24 bg-white border-t border-gray-100 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Built For The Entire Campus</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { role: "Students", icon: FaGraduationCap },
              { role: "Faculty Members", icon: FaChalkboardTeacher },
              { role: "Administrators", icon: FaUniversity },
              { role: "Facility Teams", icon: FaShieldAlt }
            ].map((audience, idx) => (
              <div key={idx} className="flex flex-col items-center group">
                <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center mb-4 border border-gray-100 group-hover:bg-blue-50 group-hover:border-blue-200 transition-colors">
                  <audience.icon className="w-8 h-8 text-gray-600 group-hover:text-blue-600 transition-colors" />
                </div>
                <h4 className="font-semibold text-gray-900">{audience.role}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer / Final CTA */}
      <div className="bg-blue-600 py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-500 rounded-full blur-3xl opacity-50 transform translate-x-1/2 -translate-y-1/4 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to transform your institution?</h2>
          <p className="text-blue-100 mb-10 text-lg md:text-xl">Join colleges and universities elevating their campus operations with CampusConnect.</p>
          <button 
            onClick={handleCtaClick}
            className="px-8 py-4 text-base font-bold rounded-xl text-blue-600 bg-white hover:bg-gray-50 shadow-xl transition-all transform hover:-translate-y-1 inline-flex items-center justify-center"
          >
            {token ? 'Enter CampusConnect' : 'Sign in to Portal'}
          </button>
        </div>
      </div>
      
    </div>
  );
};

export default Homepage;
