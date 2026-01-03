import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Filter, ArrowUpDown, Grid, User, Heart, MessageCircle, Share2, Calendar, MapPin } from "lucide-react";
import { useTrips } from "../hooks/useTrips";

const CommunityPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const { data: tripsData } = useTrips({ limit: 50, status: "completed" });

  const trips = tripsData?.data?.trips || [];
  
  // Filter public trips and completed trips for community sharing
  const communityTrips = trips.filter((trip) => 
    (trip.isPublic || trip.status === "completed") &&
    (searchTerm === "" || 
     trip.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
     trip.description?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-base-content mb-2">
          Community
        </h1>
        <p className="text-base-content/70">
          Share your travel experiences and discover trips from other travelers
        </p>
      </div>

      {/* Search and Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-base-content/50" />
          <input
            type="text"
            placeholder="Search trips and experiences..."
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
              <li><a onClick={() => setFilter("all")}>All</a></li>
              <li><a onClick={() => setFilter("recent")}>Recent</a></li>
              <li><a onClick={() => setFilter("popular")}>Popular</a></li>
            </ul>
          </div>
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-outline gap-2">
              <Filter className="w-4 h-4" />
              Filter
            </label>
            <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box shadow-lg z-[1] w-40 p-2">
              <li><a onClick={() => setFilter("all")}>All Trips</a></li>
              <li><a onClick={() => setFilter("completed")}>Completed</a></li>
              <li><a onClick={() => setFilter("public")}>Public</a></li>
            </ul>
          </div>
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-outline gap-2">
              <ArrowUpDown className="w-4 h-4" />
              Sort by
            </label>
            <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box shadow-lg z-[1] w-40 p-2">
              <li><a>Recent</a></li>
              <li><a>Popular</a></li>
              <li><a>Alphabetical</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Community Feed */}
      <div className="space-y-4">
        {communityTrips.length === 0 ? (
          <div className="bg-base-200 rounded-lg p-12 text-center">
            <User className="w-16 h-16 text-base-content/30 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-base-content mb-2">
              No shared trips yet
            </h3>
            <p className="text-base-content/70 mb-4">
              Be the first to share your travel experience with the community!
            </p>
            <Link to="/trips/create" className="btn btn-primary">
              Create Your First Trip
            </Link>
          </div>
        ) : (
          communityTrips.map((trip) => (
            <div
              key={trip._id}
              className="bg-base-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start gap-4">
                {/* User Avatar */}
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <User className="w-6 h-6 text-primary" />
                  </div>
                </div>

                {/* Trip Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <Link
                        to={trip.isPublic ? `/trip/${trip._id}/public` : `/trips/${trip._id}`}
                        className="text-lg font-semibold text-base-content hover:text-primary transition-colors"
                      >
                        {trip.name}
                      </Link>
                      <p className="text-sm text-base-content/70 mt-1">
                        Shared by Traveler • {formatDate(trip.updatedAt || trip.createdAt)}
                      </p>
                    </div>
                    {trip.isPublic && (
                      <span className="badge badge-primary badge-sm">Public</span>
                    )}
                  </div>

                  {trip.description && (
                    <p className="text-base-content/80 mb-4 line-clamp-3">
                      {trip.description}
                    </p>
                  )}

                  {/* Trip Details */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-base-content/70 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {formatDate(trip.startDate)} - {formatDate(trip.endDate)}
                      </span>
                    </div>
                    {trip.stops && trip.stops.length > 0 && (
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{trip.stops.length} {trip.stops.length === 1 ? "stop" : "stops"}</span>
                      </div>
                    )}
                    {trip.budget?.total > 0 && (
                      <div className="flex items-center gap-1">
                        <span>Budget: ${trip.budget.total.toLocaleString()}</span>
                      </div>
                    )}
                  </div>

                  {/* Trip Preview Image */}
                  {trip.coverPhoto && (
                    <div className="mb-4 rounded-lg overflow-hidden">
                      <img
                        src={trip.coverPhoto}
                        alt={trip.name}
                        className="w-full h-48 object-cover"
                      />
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 pt-4 border-t border-base-300">
                    <button className="btn btn-ghost btn-sm gap-2">
                      <Heart className="w-4 h-4" />
                      <span>Like</span>
                    </button>
                    <button className="btn btn-ghost btn-sm gap-2">
                      <MessageCircle className="w-4 h-4" />
                      <span>Comment</span>
                    </button>
                    <button className="btn btn-ghost btn-sm gap-2">
                      <Share2 className="w-4 h-4" />
                      <span>Share</span>
                    </button>
                    <div className="flex-1"></div>
                    <Link
                      to={`/trips/${trip._id}`}
                      className="btn btn-primary btn-sm"
                    >
                      View Trip
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CommunityPage;

