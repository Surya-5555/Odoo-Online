import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { logout } from "../lib/api";
import toast from "react-hot-toast";

const useLogout = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const {
    mutate: logoutMutation,
    isPending,
    error,
  } = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      // Explicitly set authUser to null to trigger route guards immediately
      queryClient.setQueryData(["authUser"], { user: null });
      // Clear all cached queries
      queryClient.clear();
      // Remove auth user from cache explicitly
      queryClient.removeQueries({ queryKey: ["authUser"] });
      // Show success message
      toast.success("Logged out successfully");
      // Immediately redirect to login page
      navigate("/login", { replace: true });
    },
    onError: (error) => {
      // Explicitly set authUser to null even on error
      queryClient.setQueryData(["authUser"], { user: null });
      // Clear cache even on error
      queryClient.clear();
      queryClient.removeQueries({ queryKey: ["authUser"] });
      toast.error(error.message || "Failed to logout");
      // Even if logout fails, redirect to login for security
      navigate("/login", { replace: true });
    }
  });

  return { logoutMutation, isPending, error };
};

export default useLogout;