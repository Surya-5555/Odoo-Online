import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Plus, Loader2, Plane, Search, Filter, ArrowUpDown, Grid } from "lucide-react";
import { useTrips } from "../hooks/useTrips";
import { useDeleteTrip } from "../hooks/useTrips";
import TripCard from "../components/TripCard";
import toast from "react-hot-toast";

const TripsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc");
  const [groupBy, setGroupBy] = useState("status");

  const { data: tripsData, isLoading } = useTrips({ 
    limit: 100, 
    status: statusFilter !== "all" ? statusFilter : undefined,
    sortBy,
    sortOrder
  });
  const { mutate: deleteTripMutation } = useDeleteTrip();

  const trips = tripsData?.data?.trips || [];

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

  const filteredTrips = trips.filter(trip =>
    trip.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trip.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const groupedTrips = useMemo(() => {
    const now = new Date();
    const grouped = {
      ongoing: [],
      upcoming: [],
      completed: [],
      draft: [],
    };

    filteredTrips.forEach((trip) => {
      const startDate = new Date(trip.startDate);
      const endDate = new Date(trip.endDate);

      if (trip.status === "completed") {
        grouped.completed.push(trip);
      } else if (trip.status === "draft") {
        grouped.draft.push(trip);
      } else if (startDate <= now && endDate >= now) {
        grouped.ongoing.push(trip);
      } else if (startDate > now) {
        grouped.upcoming.push(trip);
      } else {
        grouped.completed.push(trip);
      }
    });

    return grouped;
  }, [filteredTrips]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-base-content">My Trips</h1>
        <Link to="/trips/create" className="btn btn-primary gap-2 w-full sm:w-auto">
          <Plus className="w-5 h-5" />
          Plan New Trip
        </Link>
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
              {groupBy === "status" ? "Group by" : "Status"}
            </label>
            <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box shadow-lg z-[1] w-40 p-2">
              <li><a onClick={() => setGroupBy("status")}>By Status</a></li>
              <li><a onClick={() => setGroupBy("date")}>By Date</a></li>
            </ul>
          </div>
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-outline gap-2">
              <Filter className="w-4 h-4" />
              {statusFilter === "all" ? "Filter" : statusFilter}
            </label>
            <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box shadow-lg z-[1] w-40 p-2">
              <li><a onClick={() => setStatusFilter("all")}>All Trips</a></li>
              <li><a onClick={() => setStatusFilter("draft")}>Draft</a></li>
              <li><a onClick={() => setStatusFilter("planned")}>Planned</a></li>
              <li><a onClick={() => setStatusFilter("completed")}>Completed</a></li>
              <li><a onClick={() => setStatusFilter("cancelled")}>Cancelled</a></li>
            </ul>
          </div>
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-outline gap-2">
              <ArrowUpDown className="w-4 h-4" />
              Sort by
            </label>
            <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box shadow-lg z-[1] w-40 p-2">
              <li><a onClick={() => { setSortBy("createdAt"); setSortOrder("desc"); }}>Newest</a></li>
              <li><a onClick={() => { setSortBy("createdAt"); setSortOrder("asc"); }}>Oldest</a></li>
              <li><a onClick={() => { setSortBy("name"); setSortOrder("asc"); }}>Name A-Z</a></li>
              <li><a onClick={() => { setSortBy("budget.total"); setSortOrder("desc"); }}>Budget</a></li>
            </ul>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : filteredTrips.length === 0 ? (
        <div className="bg-base-200 rounded-lg p-12 text-center">
          <Plane className="w-20 h-20 text-base-content/30 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-base-content mb-2">
            {searchTerm || statusFilter !== "all" ? "No trips found" : "No trips yet"}
          </h3>
          <p className="text-base-content/70 mb-6">
            {searchTerm || statusFilter !== "all"
              ? "Try adjusting your filters"
              : "Start planning your first adventure!"}
          </p>
          {!searchTerm && statusFilter === "all" && (
            <Link to="/trips/create" className="btn btn-primary gap-2">
              <Plus className="w-5 h-5" />
              Create Your First Trip
            </Link>
          )}
        </div>
      ) : groupBy === "status" ? (
        <div className="space-y-8">
          {groupedTrips.ongoing.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-base-content mb-4">Ongoing</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {groupedTrips.ongoing.map((trip) => (
                  <TripCard
                    key={trip._id}
                    trip={trip}
                    onDelete={handleDeleteTrip}
                  />
                ))}
              </div>
            </div>
          )}

          {groupedTrips.upcoming.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-base-content mb-4">Upcoming</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {groupedTrips.upcoming.map((trip) => (
                  <TripCard
                    key={trip._id}
                    trip={trip}
                    onDelete={handleDeleteTrip}
                  />
                ))}
              </div>
            </div>
          )}

          {groupedTrips.completed.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-base-content mb-4">Completed</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {groupedTrips.completed.map((trip) => (
                  <TripCard
                    key={trip._id}
                    trip={trip}
                    onDelete={handleDeleteTrip}
                  />
                ))}
              </div>
            </div>
          )}

          {groupedTrips.draft.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-base-content mb-4">Draft</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {groupedTrips.draft.map((trip) => (
                  <TripCard
                    key={trip._id}
                    trip={trip}
                    onDelete={handleDeleteTrip}
                  />
                ))}
              </div>
            </div>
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
  );
};

export default TripsPage;

