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

export const deleteTrip = async (tripId) => {
  const response = await axiosInstance.delete(`/trips/${tripId}`);
  return response.data;
};
