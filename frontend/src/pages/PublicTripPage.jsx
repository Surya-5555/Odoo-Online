import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Calendar, MapPin, DollarSign, Copy, Share2, Loader2, Facebook, Twitter, Link as LinkIcon } from "lucide-react";
import { getPublicTrip, copyTrip } from "../lib/api";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

const PublicTripPage = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: tripData, isLoading } = useQuery({
    queryKey: ["publicTrip", tripId],
    queryFn: () => getPublicTrip(tripId),
  });

  const { mutate: copyTripMutation, isPending: isCopying } = useMutation({
    mutationFn: () => copyTrip(tripId),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["trips"] });
      toast.success("Trip copied successfully!");
      navigate(`/trips/${data.data._id}`);
    },
    onError: () => {
      toast.error("Failed to copy trip");
    },
  });

  const trip = tripData?.data;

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

  const handleCopyTrip = () => {
    copyTripMutation();
  };

  const handleShare = (platform) => {
    const url = window.location.href;
    const text = `Check out this trip: ${trip.name}`;

    let shareUrl = "";
    switch (platform) {
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
        break;
      case "link":
        navigator.clipboard.writeText(url);
        toast.success("Link copied to clipboard!");
        return;
      default:
        return;
    }

    window.open(shareUrl, "_blank", "width=600,height=400");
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
        <p className="text-base-content/70 mb-4">This trip is not publicly available.</p>
        <button onClick={() => navigate("/")} className="btn btn-primary">
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button onClick={() => navigate(-1)} className="btn btn-ghost btn-sm gap-2">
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
        <h2 className="text-xl font-semibold text-base-content mb-4">Trip Summary</h2>
        {trip.stops && trip.stops.length > 0 ? (
          <div className="space-y-3">
            {trip.stops.map((stop, index) => (
              <div key={index} className="bg-base-100 rounded-lg p-4">
                <h3 className="font-semibold text-base-content mb-2">
                  {stop.city}, {stop.country}
                </h3>
                {stop.description && (
                  <p className="text-base-content/70 text-sm mb-2">{stop.description}</p>
                )}
                <div className="flex items-center gap-4 text-sm text-base-content/70">
                  <span>
                    {formatDate(stop.startDate)} - {formatDate(stop.endDate)}
                  </span>
                  {stop.budget > 0 && (
                    <span>Budget: ${stop.budget.toLocaleString()}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-base-content/70">No stops added to this trip yet.</p>
        )}
      </div>

      <div className="bg-base-200 rounded-lg p-6">
        <div className="flex flex-wrap items-center gap-4">
          <button 
            onClick={handleCopyTrip} 
            className="btn btn-primary gap-2"
            disabled={isCopying}
          >
            {isCopying ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Copying...
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Trip
              </>
            )}
          </button>
          <div className="divider divider-horizontal"></div>
          <span className="text-base-content/70 font-medium">Share:</span>
          <button
            onClick={() => handleShare("facebook")}
            className="btn btn-circle btn-outline"
            title="Share on Facebook"
          >
            <Facebook className="w-5 h-5" />
          </button>
          <button
            onClick={() => handleShare("twitter")}
            className="btn btn-circle btn-outline"
            title="Share on Twitter"
          >
            <Twitter className="w-5 h-5" />
          </button>
          <button
            onClick={() => handleShare("link")}
            className="btn btn-circle btn-outline"
            title="Copy Link"
          >
            <LinkIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PublicTripPage;

