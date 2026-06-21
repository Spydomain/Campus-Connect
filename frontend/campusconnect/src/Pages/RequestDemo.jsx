import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { submitDemoRequest } from '../API/API';
import toast from 'react-hot-toast';

const RequestDemo = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    institution: '',
    purpose: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await submitDemoRequest(formData);
      if (response.data.success) {
        toast.success("Demo request submitted successfully! We will contact you soon.");
        setFormData({ name: '', email: '', institution: '', purpose: '' });
        setTimeout(() => navigate('/'), 2000);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to submit demo request.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-20 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-3xl">
        <div className="flex justify-center mb-10">
          <img 
            src="/Campus.png" 
            alt="CampusConnect" 
            className="h-24 md:h-28 w-auto object-contain cursor-pointer transition-transform duration-300 hover:scale-105" 
            onClick={() => navigate('/')} 
          />
        </div>
        <h2 className="mt-2 text-center text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight">
          Request a Demo
        </h2>
        <p className="mt-6 text-center text-xl text-gray-600 font-medium">
          See how CampusConnect can transform your institution.
        </p>
      </div>

      <div className="mt-12 sm:mx-auto sm:w-full sm:max-w-3xl">
        <div className="bg-white py-14 px-8 shadow-2xl sm:rounded-[2.5rem] sm:px-20 border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-10">
            <div>
              <label className="block text-lg font-bold text-gray-800 mb-3">Full Name</label>
              <input 
                type="text" 
                required 
                className="appearance-none block w-full px-6 py-5 border-2 border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 text-lg transition-all"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            
            <div>
              <label className="block text-lg font-bold text-gray-800 mb-3">Institutional Email</label>
              <input 
                type="email" 
                required 
                className="appearance-none block w-full px-6 py-5 border-2 border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 text-lg transition-all"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-lg font-bold text-gray-800 mb-3">Institution Name</label>
              <input 
                type="text" 
                required 
                className="appearance-none block w-full px-6 py-5 border-2 border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 text-lg transition-all"
                value={formData.institution}
                onChange={(e) => setFormData({...formData, institution: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-lg font-bold text-gray-800 mb-3">Purpose of Demo</label>
              <textarea 
                required 
                rows="5"
                className="appearance-none block w-full px-6 py-5 border-2 border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 text-lg resize-none transition-all"
                placeholder="E.g., Looking to replace our current LMS..."
                value={formData.purpose}
                onChange={(e) => setFormData({...formData, purpose: e.target.value})}
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full flex justify-center py-5 px-8 border border-transparent rounded-2xl shadow-xl text-xl font-extrabold text-white bg-blue-600 hover:bg-blue-700 hover:shadow-blue-500/30 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-all transform hover:-translate-y-1 mt-6"
            >
              {loading ? "Submitting..." : "Submit Request"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RequestDemo;
