import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Search, Filter, ArrowUpDown, Grid, Plus, Minus, DollarSign, Clock, Loader2, MapPin } from "lucide-react";
import { getCityActivities } from "../lib/api";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";

const ActivitySearchPage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const tripId = searchParams.get("tripId");
  const stopId = searchParams.get("stopId");

  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [costFilter, setCostFilter] = useState("all");
  const [durationFilter, setDurationFilter] = useState("all");
  const [selectedActivities, setSelectedActivities] = useState([]);

  const { data: activitiesData, isLoading } = useQuery({
    queryKey: ["activities", searchTerm, typeFilter, costFilter, durationFilter],
    queryFn: () => getCityActivities({
      ...(searchTerm && { city: searchTerm }),
      ...(typeFilter !== "all" && { type: typeFilter }),
    }),
    enabled: true,
  });

  const activities = activitiesData?.data || [];

  const activityTypes = ["sightseeing", "food", "adventure", "culture", "nightlife", "shopping", "nature", "other"];

  const filteredActivities = activities.filter((activity) => {
    if (costFilter === "free" && activity.cost > 0) return false;
    if (costFilter === "budget" && (activity.cost === 0 || activity.cost > 50)) return false;
    if (costFilter === "moderate" && (activity.cost <= 50 || activity.cost > 200)) return false;
    if (costFilter === "expensive" && activity.cost <= 200) return false;
    if (durationFilter === "short" && activity.duration > 2) return false;
    if (durationFilter === "medium" && (activity.duration <= 2 || activity.duration > 4)) return false;
    if (durationFilter === "long" && activity.duration <= 4) return false;
    return true;
  });

  const handleAddActivity = (activity) => {
    const activityId = activity._id || `${activity.name}-${activity.city}`;
    if (!selectedActivities.find((a) => (a._id || `${a.name}-${a.city}`) === activityId)) {
      setSelectedActivities([...selectedActivities, { ...activity, _id: activityId }]);
      toast.success("Activity added");
    }
  };

  const handleRemoveActivity = (activityId) => {
    setSelectedActivities(selectedActivities.filter((a) => (a._id || `${a.name}-${a.city}`) !== activityId));
    toast.success("Activity removed");
  };

  const isActivitySelected = (activity) => {
    const activityId = activity._id || `${activity.name}-${activity.city}`;
    return selectedActivities.some((a) => (a._id || `${a.name}-${a.city}`) === activityId);
  };

  const handleSaveActivities = () => {
    if (selectedActivities.length === 0) {
      toast.error("Please select at least one activity");
      return;
    }
    if (tripId && stopId) {
      // Navigate to itinerary builder with selected activities
      navigate(`/trips/${tripId}/itinerary?stopId=${stopId}&activities=${JSON.stringify(selectedActivities)}`);
      toast.success("Activities saved");
    } else {
      toast.info("Activities selected. Add them to your trip itinerary.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-base-content mb-2">
          Activity Search
        </h1>
        <p className="text-base-content/70">
          Browse and select things to do in each stop, categorized by interest or cost
        </p>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-base-200 rounded-lg p-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-base-content/50" />
            <input
              type="text"
              placeholder="Search activities (e.g., Paragliding)..."
              className="input input-bordered w-full pl-10 bg-base-100"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-outline gap-2">
              <Grid className="w-4 h-4" />
              {typeFilter === "all" ? "Group by" : typeFilter}
            </label>
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 rounded-box shadow-lg z-[1] w-48 p-2 max-h-60 overflow-y-auto"
            >
              <li>
                <a onClick={() => setTypeFilter("all")}>All Types</a>
              </li>
              {activityTypes.map((type) => (
                <li key={type}>
                  <a onClick={() => setTypeFilter(type)} className="capitalize">{type}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="dropdown">
            <label tabIndex={0} className="btn btn-outline gap-2">
              <Filter className="w-4 h-4" />
              {typeFilter === "all" ? "Filter" : "Type"}
            </label>
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 rounded-box shadow-lg z-[1] w-48 p-2"
            >
              <li>
                <a onClick={() => setTypeFilter("all")}>All Types</a>
              </li>
              {activityTypes.map((type) => (
                <li key={type}>
                  <a onClick={() => setTypeFilter(type)} className="capitalize">{type}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="dropdown">
            <label tabIndex={0} className="btn btn-outline gap-2">
              <DollarSign className="w-4 h-4" />
              {costFilter === "all" ? "Cost" : costFilter}
            </label>
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 rounded-box shadow-lg z-[1] w-40 p-2"
            >
              <li>
                <a onClick={() => setCostFilter("all")}>All Costs</a>
              </li>
              <li>
                <a onClick={() => setCostFilter("free")}>Free</a>
              </li>
              <li>
                <a onClick={() => setCostFilter("budget")}>Budget ($1-$50)</a>
              </li>
              <li>
                <a onClick={() => setCostFilter("moderate")}>Moderate ($51-$200)</a>
              </li>
              <li>
                <a onClick={() => setCostFilter("expensive")}>Expensive ($200+)</a>
              </li>
            </ul>
          </div>

          <div className="dropdown">
            <label tabIndex={0} className="btn btn-outline gap-2">
              <Clock className="w-4 h-4" />
              {durationFilter === "all" ? "Duration" : durationFilter}
            </label>
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 rounded-box shadow-lg z-[1] w-40 p-2"
            >
              <li>
                <a onClick={() => setDurationFilter("all")}>All Durations</a>
              </li>
              <li>
                <a onClick={() => setDurationFilter("short")}>Short (≤2h)</a>
              </li>
              <li>
                <a onClick={() => setDurationFilter("medium")}>Medium (2-4h)</a>
              </li>
              <li>
                <a onClick={() => setDurationFilter("long")}>Long (4h+)</a>
              </li>
            </ul>
          </div>

          <div className="dropdown">
            <label tabIndex={0} className="btn btn-outline gap-2">
              <ArrowUpDown className="w-4 h-4" />
              Sort by
            </label>
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 rounded-box shadow-lg z-[1] w-40 p-2"
            >
              <li>
                <a onClick={() => {}}>Name A-Z</a>
              </li>
              <li>
                <a onClick={() => {}}>Price: Low to High</a>
              </li>
              <li>
                <a onClick={() => {}}>Price: High to Low</a>
              </li>
              <li>
                <a onClick={() => {}}>Duration</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Selected Activities Summary */}
      {selectedActivities.length > 0 && (
        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-base-content">
                {selectedActivities.length} {selectedActivities.length === 1 ? "activity" : "activities"} selected
              </p>
              <p className="text-sm text-base-content/70">
                Total: ${selectedActivities.reduce((sum, a) => sum + (a.cost || 0), 0).toLocaleString()}
              </p>
            </div>
            {tripId && (
              <button onClick={handleSaveActivities} className="btn btn-primary btn-sm">
                Save to Itinerary
              </button>
            )}
          </div>
        </div>
      )}

      {/* Results */}
      <div>
        <h2 className="text-xl font-semibold text-base-content mb-4">Results</h2>
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : filteredActivities.length === 0 ? (
          <div className="bg-base-200 rounded-lg p-12 text-center">
            <MapPin className="w-16 h-16 text-base-content/30 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-base-content mb-2">
              No activities found
            </h3>
            <p className="text-base-content/70">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredActivities.map((activity, index) => {
              const activityId = activity._id || `${activity.name}-${activity.city}-${index}`;
              return (
              <div
                key={activityId}
                className="bg-base-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg font-semibold text-base-content">
                          {activity.name}
                        </h3>
                        <p className="text-sm text-base-content/70 flex items-center gap-2 mt-1">
                          <MapPin className="w-4 h-4" />
                          {activity.city}, {activity.country}
                        </p>
                      </div>
                      {activity.type && (
                        <span className="badge badge-outline capitalize">
                          {activity.type}
                        </span>
                      )}
                    </div>

                    {activity.description && (
                      <p className="text-base-content/70 mb-4">{activity.description}</p>
                    )}

                    <div className="flex items-center gap-4 text-sm">
                      {activity.cost !== undefined && (
                        <div className="flex items-center gap-1 text-base-content/70">
                          <DollarSign className="w-4 h-4" />
                          <span>${activity.cost || 0}</span>
                        </div>
                      )}
                      {activity.duration && (
                        <div className="flex items-center gap-1 text-base-content/70">
                          <Clock className="w-4 h-4" />
                          <span>{activity.duration} hours</span>
                        </div>
                      )}
                      {activity.rating > 0 && (
                        <div className="flex items-center gap-1 text-base-content/70">
                          <span>⭐ {activity.rating.toFixed(1)}</span>
                        </div>
                      )}
                    </div>

                    {activity.image && (
                      <div className="mt-4 rounded-lg overflow-hidden">
                        <img
                          src={activity.image}
                          alt={activity.name}
                          className="w-full h-48 object-cover"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex-shrink-0">
                    {isActivitySelected(activity) ? (
                      <button
                        onClick={() => handleRemoveActivity(activity._id || `${activity.name}-${activity.city}`)}
                        className="btn btn-error btn-sm gap-2"
                      >
                        <Minus className="w-4 h-4" />
                        Remove
                      </button>
                    ) : (
                      <button
                        onClick={() => handleAddActivity(activity)}
                        className="btn btn-primary btn-sm gap-2"
                      >
                        <Plus className="w-4 h-4" />
                        Add
                      </button>
                    )}
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivitySearchPage;

