import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Edit, Loader2, Calendar, MapPin, DollarSign } from "lucide-react";
import { useTrip } from "../hooks/useTrips";
import { useDeleteTrip } from "../hooks/useTrips";
import toast from "react-hot-toast";

const TripDetailPage = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const { data: tripData, isLoading } = useTrip(tripId);
  const { mutate: deleteTripMutation } = useDeleteTrip();

  const trip = tripData?.data;

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this trip? This action cannot be undone.")) {
      deleteTripMutation(tripId, {
        onSuccess: () => {
          toast.success("Trip deleted successfully");
          navigate("/trips");
        },
        onError: () => {
          toast.error("Failed to delete trip");
        },
      });
    }
  };

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-base-content mb-2">Trip not found</h2>
        <p className="text-base-content/70 mb-4">The trip you're looking for doesn't exist.</p>
        <Link to="/trips" className="btn btn-primary">
          Back to Trips
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="btn btn-ghost btn-sm gap-2"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      {trip.coverPhoto && (
        <div className="h-64 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg overflow-hidden">
          <img
            src={trip.coverPhoto}
            alt={trip.name}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-base-content mb-2">{trip.name}</h1>
          {trip.description && (
            <p className="text-base-content/70">{trip.description}</p>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {trip.stops && trip.stops.length > 0 && (
            <>
              <Link
                to={`/trips/${tripId}/view`}
                className="btn btn-primary btn-sm gap-2"
              >
                View Itinerary
              </Link>
              <Link
                to={`/trips/${tripId}/budget`}
                className="btn btn-primary btn-sm gap-2"
              >
                <DollarSign className="w-4 h-4" />
                Budget
              </Link>
            </>
          )}
          <Link
            to={`/trips/${tripId}/itinerary`}
            className="btn btn-primary btn-sm gap-2"
          >
            Build Itinerary
          </Link>
          <Link
            to={`/trips/${tripId}/edit`}
            className="btn btn-ghost btn-sm gap-2"
          >
            <Edit className="w-4 h-4" />
            Edit
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-base-200 rounded-lg p-4">
          <div className="flex items-center gap-2 text-base-content/70 mb-2">
            <Calendar className="w-5 h-5" />
            <span className="text-sm font-medium">Dates</span>
          </div>
          <p className="text-base-content font-semibold">
            {formatDate(trip.startDate)} - {formatDate(trip.endDate)}
          </p>
        </div>

        <div className="bg-base-200 rounded-lg p-4">
          <div className="flex items-center gap-2 text-base-content/70 mb-2">
            <MapPin className="w-5 h-5" />
            <span className="text-sm font-medium">Destinations</span>
          </div>
          <p className="text-base-content font-semibold">
            {trip.stops?.length || 0} {trip.stops?.length === 1 ? "stop" : "stops"}
          </p>
        </div>

        <div className="bg-base-200 rounded-lg p-4">
          <div className="flex items-center gap-2 text-base-content/70 mb-2">
            <DollarSign className="w-5 h-5" />
            <span className="text-sm font-medium">Budget</span>
          </div>
          <p className="text-base-content font-semibold">
            ${(trip.budget?.total || 0).toLocaleString()}
          </p>
        </div>
      </div>

      <div className="bg-base-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-base-content">Trip Details</h2>
          {trip.stops && trip.stops.length > 0 && (
            <Link
              to={`/trips/${tripId}/view`}
              className="btn btn-primary btn-sm"
            >
              View Full Itinerary
            </Link>
          )}
        </div>
        <div className="space-y-2">
          <p>
            <span className="font-medium text-base-content/70">Status: </span>
            <span className="badge badge-primary badge-sm capitalize ml-2">
              {trip.status}
            </span>
          </p>
          {trip.stops && trip.stops.length > 0 ? (
            <div>
              <p className="font-medium text-base-content/70 mb-2">Stops:</p>
              <ul className="list-disc list-inside space-y-1">
                {trip.stops.map((stop, index) => (
                  <li key={index} className="text-base-content">
                    {stop.city}, {stop.country}
                    {stop.description && (
                      <span className="text-sm text-base-content/70 ml-2">
                        - {stop.description}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="mt-4">
              <p className="text-base-content/70 mb-2">No stops added yet</p>
              <Link
                to={`/trips/${tripId}/itinerary`}
                className="btn btn-primary btn-sm"
              >
                Build Itinerary
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TripDetailPage;

