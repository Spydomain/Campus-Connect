import axios from 'axios';

const ApiFormData = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'multipart/form-data',
    },
});

ApiFormData.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

const Api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Helper function and base URL
const baseURL = "http://localhost:3000";
const getToken = () => localStorage.getItem("token");

// Update the Api configuration with better error handling
Api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    let user = null;
    
    try {
      const userData = localStorage.getItem('user');
      if (userData) {
        user = JSON.parse(userData);
        // Validate user data
        if (!user || typeof user !== 'object') {
          throw new Error('Invalid user data');
        }
      }
    } catch (error) {
      console.error('Error parsing user data in interceptor:', error);
      // Clear corrupted data
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Redirect to login
      window.location.href = '/login';
      return Promise.reject(new Error('Invalid user data'));
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Add user role to headers for backend role verification
    if (user && user.role) {
      config.headers['X-User-Role'] = user.role;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

Api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url || '';
    const status = error.response?.status;
    const msg = error.response?.data?.message || error.message;
    
    console.error('Response Error:', { url, status, message: msg });

    if (status === 401 && !url.includes('/login')) {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const payload = JSON.parse(atob(token.split('.')[1]));
          if (payload.exp * 1000 < Date.now()) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
          }
        } catch (e) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

// Authentication endpoints
export const login = async (data) => {
  try {
    const response = await Api.post('/api/user/login', data);
    if (response.data.success && response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response;
  } catch (error) {
    console.error('Login Error:', error.response?.data || error.message);
    throw error;
  }
};

export const createuser = (data) => Api.post('/api/auth/register', data);

export const changePassword = (data) => Api.post('/api/user/change-password', data);

// Course endpoints
export const getAllCourses = async () => {
  try {
    const response = await Api.get('/api/course/allcourses');
    return response;
  } catch (error) {
    console.error('Error fetching courses:', error);
    throw error;
  }
};

export const getCourseById = async (id) => {
  try {
    const response = await Api.get(`/api/course/course/${id}`);
    return response;
  } catch (error) {
    console.error('Error fetching course:', error);
    throw error;
  }
};

export const createCourse = async (data) => {
  try {
    const response = await Api.post('/api/course/createcourse', data);
    return response;
  } catch (error) {
    console.error('Error creating course:', error);
    throw error;
  }
};

export const updateCourse = async (id, data) => {
  try {
    const response = await Api.put(`/api/course/updatecourse/${id}`, data);
    return response;
  } catch (error) {
    console.error('Error updating course:', error);
    throw error;
  }
};

export const deleteCourse = async (id) => {
  try {
    const response = await Api.delete(`/api/course/deletecourse/${id}`);
    return response;
  } catch (error) {
    console.error('Error deleting course:', error);
    throw error;
  }
};

// Enrollment endpoints
export const getAllEnrollments = async () => {
  try {
    const response = await Api.get('/api/enrollment/all-enrollments');
    return response;
  } catch (error) {
    console.error('Error fetching enrollments:', error);
    throw error;
  }
};

export const getStudentEnrollments = async () => {
  try {
    const response = await Api.get('/api/enrollment/enrollments');
    console.log('Student enrollments API response:', response.data);
    return response;
  } catch (error) {
    console.error('Error fetching student enrollments:', error);
    throw error;
  }
};

export const getCourseEnrollments = async (courseId) => {
  try {
    const response = await Api.get(`/api/enrollment/course-enrollments/${courseId}`);
    return response;
  } catch (error) {
    console.error('Error fetching course enrollments:', error);
    throw error;
  }
};

export const enrollStudent = async (data) => {
  try {
    const response = await Api.post('/api/enrollment/enroll', data);
    return response;
  } catch (error) {
    console.error('Error enrolling student:', error);
    throw error;
  }
};

export const removeEnrollment = async (enrollmentId) => {
  try {
    const response = await Api.delete(`/api/enrollment/remove-enrollment/${enrollmentId}`);
    return response;
  } catch (error) {
    console.error('Error removing enrollment:', error);
    throw error;
  }
};

// Announcement endpoints
export const getAllAnnouncements = async () => {
    try {
        const response = await Api.get('/api/announcement/all');
        return response;
    } catch (error) {
        console.error('Error fetching announcements:', error);
        throw error;
    }
};

export const getAnnouncementById = async (id) => {
    try {
        if (!id || isNaN(id)) {
            throw new Error('Valid announcement ID is required');
        }
        const response = await Api.get(`/api/announcement/${id}`);
        return response;
    } catch (error) {
        console.error('Error fetching announcement:', error);
        throw error;
    }
};

export const createAnnouncement = async (data) => {
    try {
        const response = await Api.post('/api/announcement/create', data);
        return response;
    } catch (error) {
        console.error('Error creating announcement:', error);
        throw error;
    }
};

export const getCourseAnnouncements = async (courseId) => {
    try {
        const response = await Api.get(`/api/announcement/course/${courseId}`);
        return response;
    } catch (error) {
        console.error('Error fetching course announcements:', error);
        throw error;
    }
};

export const getMyAnnouncements = async () => {
    try {
        const response = await Api.get('/api/announcement/my-announcements');
        return response;
    } catch (error) {
        console.error('Error fetching your announcements:', error);
        throw error;
    }
};

export const updateAnnouncement = async (id, data) => {
    try {
        const response = await Api.put(`/api/announcement/update/${id}`, data);
        return response;
    } catch (error) {
        console.error('Error updating announcement:', error);
        throw error;
    }
};

export const deleteAnnouncement = async (id) => {
    try {
        const response = await Api.delete(`/api/announcement/delete/${id}`);
        return response;
    } catch (error) {
        console.error('Error deleting announcement:', error);
        throw error;
    }
};

// Event endpoints
export const getAllEvents = async () => {
  try {
    const response = await Api.get('/api/event/all');
    return response;
  } catch (error) {
    console.error('Error fetching events:', error);
    throw error;
  }
};

export const getEventById = async (eventId) => {
  try {
    if (!eventId) throw new Error('Event ID is required');
    const response = await Api.get(`/api/event/${eventId}`);
    return response;
  } catch (error) {
    console.error('Error fetching event:', error);
    throw error;
  }
};

export const createEvent = async (data) => {
  try {
    const response = await Api.post('/api/event/create', data);
    return response;
  } catch (error) {
    console.error('Error creating event:', error);
    throw error;
  }
};

export const updateEvent = async (id, data) => {
  try {
    if (!id) throw new Error('Event ID is required');
    const response = await Api.put(`/api/event/${id}`, data);
    return response;
  } catch (error) {
    console.error('Error updating event:', error);
    throw error;
  }
};

export const deleteEvent = async (id) => {
  try {
    if (!id) throw new Error('Event ID is required');
    const response = await Api.delete(`/api/event/${id}`);
    return response;
  } catch (error) {
    console.error('Error deleting event:', error);
    throw error;
  }
};

// Notes endpoints
export const getAllNotes = async () => {
  try {
    const response = await Api.get('/api/notes/all');
    return response;
  } catch (error) {
    console.error('Error fetching notes:', error);
    throw error;
  }
};

export const getCourseNotes = async (courseId) => {
  try {
    const response = await Api.get(`/api/notes/course/${courseId}`);
    return response;
  } catch (error) {
    console.error('Error fetching course notes:', error);
    throw error;
  }
};

export const uploadNote = async (formData) => {
  try {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    
    const response = await ApiFormData.post('/api/notes/upload', formData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'X-User-Role': user.role || '',
      }
    });
    return response;
  } catch (error) {
    console.error('Error uploading note:', error.response?.data || error);
    throw error;
  }
};

