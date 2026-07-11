import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import {
  FaHome, FaBullhorn, FaCalendarAlt, FaBook, FaStickyNote,
  FaUserGraduate, FaSignInAlt, FaSignOutAlt, FaUserPlus, FaTimes,
  FaUser, FaCog, FaTachometerAlt, FaArrowRight, FaBriefcase,
  FaChevronDown, FaBars, FaParking, FaUtensils
} from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef(null);

  // Get user data with debugging
  const token = localStorage.getItem('token');
  const userData = localStorage.getItem('user');
  let user = null;
  
  if (userData) {
    try {
      user = JSON.parse(userData);
    } catch (err) {
      console.error("Error parsing user data:", err);
    }
  }

  // If no user in localStorage but token exists, try to decode token
  if (!user && token) {
    try {
      const decode = jwtDecode(token);
      user = {
        id: decode.id,
        username: decode.username,
        name: decode.username,
        email: decode.email,
        role: decode.role
      };
      localStorage.setItem("user", JSON.stringify(user));
    } catch (err) {
      console.error("Invalid token:", err);
    }
  }

  const role = user?.role;

  // Track window scroll to trigger style transitions
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle click outside of the user dropdown menu to close it
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Get user's dashboard route based on role
  const getDashboardRoute = () => {
    switch (role) {
      case 'admin':
        return '/admindashboard';
      case 'faculty':
        return '/facultydashboard';
      case 'student':
        return '/studentdashboard';
      case 'guard':
        return '/guard-dashboard';
      case 'cafeteria_staff':
        return '/cafeteria-staff';
      default:
        return '/dashboard';
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
    setOpen(false);
  };

  const getBadgeStyles = (role) => {
    switch (role) {
      case 'admin':
        return 'bg-rose-50 text-rose-700 border-rose-200/50';
      case 'faculty':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200/50';
      case 'student':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200/50';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200/50';
    }
  };

  const getInitials = (name) => {
    if (!name) return "U";
    return name.charAt(0).toUpperCase();
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-lg border-b border-slate-200/50 shadow-md shadow-slate-100/50 h-16"
          : "bg-white/60 backdrop-blur-sm border-b border-transparent h-20"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between h-full px-6">
        {/* Left: Logo & Brand */}
        <div className="flex-1 md:flex-initial md:w-[15%] flex items-center justify-start">
          <button 
            onClick={() => {
              if (role === 'admin') navigate('/admindashboard');
              else if (role === 'student') navigate('/studentdashboard');
              else if (role === 'faculty') navigate('/facultydashboard');
              else navigate('/');
            }}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <img
              src="/logo.png"
              alt="CampusConnect LOGO"
              style={{ width: scrolled ? '36px' : '44px', height: 'auto' }}
              className="block hover:opacity-90 transition-all duration-300 drop-shadow-sm"
            />
            <span className={`font-bold text-slate-800 tracking-tight transition-all duration-300 group-hover:text-indigo-600 ${scrolled ? 'text-lg' : 'text-xl'}`}>
              Campus <span className="text-indigo-600">Connect</span>
            </span>
          </button>
        </div>

        {/* Center: Desktop Navigation Links */}
        <div className="hidden md:flex md:w-3/5 justify-center items-center">
          {!token ? (
            <div className="flex space-x-1">
              <a
                href="/#features"
                className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors px-3 py-2 rounded-xl hover:bg-slate-50/50"
              >
                Platform
              </a>
              <a
                href="/#solutions"
                className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors px-3 py-2 rounded-xl hover:bg-slate-50/50"
              >
                Solutions
              </a>
              <a
                href="/#audience"
                className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors px-3 py-2 rounded-xl hover:bg-slate-50/50"
              >
                Audience
              </a>
            </div>
          ) : (
            <div className="flex items-center gap-0.5">
              {[
                ...(role === 'guard'
                  ? [
                      { path: getDashboardRoute(), label: "Dashboard", icon: <FaTachometerAlt /> },
                      { path: "/parking", label: "Parking", icon: <FaParking /> },
                    ]
                  : role === 'cafeteria_staff'
                  ? [
                      { path: getDashboardRoute(), label: "Dashboard", icon: <FaTachometerAlt /> },
                      { path: "/cafeteria", label: "Cafeteria", icon: <FaUtensils /> },
                    ]
                  : [
                      { path: getDashboardRoute(), label: "Dashboard", icon: <FaTachometerAlt /> },
                      { path: "/announcements", label: "Announcements", icon: <FaBullhorn /> },
                      { path: "/events", label: "Events", icon: <FaCalendarAlt /> },
                      { path: "/courses", label: "Courses", icon: <FaBook /> },
                      { path: "/opportunities", label: "Opportunities", icon: <FaBriefcase /> },
                      { path: "/notes", label: "Notes", icon: <FaStickyNote /> },
                      { path: "/enrollments", label: "Enrollments", icon: <FaUserGraduate /> },
                      { path: "/parking", label: "Parking", icon: <FaParking /> },
                      { path: "/cafeteria", label: "Cafeteria", icon: <FaUtensils /> },
                    ]
                ),
              ].map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-1 px-2 py-1.5 rounded-lg text-[12px] font-medium transition-all duration-200 whitespace-nowrap ${
                    isActive(item.path)
                      ? "text-indigo-600 bg-indigo-50/80 shadow-xs shadow-indigo-100/10"
                      : "text-slate-600 hover:text-indigo-600 hover:bg-slate-50/60"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Right: Actions */}
        <div className="hidden md:flex md:w-[20%] justify-end items-center">
          {!token ? (
            <div className="flex items-center gap-4">
              <Link
                to="/login"
                className="text-sm font-semibold text-slate-600 hover:text-indigo-600 hover:bg-slate-50/80 px-4 py-2.5 rounded-xl transition-all"
              >
                Sign in
              </Link>
              <Link
                to="/request-demo"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-medium text-sm shadow-sm shadow-indigo-500/10 hover:shadow-md hover:shadow-indigo-500/20 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
              >
                Request Demo <FaArrowRight className="w-3 h-3" />
              </Link>
            </div>
          ) : (
            /* Profile Dropdown Trigger */
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl hover:bg-slate-100/60 transition-all border border-transparent hover:border-slate-200/50 cursor-pointer text-left focus:outline-hidden"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-blue-500 text-white font-semibold flex items-center justify-center text-sm shadow-xs border border-indigo-100/20">
                  {getInitials(user?.username || user?.name)}
                </div>
                <div className="flex flex-col pr-1">
                  <span className="text-xs font-semibold text-slate-700 leading-3">
                    {user?.username || user?.name || "User"}
                  </span>
                  <span className="text-[10px] text-slate-400 capitalize mt-0.5">
                    {role}
                  </span>
                </div>
                <FaChevronDown className={`w-2.5 h-2.5 text-slate-400 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {dropdownOpen && (
                <div className="absolute right-0 mt-3 w-64 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/80 shadow-xl py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  {/* User Profile Summary */}
                  <div className="px-4 py-2 border-b border-slate-100 mb-2">
                    <p className="text-sm font-semibold text-slate-800 leading-4">
                      {user?.username || user?.name || "User"}
                    </p>
                    <p className="text-xs text-slate-500 truncate mt-1">
                      {user?.email || "No email linked"}
                    </p>
                    <div className="mt-2.5">
                      <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full border ${getBadgeStyles(role)}`}>
                        {role}
                      </span>
                    </div>
                  </div>
                  {/* Menu links */}
                  <div className="px-2 space-y-0.5">
                    <Link 
                      to={getDashboardRoute()} 
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-sm text-slate-700 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-colors"
                    >
                      <FaTachometerAlt className="text-slate-400 w-4 h-4" /> Dashboard
                    </Link>
                    {(role === 'admin' || role === 'student' || role === 'faculty') && (
                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          if (role === 'admin') navigate('/admin-profile');
                          else if (role === 'student') navigate('/student-profile');
                          else if (role === 'faculty') navigate('/faculty-profile');
                        }}
                        className="flex items-center gap-2.5 w-full px-3 py-2 text-sm text-slate-700 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-colors text-left cursor-pointer"
                      >
                        <FaCog className="text-slate-400 w-4 h-4" /> Profile Settings
                      </button>
                    )}
                  </div>
                  {/* Divider */}
                  <div className="border-t border-slate-100 my-2"></div>
                  {/* Logout option */}
                  <div className="px-2">
                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        handleLogout();
                      }}
                      className="flex items-center gap-2.5 w-full px-3 py-2 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors text-left font-medium cursor-pointer"
                    >
                      <FaSignOutAlt className="w-4 h-4" /> Log out
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile toggle button */}
        <button
          onClick={() => setOpen(true)}
          className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer text-xl"
        >
          <FaBars />
        </button>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-white/95 backdrop-blur-md border-l border-slate-200/50 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        } md:hidden`}
      >
        <div className="flex justify-between items-center px-6 py-5 border-b border-slate-100">
          <span className="font-bold text-slate-800 text-lg">Menu</span>
          <button
            onClick={() => setOpen(false)}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors text-lg cursor-pointer"
          >
            <FaTimes />
          </button>
        </div>
        <div className="flex flex-col p-6 space-y-4">
          {!token ? (
            <div className="flex flex-col space-y-3">
              <Link
                to="/login"
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-colors text-sm"
                onClick={() => setOpen(false)}
              >
                <FaSignInAlt /> Login
              </Link>
              <Link
                to="/request-demo"
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold hover:opacity-95 transition-all text-sm"
                onClick={() => setOpen(false)}
              >
                Request Demo
              </Link>
            </div>
          ) : (
            <>
              {/* User profile in Mobile */}
              {user && (
                <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-100 mb-2">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-blue-500 text-white font-semibold flex items-center justify-center shadow-xs border border-indigo-100/20">
                      {getInitials(user.username || user.name)}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-slate-800 leading-4">{user.username || user.name}</span>
                      <span className="text-xs text-slate-400 mt-0.5 truncate max-w-[150px]">{user.email || 'No email'}</span>
                    </div>
                  </div>
                  <div className="mt-3">
                    <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full border ${getBadgeStyles(role)}`}>
                      {user.role}
                    </span>
                  </div>
                </div>
              )}
              
              {/* Menu Links */}
              <div className="flex flex-col space-y-1">
                {(role === 'guard'
                  ? [
                      { path: getDashboardRoute(), label: "Dashboard", icon: <FaTachometerAlt /> },
                      { path: "/parking", label: "Parking", icon: <FaParking /> },
                    ]
                  : role === 'cafeteria_staff'
                  ? [
                      { path: getDashboardRoute(), label: "Dashboard", icon: <FaTachometerAlt /> },
                      { path: "/cafeteria", label: "Cafeteria", icon: <FaUtensils /> },
                    ]
                  : [
                      { path: getDashboardRoute(), label: "Dashboard", icon: <FaTachometerAlt /> },
                      { path: "/announcements", label: "Announcements", icon: <FaBullhorn /> },
                      { path: "/events", label: "Events", icon: <FaCalendarAlt /> },
                      { path: "/courses", label: "Courses", icon: <FaBook /> },
                      { path: "/opportunities", label: "Opportunities", icon: <FaBriefcase /> },
                      { path: "/notes", label: "Notes", icon: <FaStickyNote /> },
                      { path: "/enrollments", label: "Enrollments", icon: <FaUserGraduate /> },
                      { path: "/parking", label: "Parking", icon: <FaParking /> },
                      { path: "/cafeteria", label: "Cafeteria", icon: <FaUtensils /> },
                    ]
                ).map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      isActive(item.path)
                        ? "text-indigo-600 bg-indigo-50/60"
                        : "text-slate-600 hover:text-indigo-600 hover:bg-slate-50/50"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>

              <div className="border-t border-slate-100 my-2"></div>
              
              {/* Profile and Settings in Mobile */}
              {role === 'admin' && (
                <Link to="/admin-profile" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-slate-50/50" onClick={() => setOpen(false)}>
                  <FaCog /> Admin Profile
                </Link>
              )}
              {role === 'student' && (
                <Link to="/student-profile" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-slate-50/50" onClick={() => setOpen(false)}>
                  <FaCog /> Student Profile
                </Link>
              )}
              {role === 'faculty' && (
                <Link to="/faculty-profile" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-slate-50/50" onClick={() => setOpen(false)}>
                  <FaCog /> Faculty Profile
                </Link>
              )}

              {role === "admin" && (
                <Link to="/register" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-slate-50/50" onClick={() => setOpen(false)}>
                  <FaUserPlus /> Register Users
                </Link>
              )}
              
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 transition-colors text-left"
              >
                <FaSignOutAlt /> Logout
              </button>
            </>
          )}
        </div>
      </div>

      {/* Overlay when sidebar is open */}
      {open && (
        <div
          className="fixed inset-0 z-40 md:hidden bg-slate-900/40 backdrop-blur-xs transition-opacity duration-300"
          onClick={() => setOpen(false)}
        />
      )}
    </div>
  );
};

export default Navbar;