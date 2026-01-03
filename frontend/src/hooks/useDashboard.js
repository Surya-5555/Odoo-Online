import { useQuery } from "@tanstack/react-query";
import { getDashboardStats, getRecommendedCities } from "../lib/api";

export const useDashboardStats = () => {
  return useQuery({
    queryKey: ["dashboardStats"],
    queryFn: getDashboardStats,
  });
};

export const useRecommendedCities = () => {
  return useQuery({
    queryKey: ["recommendedCities"],
    queryFn: getRecommendedCities,
  });
};

