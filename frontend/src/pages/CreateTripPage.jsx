import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Loader2, MapPin } from "lucide-react";
import { useCreateTrip } from "../hooks/useTrips";
import { getSuggestions } from "../lib/api";
import { useQuery } from "@tanstack/react-query";
import CitySearchInput from "../components/CitySearchInput";
import SuggestionCard from "../components/SuggestionCard";
import toast from "react-hot-toast";

const CreateTripPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preSelectedCity = searchParams.get("city");
  
  const { mutate: createTripMutation, isPending } = useCreateTrip();
  
  const [formData, setFormData] = useState({
    name: "",
    startDate: "",
    endDate: "",
    selectedCity: null,
  });

  const [suggestionsCity, setSuggestionsCity] = useState(preSelectedCity || "");

  const { data: suggestionsData, isLoading: suggestionsLoading } = useQuery({
    queryKey: ["suggestions", suggestionsCity],
    queryFn: () => getSuggestions(suggestionsCity),
  });

  const suggestions = suggestionsData?.data || { cities: [], activities: [] };
  const allSuggestions = [...(suggestions.cities || []), ...(suggestions.activities || [])].slice(0, 6);

  useEffect(() => {
    if (preSelectedCity) {
      setSuggestionsCity(preSelectedCity);
    }
  }, [preSelectedCity]);

  const handleCitySelect = (city) => {
    if (city) {
      setFormData({
        ...formData,
        selectedCity: city,
        name: formData.name || `Trip to ${city.name}`,
      });
      setSuggestionsCity(city.name);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.startDate || !formData.endDate) {
      toast.error("Please select start and end dates");
      return;
    }

    if (new Date(formData.startDate) > new Date(formData.endDate)) {
      toast.error("End date must be after start date");
      return;
    }

    const tripData = {
      name: formData.name || `Trip ${new Date().toLocaleDateString()}`,
      description: formData.selectedCity 
        ? `Traveling to ${formData.selectedCity.name}, ${formData.selectedCity.country}`
        : "",
      startDate: formData.startDate,
      endDate: formData.endDate,
      coverPhoto: formData.selectedCity?.image || "",
    };

    createTripMutation(tripData, {
      onSuccess: (data) => {
        toast.success("Trip created successfully!");
        navigate(`/trips/${data.data._id}`);
      },
      onError: (error) => {
        toast.error(error.message || "Failed to create trip");
      },
    });
  };

  const handleSuggestionSelect = (item) => {
    // Check if it's a city (has countryCode property which is unique to cities)
    if (item.countryCode) {
      handleCitySelect(item);
    } else if (item.type) {
      // It's an activity - could navigate or show info
      toast.info(`Activity: ${item.name} - Add this in the itinerary builder`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="btn btn-ghost btn-sm gap-2"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-base-content mb-2">
          Plan a new trip
        </h1>
        <p className="text-base-content/70">
          Create your travel itinerary and start planning your adventure
        </p>
      </div>

      {/* Plan a new trip Form Section */}
      <div className="bg-base-200 rounded-lg p-6 space-y-4">
        <h2 className="text-xl font-semibold text-base-content mb-4">Plan a new trip</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Start Date: *</span>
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
              <span className="label-text font-semibold">Select a Place: *</span>
            </label>
            <CitySearchInput
              value={formData.selectedCity ? `${formData.selectedCity.name}, ${formData.selectedCity.country}` : ""}
              onChange={handleCitySelect}
              placeholder="Search and select a destination..."
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Trip Name:</span>
            </label>
            <input
              type="text"
              placeholder="e.g., European Adventure 2024"
              className="input input-bordered bg-base-100"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">End Date: *</span>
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
                  Creating...
                </>
              ) : (
                "Create Trip"
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Suggestions Section */}
      <div className="bg-base-200 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-base-content mb-4">
          Suggestions for Places to Visit / Activities to Perform
        </h2>

        {suggestionsLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : allSuggestions.length === 0 ? (
          <div className="text-center py-8">
            <MapPin className="w-12 h-12 text-base-content/30 mx-auto mb-2" />
            <p className="text-base-content/70 text-sm">
              {suggestionsCity 
                ? `No suggestions available for ${suggestionsCity}`
                : "Select a place above to see suggestions"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {allSuggestions.map((item, index) => {
              const isCity = !!item.countryCode;
              return (
                <SuggestionCard
                  key={`${item.name}-${item.country || item.city}-${index}`}
                  item={item}
                  type={isCity ? "city" : "activity"}
                  onSelect={handleSuggestionSelect}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateTripPage;
        