import { Link } from "react-router-dom";
import { Calendar, MapPin, DollarSign, MoreVertical, Edit, Trash2 } from "lucide-react";

const formatDate = (dateString) => {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  } catch {
    return dateString;
  }
};

const TripCard = ({ trip, onDelete }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case "planned":
        return "badge-primary";
      case "completed":
        return "badge-success";
      case "cancelled":
        return "badge-error";
      default:
        return "badge-ghost";
    }
  };

  const destinationCount = trip.stops?.length || 0;
  const totalBudget = trip.budget?.total || 0;

  return (
    <div className="bg-base-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow group">
      {trip.coverPhoto ? (
        <div className="h-32 bg-gradient-to-r from-primary/20 to-secondary/20 relative overflow-hidden">
          <img
            src={trip.coverPhoto}
            alt={trip.name}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className="h-32 bg-gradient-to-r from-primary/20 to-secondary/20 flex items-center justify-center">
          <MapPin className="w-12 h-12 text-primary/50" />
        </div>
      )}

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-base-content truncate">{trip.name}</h3>
            <p className="text-sm text-base-content/70 line-clamp-2 mt-1">
              {trip.description || "No description"}
            </p>
          </div>
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-xs btn-circle">
              <MoreVertical className="w-4 h-4" />
            </label>
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 rounded-box shadow-lg z-[1] w-32 p-2"
            >
              <li>
                <Link to={`/trips/${trip._id}/edit`} className="gap-2">
                  <Edit className="w-4 h-4" />
                  Edit
                </Link>
              </li>
              <li>
                <button
                  onClick={() => onDelete(trip._id)}
                  className="text-error gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="space-y-2 mt-3">
          <div className="flex items-center gap-2 text-sm text-base-content/70">
            <Calendar className="w-4 h-4" />
            <span>
              {formatDate(trip.startDate)} - {formatDate(trip.endDate)}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-base-content/70">
            <MapPin className="w-4 h-4" />
            <span>{destinationCount} {destinationCount === 1 ? "destination" : "destinations"}</span>
          </div>

          {totalBudget > 0 && (
            <div className="flex items-center gap-2 text-sm text-base-content/70">
              <DollarSign className="w-4 h-4" />
              <span>Budget: ${totalBudget.toLocaleString()}</span>
            </div>
          )}

          <div className="flex items-center justify-between mt-3">
            <div className={`badge ${getStatusColor(trip.status)} badge-sm capitalize`}>
              {trip.status}
            </div>
            <Link
              to={`/trips/${trip._id}`}
              className="btn btn-primary btn-sm"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripCard;

