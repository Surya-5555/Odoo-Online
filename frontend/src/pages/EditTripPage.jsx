import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useTrip } from "../hooks/useTrips";
import { useUpdateTrip } from "../hooks/useTrips";
import toast from "react-hot-toast";
import { useState, useEffect } from "react";

const EditTripPage = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const { data: tripData, isLoading } = useTrip(tripId);
  const { mutate: updateTripMutation, isPending } = useUpdateTrip();
  
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    startDate: "",
    endDate: "",
    coverPhoto: "",
  });

  useEffect(() => {
    if (tripData?.data) {
      const trip = tripData.data;
      setFormData({
        name: trip.name || "",
        description: trip.description || "",
        startDate: trip.startDate ? new Date(trip.startDate).toISOString().split('T')[0] : "",
        endDate: trip.endDate ? new Date(trip.endDate).toISOString().split('T')[0] : "",
        coverPhoto: trip.coverPhoto || "",
      });
    }
  }, [tripData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.startDate || !formData.endDate) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (new Date(formData.startDate) > new Date(formData.endDate)) {
      toast.error("End date must be after start date");
      return;
    }

    updateTripMutation(
      {
        tripId,
        ...formData,
      },
      {
        onSuccess: () => {
          toast.success("Trip updated successfully!");
          navigate(`/trips/${tripId}`);
        },
        onError: (error) => {
          toast.error(error.message || "Failed to update trip");
        },
      }
    );
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="btn btn-ghost btn-sm gap-2"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-base-content mb-2">
          Edit Trip
        </h1>
        <p className="text-base-content/70">
          Update your travel itinerary details
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-base-200 rounded-lg p-6 space-y-4">
        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Trip Name *</span>
          </label>
          <input
            type="text"
            placeholder="e.g., European Adventure 2024"
            className="input input-bordered bg-base-100"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Description</span>
          </label>
          <textarea
            placeholder="Tell us about your trip..."
            className="textarea textarea-bordered bg-base-100"
            rows="4"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Start Date *</span>
            </label>
            <input
              type="date"
              className="input input-bordered bg-base-100"
              value={formData.startDate}
              onChange={(e) =>
                setFormData({ ...formData, startDate: e.target.value })
              }
              required
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">End Date *</span>
            </label>
            <input
              type="date"
              className="input input-bordered bg-base-100"
              value={formData.endDate}
              onChange={(e) =>
                setFormData({ ...formData, endDate: e.target.value })
              }
              required
            />
          </div>
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-semibold">Cover Photo URL</span>
          </label>
          <input
            type="url"
            placeholder="https://example.com/image.jpg"
            className="input input-bordered bg-base-100"
            value={formData.coverPhoto}
            onChange={(e) =>
              setFormData({ ...formData, coverPhoto: e.target.value })
            }
          />
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn btn-ghost flex-1"
            disabled={isPending}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary flex-1 gap-2"
            disabled={isPending}
          >
            {isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Updating...
              </>
            ) : (
              "Update Trip"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditTripPage;

