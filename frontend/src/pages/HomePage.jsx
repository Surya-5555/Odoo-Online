import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  Plus, 
  Calendar, 
  MapPin, 
  DollarSign, 
  TrendingUp, 
  Plane, 
  Loader2,
  Search,
  Filter,
  Grid,
  List,
  ArrowUpDown
} from "lucide-react";
import useAuthUser from "../hooks/useAuthUser";
import { useDashboardStats, useRecommendedCities } from "../hooks/useDashboard";
import { useTrips } from "../hooks/useTrips";
import { useDeleteTrip } from "../hooks/useTrips";
import TripCard from "../components/TripCard";
import CityCard from "../components/CityCard";
import toast from "react-hot-toast";

const HomePage = () => {
  const navigate = useNavigate();
  const { authUser } = useAuthUser();
  const { data: statsData, isLoading: statsLoading } = useDashboardStats();
  const { data: citiesData, isLoading: citiesLoading } = useRecommendedCities();
  const { data: tripsData, isLoading: tripsLoading } = useTrips({ limit: 3, sortBy: 'createdAt', sortOrder: 'desc' });
  const { mutate: deleteTripMutation } = useDeleteTrip();

  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("grid");

  const stats = statsData?.data || {};
  const cities = citiesData?.data || [];
  const recentTrips = tripsData?.data?.trips || [];

  const handleDeleteTrip = (tripId) => {
    if (window.confirm("Are you sure you want to delete this trip?")) {
      deleteTripMutation(tripId, {
        onSuccess: () => {
          toast.success("Trip deleted successfully");
        },
        onError: () => {
          toast.error("Failed to delete trip");
        },
      });
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const filteredTrips = recentTrips.filter(trip =>
    trip.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trip.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Banner Image Section */}
      <div className="relative h-48 sm:h-64 bg-gradient-to-r from-primary/30 via-secondary/30 to-accent/30 rounded-lg overflow-hidden">
        <div className="absolute inset-0 bg-[url('/auth-hero.jpg')] bg-cover bg-center opacity-20"></div>
        <div className="relative h-full flex items-center justify-center p-6">
          <div className="text-center">
            <h1 className="text-3xl sm:text-5xl font-bold text-base-content mb-2">
              Welcome back, {authUser?.fullName?.split(" ")[0]}!
            </h1>
            <p className="text-lg text-base-content/80">
              Ready to plan your next adventure?
            </p>
          </div>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-base-content/50" />
          <input
            type="text"
            placeholder="Search trips..."
            className="input input-bordered w-full pl-10 bg-base-100"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-outline gap-2">
              <Grid className="w-4 h-4" />
              Group by
            </label>
            <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box shadow-lg z-[1] w-40 p-2">
              <li><a>Date</a></li>
              <li><a>Status</a></li>
              <li><a>Budget</a></li>
            </ul>
          </div>
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-outline gap-2">
              <Filter className="w-4 h-4" />
              Filter
            </label>
            <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box shadow-lg z-[1] w-40 p-2">
              <li><a>All Trips</a></li>
              <li><a>Upcoming</a></li>
              <li><a>Completed</a></li>
              <li><a>Draft</a></li>
            </ul>
          </div>
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-outline gap-2">
              <ArrowUpDown className="w-4 h-4" />
              Sort by
            </label>
            <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box shadow-lg z-[1] w-40 p-2">
              <li><a>Newest</a></li>
              <li><a>Oldest</a></li>
              <li><a>Name A-Z</a></li>
              <li><a>Budget</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Budget Highlights */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-base-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-base-content/70 text-xs sm:text-sm">Total Trips</p>
              <p className="text-xl sm:text-2xl font-bold text-base-content mt-1">
                {statsLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  stats.totalTrips || 0
                )}
              </p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <Plane className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            </div>
          </div>
        </div>

        <div className="bg-base-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-base-content/70 text-xs sm:text-sm">Upcoming</p>
              <p className="text-xl sm:text-2xl font-bold text-base-content mt-1">
                {statsLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  stats.upcomingTrips || 0
                )}
              </p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-secondary/10 rounded-full flex items-center justify-center">
              <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-secondary" />
            </div>
          </div>
        </div>

        <div className="bg-base-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-base-content/70 text-xs sm:text-sm">Total Budget</p>
              <p className="text-xl sm:text-2xl font-bold text-base-content mt-1">
                {statsLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  formatCurrency(stats.totalBudget || 0)
                )}
              </p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent/10 rounded-full flex items-center justify-center">
              <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
            </div>
          </div>
        </div>

        <div className="bg-base-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-base-content/70 text-xs sm:text-sm">Destinations</p>
              <p className="text-xl sm:text-2xl font-bold text-base-content mt-1">
                {citiesLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  cities.length || 0
                )}
              </p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-info/10 rounded-full flex items-center justify-center">
              <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-info" />
            </div>
          </div>
        </div>
      </div>

      {/* Top Regional Selections */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-semibold text-base-content">Top Regional Selections</h2>
          <TrendingUp className="w-5 h-5 text-primary" />
        </div>

        {citiesLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : cities.length === 0 ? (
          <div className="bg-base-200 rounded-lg p-6 text-center">
            <MapPin className="w-12 h-12 text-base-content/30 mx-auto mb-2" />
            <p className="text-base-content/70 text-sm">No recommendations available</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {cities.slice(0, 5).map((city, index) => (
              <CityCard
                key={`${city.name}-${city.country}-${index}`}
                city={city}
                onSelect={(city) => {
                  navigate(`/trips/create?city=${encodeURIComponent(city.name)}`);
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Previous Trips Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-semibold text-base-content">Previous Trips</h2>
          <Link
            to="/trips"
            className="text-primary hover:underline text-sm font-medium"
          >
            View All
          </Link>
        </div>

        {tripsLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : filteredTrips.length === 0 ? (
          <div className="bg-base-200 rounded-lg p-8 sm:p-12 text-center">
            <Plane className="w-16 h-16 text-base-content/30 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-base-content mb-2">
              {searchTerm ? "No trips found" : "No trips yet"}
            </h3>
            <p className="text-base-content/70 mb-4">
              {searchTerm 
                ? "Try a different search term" 
                : "Start planning your first adventure!"}
            </p>
            {!searchTerm && (
              <Link to="/trips/create" className="btn btn-primary gap-2">
                <Plus className="w-5 h-5" />
                Create Your First Trip
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTrips.map((trip) => (
              <TripCard
                key={trip._id}
                trip={trip}
                onDelete={handleDeleteTrip}
              />
            ))}
          </div>
        )}
      </div>

      {/* Floating Plan Trip Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Link
          to="/trips/create"
          className="btn btn-primary btn-circle btn-lg shadow-lg hover:shadow-xl transition-shadow gap-2"
          title="Plan a trip"
        >
          <Plus className="w-6 h-6" />
        </Link>
      </div>
    </div>
  );
};

export default HomePage;
