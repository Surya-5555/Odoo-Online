import { useState } from "react";
import { Search, Filter, ArrowUpDown, Grid, Users, TrendingUp, MapPin, Activity, BarChart3, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getAdminStats, getPopularCities, getPopularActivities, getUserTrends, getAdminUsers } from "../lib/api";

const AdminPanelPage = () => {
  const [activeTab, setActiveTab] = useState("users");
  const [userSearch, setUserSearch] = useState("");

  const { data: statsData } = useQuery({
    queryKey: ["adminStats"],
    queryFn: getAdminStats,
  });

  const { data: citiesData } = useQuery({
    queryKey: ["popularCities"],
    queryFn: getPopularCities,
    enabled: activeTab === "cities",
  });

  const { data: activitiesData } = useQuery({
    queryKey: ["popularActivities"],
    queryFn: getPopularActivities,
    enabled: activeTab === "activities",
  });

  const { data: trendsData } = useQuery({
    queryKey: ["userTrends"],
    queryFn: getUserTrends,
    enabled: activeTab === "analytics",
  });

  const { data: usersData, isLoading: usersLoading } = useQuery({
    queryKey: ["adminUsers", userSearch],
    queryFn: () => getAdminUsers({ search: userSearch, limit: 50 }),
    enabled: activeTab === "users",
  });

  const stats = statsData?.data || {};
  const cities = citiesData?.data || [];
  const activities = activitiesData?.data || [];
  const users = usersData?.data?.users || [];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-base-content mb-2">
          Admin Panel
        </h1>
        <p className="text-base-content/70">
          Monitor user trends, trip data, and platform usage
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-base-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-primary">{stats.totalUsers || 0}</div>
          <div className="text-sm text-base-content/70">Total Users</div>
        </div>
        <div className="bg-base-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-secondary">{stats.totalTrips || 0}</div>
          <div className="text-sm text-base-content/70">Total Trips</div>
        </div>
        <div className="bg-base-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-accent">{stats.totalCities || 0}</div>
          <div className="text-sm text-base-content/70">Cities</div>
        </div>
        <div className="bg-base-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-info">{stats.totalActivities || 0}</div>
          <div className="text-sm text-base-content/70">Activities</div>
        </div>
        <div className="bg-base-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-warning">{stats.publicTrips || 0}</div>
          <div className="text-sm text-base-content/70">Public Trips</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs tabs-bordered">
        <button
          className={`tab ${activeTab === "users" ? "tab-active" : ""}`}
          onClick={() => setActiveTab("users")}
        >
          <Users className="w-4 h-4 mr-2" />
          Manage Users
        </button>
        <button
          className={`tab ${activeTab === "cities" ? "tab-active" : ""}`}
          onClick={() => setActiveTab("cities")}
        >
          <MapPin className="w-4 h-4 mr-2" />
          Popular Cities
        </button>
        <button
          className={`tab ${activeTab === "activities" ? "tab-active" : ""}`}
          onClick={() => setActiveTab("activities")}
        >
          <Activity className="w-4 h-4 mr-2" />
          Popular Activities
        </button>
        <button
          className={`tab ${activeTab === "analytics" ? "tab-active" : ""}`}
          onClick={() => setActiveTab("analytics")}
        >
          <BarChart3 className="w-4 h-4 mr-2" />
          User Trends & Analytics
        </button>
      </div>

      {/* Tab Content */}
      <div className="bg-base-200 rounded-lg p-6">
        {activeTab === "users" && (
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-base-content/50" />
                <input
                  type="text"
                  placeholder="Search users..."
                  className="input input-bordered w-full pl-10 bg-base-100"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                />
              </div>
            </div>

            {usersLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="table w-full">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Location</th>
                      <th>Joined</th>
                      <th>Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user._id}>
                        <td>
                          <div className="flex items-center gap-3">
                            <div className="avatar">
                              <div className="w-10 rounded-full">
                                <img src={user.profilePic || "/default-avatar.png"} alt={user.fullName} />
                              </div>
                            </div>
                            <div className="font-medium">{user.fullName}</div>
                          </div>
                        </td>
                        <td>{user.email}</td>
                        <td>{user.location || "-"}</td>
                        <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                        <td>
                          <span className={`badge ${user.role === "admin" ? "badge-primary" : "badge-ghost"}`}>
                            {user.role}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === "cities" && (
          <div>
            <h3 className="text-lg font-semibold text-base-content mb-4">Popular Cities</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {cities.map((city, index) => (
                <div key={index} className="bg-base-100 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">{city.name}</h4>
                    <span className="badge badge-sm">{index + 1}</span>
                  </div>
                  <p className="text-sm text-base-content/70 mb-2">{city.country}</p>
                  <div className="flex items-center gap-4 text-xs text-base-content/70">
                    <span>Popularity: {city.popularity}</span>
                    <span>Cost: {city.costIndex < 30 ? "Budget" : city.costIndex < 70 ? "Moderate" : "Expensive"}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "activities" && (
          <div>
            <h3 className="text-lg font-semibold text-base-content mb-4">Popular Activities</h3>
            <div className="space-y-3">
              {activities.map((activity, index) => (
                <div key={index} className="bg-base-100 rounded-lg p-4 flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="badge badge-sm">{index + 1}</span>
                      <h4 className="font-semibold">{activity.name}</h4>
                      <span className="badge badge-outline badge-sm capitalize">{activity.type}</span>
                    </div>
                    <p className="text-sm text-base-content/70">
                      {activity.city}, {activity.country}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold">⭐ {activity.rating.toFixed(1)}</div>
                    <div className="text-xs text-base-content/70">${activity.cost}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "analytics" && (
          <div>
            <h3 className="text-lg font-semibold text-base-content mb-4">User Trends & Analytics</h3>
            <div className="space-y-6">
              <div className="bg-base-100 rounded-lg p-4">
                <h4 className="font-semibold mb-3">User Growth</h4>
                <div className="text-center py-8 text-base-content/70">
                  <TrendingUp className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>Growth chart visualization coming soon</p>
                  <p className="text-sm mt-2">
                    {trendsData?.data?.userGrowth?.length || 0} data points available
                  </p>
                </div>
              </div>

              <div className="bg-base-100 rounded-lg p-4">
                <h4 className="font-semibold mb-3">Trip Growth</h4>
                <div className="text-center py-8 text-base-content/70">
                  <BarChart3 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>Trip growth chart visualization coming soon</p>
                  <p className="text-sm mt-2">
                    {trendsData?.data?.tripGrowth?.length || 0} data points available
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanelPage;

