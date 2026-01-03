import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Search, MapPin, DollarSign, TrendingUp, Plus, Filter, Loader2 } from "lucide-react";
import { searchCities } from "../lib/api";
import { useQuery } from "@tanstack/react-query";
import CityCard from "../components/CityCard";
import toast from "react-hot-toast";

const CitySearchPage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const tripId = searchParams.get("tripId");

  const [searchTerm, setSearchTerm] = useState("");
  const [countryFilter, setCountryFilter] = useState("all");
  const [costFilter, setCostFilter] = useState("all");

  const { data: citiesData, isLoading } = useQuery({
    queryKey: ["citySearch", searchTerm],
    queryFn: () => searchCities(searchTerm || ""),
    enabled: true,
  });

  const cities = citiesData?.data || [];
  const uniqueCountries = [...new Set(cities.map((city) => city.country))].sort();

  const filteredCities = cities.filter((city) => {
    if (countryFilter !== "all" && city.country !== countryFilter) return false;
    if (costFilter === "budget" && city.costIndex >= 30) return false;
    if (costFilter === "moderate" && (city.costIndex < 30 || city.costIndex >= 70)) return false;
    if (costFilter === "expensive" && city.costIndex < 70) return false;
    return true;
  });

  const handleAddToTrip = (city) => {
    if (tripId) {
      navigate(`/trips/${tripId}/itinerary?city=${encodeURIComponent(city.name)}`);
      toast.success(`${city.name} added to trip`);
    } else {
      navigate(`/trips/create?city=${encodeURIComponent(city.name)}`);
      toast.success(`Creating trip with ${city.name}`);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-base-content mb-2">
          City Search
        </h1>
        <p className="text-base-content/70">
          Discover and explore cities around the world. Add them to your trips or get inspired.
        </p>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-base-200 rounded-lg p-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-base-content/50" />
            <input
              type="text"
              placeholder="Search cities..."
              className="input input-bordered w-full pl-10 bg-base-100"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-outline gap-2">
              <Filter className="w-4 h-4" />
              {countryFilter === "all" ? "All Countries" : countryFilter}
            </label>
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 rounded-box shadow-lg z-[1] w-48 p-2 max-h-60 overflow-y-auto"
            >
              <li>
                <a onClick={() => setCountryFilter("all")}>All Countries</a>
              </li>
              {uniqueCountries.map((country) => (
                <li key={country}>
                  <a onClick={() => setCountryFilter(country)}>{country}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="dropdown">
            <label tabIndex={0} className="btn btn-outline gap-2">
              <DollarSign className="w-4 h-4" />
              {costFilter === "all"
                ? "All Costs"
                : costFilter === "budget"
                ? "Budget"
                : costFilter === "moderate"
                ? "Moderate"
                : "Expensive"}
            </label>
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 rounded-box shadow-lg z-[1] w-40 p-2"
            >
              <li>
                <a onClick={() => setCostFilter("all")}>All Costs</a>
              </li>
              <li>
                <a onClick={() => setCostFilter("budget")}>Budget</a>
              </li>
              <li>
                <a onClick={() => setCostFilter("moderate")}>Moderate</a>
              </li>
              <li>
                <a onClick={() => setCostFilter("expensive")}>Expensive</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Results */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : filteredCities.length === 0 ? (
        <div className="bg-base-200 rounded-lg p-12 text-center">
          <MapPin className="w-16 h-16 text-base-content/30 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-base-content mb-2">
            No cities found
          </h3>
          <p className="text-base-content/70">
            {searchTerm
              ? "Try a different search term or adjust your filters"
              : "Start searching for cities to explore"}
          </p>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <p className="text-base-content/70">
              Found {filteredCities.length} {filteredCities.length === 1 ? "city" : "cities"}
            </p>
            {tripId && (
              <p className="text-sm text-primary">
                Cities will be added to your trip
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCities.map((city, index) => (
              <div key={`${city.name}-${city.country}-${index}`} className="relative">
                <CityCard city={city} />
                <div className="mt-2">
                  <button
                    onClick={() => handleAddToTrip(city)}
                    className="btn btn-primary btn-sm w-full gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    {tripId ? "Add to Trip" : "Create Trip"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default CitySearchPage;

