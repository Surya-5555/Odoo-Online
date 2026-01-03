import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Plus, Trash2, GripVertical, Loader2, Save } from "lucide-react";
import { useTrip } from "../hooks/useTrips";
import { useUpdateTrip } from "../hooks/useTrips";
import { updateTripStops } from "../lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import CitySearchInput from "../components/CitySearchInput";
import toast from "react-hot-toast";

const ItineraryBuilderPage = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: tripData, isLoading } = useTrip(tripId);
  const { mutate: updateTripMutation } = useUpdateTrip();

  const [sections, setSections] = useState([]);
  const [isSaving, setIsSaving] = useState(false);

  const updateStopsMutation = useMutation({
    mutationFn: (stops) => updateTripStops(tripId, stops),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trip", tripId] });
      toast.success("Itinerary saved successfully!");
      setIsSaving(false);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to save itinerary");
      setIsSaving(false);
    },
  });

  useEffect(() => {
    if (tripData?.data) {
      const trip = tripData.data;
      if (trip.stops && trip.stops.length > 0) {
        setSections(
          trip.stops.map((stop) => ({
            id: stop._id || `section-${Date.now()}-${Math.random()}`,
            city: stop.city || "",
            country: stop.country || "",
            description: stop.description || "",
            startDate: stop.startDate ? new Date(stop.startDate).toISOString().split("T")[0] : "",
            endDate: stop.endDate ? new Date(stop.endDate).toISOString().split("T")[0] : "",
            budget: stop.budget || 0,
            selectedCity: stop.city && stop.country ? { name: stop.city, country: stop.country } : null,
          }))
        );
      } else {
        // Initialize with one empty section
        setSections([
          {
            id: `section-${Date.now()}`,
            city: "",
            country: "",
            description: "",
            startDate: "",
            endDate: "",
            budget: 0,
            selectedCity: null,
          },
        ]);
      }
    }
  }, [tripData]);

  const handleAddSection = () => {
    setSections([
      ...sections,
      {
        id: `section-${Date.now()}-${Math.random()}`,
        city: "",
        country: "",
        description: "",
        startDate: "",
        endDate: "",
        budget: 0,
        selectedCity: null,
      },
    ]);
  };

  const handleRemoveSection = (sectionId) => {
    if (sections.length === 1) {
      toast.error("You must have at least one section");
      return;
    }
    setSections(sections.filter((section) => section.id !== sectionId));
  };

  const handleSectionChange = (sectionId, field, value) => {
    setSections(
      sections.map((section) => {
        if (section.id === sectionId) {
          if (field === "selectedCity") {
            return {
              ...section,
              selectedCity: value,
              city: value ? value.name : "",
              country: value ? value.country : "",
            };
          }
          return { ...section, [field]: value };
        }
        return section;
      })
    );
  };

  const handleMoveSection = (fromIndex, toIndex) => {
    const newSections = [...sections];
    const [moved] = newSections.splice(fromIndex, 1);
    newSections.splice(toIndex, 0, moved);
    setSections(newSections);
  };

  const handleSave = async () => {
    // Validate all sections
    for (let i = 0; i < sections.length; i++) {
      const section = sections[i];
      if (!section.city || !section.country) {
        toast.error(`Section ${i + 1}: Please select a city`);
        return;
      }
      if (!section.startDate || !section.endDate) {
        toast.error(`Section ${i + 1}: Please select date range`);
        return;
      }
      if (new Date(section.startDate) > new Date(section.endDate)) {
        toast.error(`Section ${i + 1}: End date must be after start date`);
        return;
      }
    }

    setIsSaving(true);

    const stops = sections.map((section, index) => ({
      city: section.city,
      country: section.country,
      description: section.description,
      startDate: section.startDate,
      endDate: section.endDate,
      budget: parseFloat(section.budget) || 0,
      order: index,
    }));

    updateStopsMutation.mutate(stops);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!tripData?.data) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-base-content mb-2">Trip not found</h2>
        <p className="text-base-content/70 mb-4">The trip you're looking for doesn't exist.</p>
        <button onClick={() => navigate("/trips")} className="btn btn-primary">
          Back to Trips
        </button>
      </div>
    );
  }

  const trip = tripData.data;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="btn btn-ghost btn-sm gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <button
          onClick={handleSave}
          className="btn btn-primary gap-2"
          disabled={isSaving}
        >
          {isSaving ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              Save Itinerary
            </>
          )}
        </button>
      </div>

      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-base-content mb-2">
          Build Itinerary
        </h1>
        <p className="text-base-content/70">
          {trip.name} - Add cities, dates, and budgets for each stop
        </p>
      </div>

      <div className="space-y-6">
        {sections.map((section, index) => (
          <div
            key={section.id}
            className="bg-base-200 rounded-lg p-6 space-y-4 border-2 border-base-300"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="cursor-move">
                  <GripVertical className="w-5 h-5 text-base-content/50" />
                </div>
                <h2 className="text-xl font-semibold text-base-content">
                  Section {index + 1}:
                </h2>
              </div>
              {sections.length > 1 && (
                <button
                  onClick={() => handleRemoveSection(section.id)}
                  className="btn btn-ghost btn-sm btn-circle text-error"
                  title="Remove section"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Description</span>
              </label>
              <textarea
                placeholder="All the necessary information about this section. This can be anything like travel section, hotel or any other activity."
                className="textarea textarea-bordered bg-base-100"
                rows="3"
                value={section.description}
                onChange={(e) =>
                  handleSectionChange(section.id, "description", e.target.value)
                }
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Select City *</span>
              </label>
              <CitySearchInput
                value={
                  section.selectedCity
                    ? `${section.selectedCity.name}, ${section.selectedCity.country}`
                    : ""
                }
                onChange={(city) =>
                  handleSectionChange(section.id, "selectedCity", city)
                }
                placeholder="Search and select a city..."
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Date Range: Start Date *</span>
                </label>
                <input
                  type="date"
                  className="input input-bordered bg-base-100"
                  value={section.startDate}
                  onChange={(e) =>
                    handleSectionChange(section.id, "startDate", e.target.value)
                  }
                  min={trip.startDate ? new Date(trip.startDate).toISOString().split("T")[0] : ""}
                  max={trip.endDate ? new Date(trip.endDate).toISOString().split("T")[0] : ""}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Date Range: End Date *</span>
                </label>
                <input
                  type="date"
                  className="input input-bordered bg-base-100"
                  value={section.endDate}
                  onChange={(e) =>
                    handleSectionChange(section.id, "endDate", e.target.value)
                  }
                  min={section.startDate || (trip.startDate ? new Date(trip.startDate).toISOString().split("T")[0] : "")}
                  max={trip.endDate ? new Date(trip.endDate).toISOString().split("T")[0] : ""}
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Budget of this section</span>
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-base-content/70">
                  $
                </span>
                <input
                  type="number"
                  placeholder="0.00"
                  className="input input-bordered bg-base-100 pl-8"
                  value={section.budget || ""}
                  onChange={(e) =>
                    handleSectionChange(section.id, "budget", e.target.value)
                  }
                  min="0"
                  step="0.01"
                />
              </div>
            </div>

            {section.city && (
              <div className="pt-2">
                <Link
                  to={`/activities?tripId=${tripId}&stopId=${section.id}&city=${encodeURIComponent(section.city)}`}
                  className="btn btn-outline btn-sm w-full"
                >
                  Browse Activities for {section.city}
                </Link>
              </div>
            )}
          </div>
        ))}

        <button
          onClick={handleAddSection}
          className="btn btn-outline btn-primary w-full gap-2"
        >
          <Plus className="w-5 h-5" />
          Add another Section
        </button>
      </div>
    </div>
  );
};

export default ItineraryBuilderPage;

