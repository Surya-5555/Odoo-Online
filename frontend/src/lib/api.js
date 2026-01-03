import { axiosInstance } from "./axios";

export const signup = async (signupData) => {
  const response = await axiosInstance.post("/auth/signup", signupData);
  return response.data;
};

export const login = async (loginData) => {
  const response = await axiosInstance.post("/auth/login", loginData);
  return response.data;
};

export const logout = async () => {
  const response = await axiosInstance.post("/auth/logout");
  return response.data;
};

export const getAuthUser = async () => {
  const response = await axiosInstance.get("/auth/me");
  return response.data;
};

export const onboard = async (onboardData) => {
  const response = await axiosInstance.post("/auth/onboard", onboardData);
  return response.data;
};

// Trip APIs
export const getDashboardStats = async () => {
  const response = await axiosInstance.get("/trips/dashboard/stats");
  return response.data;
};

export const getRecommendedCities = async () => {
  const response = await axiosInstance.get("/trips/dashboard/recommended-cities");
  return response.data;
};

export const getUserTrips = async (params = {}) => {
  const queryParams = new URLSearchParams(params).toString();
  const response = await axiosInstance.get(`/trips?${queryParams}`);
  return response.data;
};

export const getTrip = async (tripId) => {
  const response = await axiosInstance.get(`/trips/${tripId}`);
  return response.data;
};

export const createTrip = async (tripData) => {
  const response = await axiosInstance.post("/trips", tripData);
  return response.data;
};

export const updateTrip = async (tripId, tripData) => {
  const response = await axiosInstance.put(`/trips/${tripId}`, tripData);
  return response.data;
};

export const updateTripStops = async (tripId, stops) => {
  const response = await axiosInstance.put(`/trips/${tripId}/stops`, { stops });
  return response.data;
};

export const deleteTrip = async (tripId) => {
  const response = await axiosInstance.delete(`/trips/${tripId}`);
  return response.data;
};

// City & Activity APIs
export const searchCities = async (query) => {
  const params = new URLSearchParams({ q: query }).toString();
  const response = await axiosInstance.get(`/cities/search?${params}`);
  return response.data;
};

export const getCityActivities = async (params = {}) => {
  const queryParams = new URLSearchParams(params).toString();
  const response = await axiosInstance.get(`/cities/activities?${queryParams}`);
  return response.data;
};

export const getSuggestions = async (city = '') => {
  const params = new URLSearchParams(city ? { city } : {}).toString();
  const response = await axiosInstance.get(`/cities/suggestions?${params}`);
  return response.data;
};

// Public Trip APIs
export const getPublicTrip = async (tripId) => {
  const response = await axiosInstance.get(`/trips/public/${tripId}`);
  return response.data;
};

export const copyTrip = async (tripId) => {
  const response = await axiosInstance.post(`/trips/${tripId}/copy`);
  return response.data;
};

// Admin APIs
export const getAdminStats = async () => {
  const response = await axiosInstance.get('/admin/stats');
  return response.data;
};

export const getPopularCities = async () => {
  const response = await axiosInstance.get('/admin/popular-cities');
  return response.data;
};

export const getPopularActivities = async () => {
  const response = await axiosInstance.get('/admin/popular-activities');
  return response.data;
};

export const getUserTrends = async () => {
  const response = await axiosInstance.get('/admin/user-trends');
  return response.data;
};

export const getAdminUsers = async (params = {}) => {
  const queryParams = new URLSearchParams(params).toString();
  const response = await axiosInstance.get(`/admin/users?${queryParams}`);
  return response.data;
};
