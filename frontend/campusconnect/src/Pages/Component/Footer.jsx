import React from "react";
import { Link } from "react-router-dom";
import { FaTwitter, FaGithub, FaLinkedinIn, FaInstagram, FaArrowUp, FaHeart } from "react-icons/fa";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-8 relative overflow-hidden">
      {/* Decorative top border glow */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
        {/* Brand Section */}
        <div className="md:col-span-5 flex flex-col space-y-4">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="CampusConnect Logo"
              className="w-10 h-auto drop-shadow-sm brightness-110"
            />
            <span className="text-xl font-bold text-white tracking-tight">
              Campus <span className="text-indigo-400">Connect</span>
            </span>
          </div>
          <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
            The modern unified platform for campus management, communication, and resource sharing. Bringing student, faculty, and administration operations into a single cohesive experience.
          </p>
          <div className="flex items-center space-x-3 pt-2">
            {[
              { icon: <FaTwitter />, url: "#", label: "Twitter" },
              { icon: <FaGithub />, url: "#", label: "GitHub" },
              { icon: <FaLinkedinIn />, url: "#", label: "LinkedIn" },
              { icon: <FaInstagram />, url: "#", label: "Instagram" },
            ].map((social, idx) => (
              <a
                key={idx}
                href={social.url}
                aria-label={social.label}
                className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-indigo-600 hover:text-white border border-slate-800 hover:border-indigo-500 transition-all flex items-center justify-center text-sm"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Platform Links */}
        <div className="md:col-span-2 flex flex-col space-y-3">
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Platform</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/#features" className="hover:text-white transition-colors">
                Features
              </a>
            </li>
            <li>
              <a href="/#solutions" className="hover:text-white transition-colors">
                Solutions
              </a>
            </li>
            <li>
              <a href="/#audience" className="hover:text-white transition-colors">
                Audience
              </a>
            </li>
            <li>
              <Link to="/request-demo" className="hover:text-white transition-colors">
                Request Demo
              </Link>
            </li>
          </ul>
        </div>

        {/* Portal Links */}
        <div className="md:col-span-2 flex flex-col space-y-3">
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/announcements" className="hover:text-white transition-colors">
                Announcements
              </Link>
            </li>
            <li>
              <Link to="/events" className="hover:text-white transition-colors">
                Events
              </Link>
            </li>
            <li>
              <Link to="/courses" className="hover:text-white transition-colors">
                Courses
              </Link>
            </li>
            <li>
              <Link to="/opportunities" className="hover:text-white transition-colors">
                Opportunities
              </Link>
            </li>
            <li>
              <Link to="/notes" className="hover:text-white transition-colors">
                Notes
              </Link>
            </li>
          </ul>
        </div>

        {/* Support Section */}
        <div className="md:col-span-3 flex flex-col space-y-3">
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Support</h4>
          <p className="text-slate-400 text-sm leading-relaxed">
            Need help? Reach out to our campus administrator or contact support.
          </p>
          <div className="pt-2">
            <span className="text-xs text-slate-500 uppercase font-semibold block mb-1">Support Email</span>
            <a href="mailto:support@campusconnect.edu" className="text-sm text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
              support@campusconnect.edu
            </a>
          </div>
        </div>
      </div>

      {/* Separator */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="border-t border-slate-900 my-8"></div>
      </div>

      {/* Bottom Row */}
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 text-center md:text-left">
          <span>&copy; {new Date().getFullYear()} CampusConnect. All rights reserved.</span>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
        <div className="flex items-center gap-4 mt-2 md:mt-0">
          <span className="flex items-center gap-1.5 text-slate-500">
            Made with <FaHeart className="text-rose-500 w-3 h-3 animate-pulse" /> for Education
          </span>
          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-indigo-600 hover:text-white border border-slate-800 hover:border-indigo-500 transition-all flex items-center justify-center cursor-pointer shadow-xs"
          >
            <FaArrowUp className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
