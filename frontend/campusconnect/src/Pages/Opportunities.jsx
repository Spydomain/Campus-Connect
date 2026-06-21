import React, { useState } from 'react';
import { FaBriefcase, FaMapMarkerAlt, FaClock, FaDollarSign, FaExternalLinkAlt, FaSearch, FaFilter } from 'react-icons/fa';

const opportunities = [
  {
    id: 1,
    title: 'Software Engineering Intern',
    company: 'TechCorp Solutions',
    type: 'Internship',
    location: 'Remote',
    stipend: '$3000/month',
    deadline: 'July 15, 2026',
    description: 'Join our core infrastructure team as an intern and work on highly scalable distributed systems. Must be proficient in React, Node.js, and have a good understanding of database architecture.',
    tags: ['React', 'Node.js', 'AWS'],
    color: 'from-blue-500 to-indigo-500'
  },
  {
    id: 2,
    title: 'Data Science Fellowship',
    company: 'Global Analytics Inc',
    type: 'Fellowship',
    location: 'New York, NY',
    stipend: '$5000/month',
    deadline: 'August 1, 2026',
    description: 'A 6-month fellowship focused on predictive modeling and machine learning. You will be paired with a senior mentor to build models that predict consumer trends.',
    tags: ['Python', 'Machine Learning', 'SQL'],
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 3,
    title: 'UI/UX Design Associate',
    company: 'Creative Studio X',
    type: 'Full-time',
    location: 'San Francisco, CA',
    stipend: '$85k - $100k/year',
    deadline: 'Rolling',
    description: 'We are looking for a passionate designer to help craft intuitive, beautiful enterprise software. Proficiency in Figma and understanding of modern web design required.',
    tags: ['Figma', 'UI/UX', 'Wireframing'],
    color: 'from-emerald-400 to-teal-500'
  },
  {
    id: 4,
    title: 'Cybersecurity Analyst Intern',
    company: 'SecureNet',
    type: 'Internship',
    location: 'Hybrid (London)',
    stipend: '£2500/month',
    deadline: 'June 30, 2026',
    description: 'Help secure our global network. You will be conducting penetration testing, monitoring logs, and assisting in compliance audits. Great opportunity to learn from industry experts.',
    tags: ['Security', 'Linux', 'Network'],
    color: 'from-orange-400 to-red-500'
  }
];

const Opportunities = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');

  const filteredOpps = opportunities.filter(opp => {
    const matchesSearch = opp.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          opp.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'All' || opp.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-24 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      {/* Decorative background blur */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-400/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-400/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600 tracking-tight mb-4">
            Career Opportunities
          </h1>
          <p className="text-xl text-gray-600 font-medium max-w-2xl mx-auto">
            Discover internships, fellowships, and full-time roles curated exclusively for CampusConnect students.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white rounded-2xl shadow-xl p-4 mb-12 border border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-1/2">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by role or company..."
              className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-100 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all text-gray-800 font-medium outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="relative w-full md:w-auto flex-shrink-0">
            <FaFilter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <select 
              className="w-full md:w-48 pl-12 pr-10 py-4 rounded-xl border-2 border-gray-100 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all text-gray-800 font-medium outline-none appearance-none cursor-pointer bg-white"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="All">All Types</option>
              <option value="Internship">Internships</option>
              <option value="Full-time">Full-time Roles</option>
              <option value="Fellowship">Fellowships</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
        </div>

        {/* Opportunities Grid */}
        {filteredOpps.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {filteredOpps.map((opp) => (
              <div key={opp.id} className="bg-white rounded-[2rem] shadow-lg hover:shadow-2xl border border-gray-100 p-8 transition-all duration-300 transform hover:-translate-y-2 group relative overflow-hidden">
                {/* Decorative Gradient Line */}
                <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${opp.color}`}></div>
                
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold text-white bg-gradient-to-r ${opp.color} shadow-md mb-4`}>
                      {opp.type}
                    </span>
                    <h2 className="text-3xl font-extrabold text-gray-900 leading-tight mb-2 group-hover:text-blue-600 transition-colors">
                      {opp.title}
                    </h2>
                    <div className="flex items-center text-lg font-semibold text-gray-600">
                      <FaBriefcase className="mr-2 text-blue-500" />
                      {opp.company}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center text-gray-600 bg-gray-50 px-4 py-3 rounded-xl">
                    <FaMapMarkerAlt className="text-indigo-500 mr-3 text-lg" />
                    <span className="font-medium">{opp.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600 bg-gray-50 px-4 py-3 rounded-xl">
                    <FaDollarSign className="text-emerald-500 mr-3 text-lg" />
                    <span className="font-medium">{opp.stipend}</span>
                  </div>
                  <div className="col-span-2 flex items-center text-gray-600 bg-orange-50 px-4 py-3 rounded-xl">
                    <FaClock className="text-orange-500 mr-3 text-lg" />
                    <span className="font-medium text-orange-800">Apply by: {opp.deadline}</span>
                  </div>
                </div>

                <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                  {opp.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {opp.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-sm font-semibold border border-gray-200">
                      {tag}
                    </span>
                  ))}
                </div>

                <button className="w-full py-4 rounded-xl font-bold text-lg bg-gray-900 text-white hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/30 transition-all flex items-center justify-center gap-2 group-hover:scale-[1.02]">
                  Apply Now <FaExternalLinkAlt className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl shadow-lg border border-gray-100">
            <div className="text-gray-300 mb-4 flex justify-center"><FaSearch className="w-16 h-16" /></div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No opportunities found</h3>
            <p className="text-gray-500 text-lg">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Opportunities;