export const downloadNote = async (noteId) => {
  try {
    const response = await Api.get(`/api/notes/download/${noteId}`, {
      responseType: 'blob'
    });
    return response;
  } catch (error) {
    console.error('Error downloading note:', error);
    throw error;
  }
};

export const deleteNote = async (noteId) => {
  try {
    const response = await Api.delete(`/api/notes/delete/${noteId}`);
    return response;
  } catch (error) {
    console.error('Error deleting note:', error);
    throw error;
  }
};

// Activity Log APIs
export const getAllActivityLogs = async () => {
  try {
    const response = await Api.get('/api/activity-log/all');
    return response;
  } catch (error) {
    console.error("Error fetching activity logs:", error);
    throw error;
  }
};

export const getActivityLogStats = async () => {
  try {
    const response = await Api.get('/api/activity-log/stats');
    return response;
  } catch (error) {
    console.error("Error fetching activity log stats:", error);
    throw error;
  }
};

export const deleteOldActivityLogs = async (days) => {
  try {
    const response = await Api.delete('/api/activity-log/cleanup', {
      data: { days },
    });
    return response;
  } catch (error) {
    console.error("Error deleting old activity logs:", error);
    throw error;
  }
};

export const getActivityLogsByEntityType = async (entityType) => {
  try {
    const response = await Api.get(`/api/activity-log/entity/${entityType}`);
    return response;
  } catch (error) {
    console.error("Error fetching activity logs by entity type:", error);
    throw error;
  }
};

export const getUserActivityLogs = async (userId) => {
  try {
    const response = await Api.get(`/api/activity-log/user/${userId}`);
    return response;
  } catch (error) {
    console.error("Error fetching user activity logs:", error);
    throw error;
  }
};

export const getMyActivityLogs = async () => {
  try {
    const response = await Api.get('/api/activity-log/my-logs');
    return response;
  } catch (error) {
    console.error("Error fetching my activity logs:", error);
    throw error;
  }
};

// User Management APIs
export const getAllUsers = async () => {
  try {
    const response = await Api.get('/api/auth/getuser');
    return response;
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
};

export const getUserById = async (userId) => {
  try {
    const response = await Api.get(`/api/auth/searchuser/${userId}`);
    return response;
  } catch (error) {
    console.error("Error fetching user by ID:", error);
    throw error;
  }
};

export const updateUser = async (userId, userData) => {
  try {
    const response = await Api.put(`/api/auth/update/${userId}`, userData);
    return response;
  } catch (error) {
    console.error("Error updating user:", error);
    throw error;
  }
};

export const deleteUser = async (userId) => {
  try {
    const response = await Api.delete(`/api/auth/deleteUser/${userId}`);
    return response;
  } catch (error) {
    console.error("Error deleting user:", error);
    throw error;
  }
};

export const createUser = async (userData) => {
  try {
    const response = await Api.post('/api/auth/register', userData);
    return response;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
};

// Demo API
export const submitDemoRequest = async (data) => {
  try {
    const response = await Api.post('/api/demo/request', data);
    return response;
  } catch (error) {
    console.error("Error submitting demo request:", error);
    throw error;
  }
};

export const getAllDemoRequests = async () => {
  try {
    const response = await Api.get('/api/demo/getall');
    return response;
  } catch (error) {
    console.error("Error fetching demo requests:", error);
    throw error;
  }
};

export const updateDemoStatus = async (id, status) => {
  try {
    const response = await Api.put(`/api/demo/update/${id}`, { status });
    return response;
  } catch (error) {
    console.error("Error updating demo status:", error);
    throw error;
  }
};

// Parking APIs
export const getAllParkingSlots = async () => {
  try {
    const response = await Api.get('/api/parking/slots');
    return response;
  } catch (error) {
    console.error("Error fetching parking slots:", error);
    throw error;
  }
};

export const createParkingSlot = async (data) => {
  try {
    const response = await Api.post('/api/parking/slots', data);
    return response;
  } catch (error) {
    console.error("Error creating parking slot:", error);
    throw error;
  }
};

export const updateParkingSlot = async (id, data) => {
  try {
    const response = await Api.put(`/api/parking/slots/${id}`, data);
    return response;
  } catch (error) {
    console.error("Error updating parking slot:", error);
    throw error;
  }
};

export const deleteParkingSlot = async (id) => {
  try {
    const response = await Api.delete(`/api/parking/slots/${id}`);
    return response;
  } catch (error) {
    console.error("Error deleting parking slot:", error);
    throw error;
  }
};

export const toggleParkingSlot = async (id, vehicleNumber) => {
  try {
    const response = await Api.put(`/api/parking/slots/${id}/toggle`, { vehicleNumber });
    return response;
  } catch (error) {
    console.error("Error toggling parking slot:", error);
    throw error;
  }
};

// Cafeteria APIs
export const getAllMenuItems = async () => {
  try {
    const response = await Api.get('/api/cafeteria/items');
    return response;
  } catch (error) {
    console.error("Error fetching menu items:", error);
    throw error;
  }
};

export const createMenuItem = async (formData) => {
  try {
    const response = await ApiFormData.post('/api/cafeteria/items', formData);
    return response;
  } catch (error) {
    console.error("Error creating menu item:", error);
    throw error;
  }
};

export const updateMenuItem = async (id, formData) => {
  try {
    const response = await ApiFormData.put(`/api/cafeteria/items/${id}`, formData);
    return response;
  } catch (error) {
    console.error("Error updating menu item:", error);
    throw error;
  }
};

export const deleteMenuItem = async (id) => {
  try {
    const response = await Api.delete(`/api/cafeteria/items/${id}`);
    return response;
  } catch (error) {
    console.error("Error deleting menu item:", error);
    throw error;
  }
};

export const placeCafeteriaOrder = async (data) => {
  try {
    const response = await Api.post('/api/cafeteria/orders', data);
    return response;
  } catch (error) {
    console.error("Error placing order:", error);
    throw error;
  }
};

export const getAllCafeteriaOrders = async () => {
  try {
    const response = await Api.get('/api/cafeteria/orders');
    return response;
  } catch (error) {
    console.error("Error fetching orders:", error);
    throw error;
  }
};

export const getMyCafeteriaOrders = async () => {
  try {
    const response = await Api.get('/api/cafeteria/orders/my');
    return response;
  } catch (error) {
    console.error("Error fetching my orders:", error);
    throw error;
  }
};

export const updateCafeteriaOrderStatus = async (id, status) => {
  try {
    const response = await Api.put(`/api/cafeteria/orders/${id}/status`, { status });
    return response;
  } catch (error) {
    console.error("Error updating order status:", error);
    throw error;
  }
};

export const getCafeteriaStats = async () => {
  try {
    const response = await Api.get('/api/cafeteria/stats');
    return response;
  } catch (error) {
    console.error("Error fetching cafeteria stats:", error);
    throw error;
  }
};

