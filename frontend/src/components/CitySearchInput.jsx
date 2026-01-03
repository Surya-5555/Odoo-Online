import { useState, useEffect, useRef } from "react";
import { Search, MapPin, X } from "lucide-react";
import { searchCities } from "../lib/api";
import { useQuery } from "@tanstack/react-query";

const CitySearchInput = ({ value, onChange, placeholder = "Select a Place" }) => {
  const [searchTerm, setSearchTerm] = useState(value || "");
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const { data: citiesData, isLoading } = useQuery({
    queryKey: ["citySearch", searchTerm],
    queryFn: () => searchCities(searchTerm),
    enabled: searchTerm.length > 1 && isOpen,
  });

  const cities = citiesData?.data || [];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectCity = (city) => {
    setSearchTerm(`${city.name}, ${city.country}`);
    onChange(city);
    setIsOpen(false);
  };

  const handleClear = () => {
    setSearchTerm("");
    onChange(null);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-base-content/50" />
        <input
          type="text"
          placeholder={placeholder}
          className="input input-bordered w-full pl-10 pr-10 bg-base-100"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
        />
        {searchTerm && (
          <button
            onClick={handleClear}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 btn btn-ghost btn-xs btn-circle"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {isOpen && searchTerm.length > 1 && (
        <div className="absolute z-50 w-full mt-2 bg-base-100 border border-base-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {isLoading ? (
            <div className="p-4 text-center">
              <span className="loading loading-spinner loading-sm"></span>
            </div>
          ) : cities.length === 0 ? (
            <div className="p-4 text-center text-base-content/70">
              No cities found
            </div>
          ) : (
            <ul className="menu p-2">
              {cities.map((city) => (
                <li key={`${city.name}-${city.country}`}>
                  <button
                    onClick={() => handleSelectCity(city)}
                    className="flex items-center gap-2"
                  >
                    <MapPin className="w-4 h-4 text-primary" />
                    <div className="text-left">
                      <div className="font-medium">{city.name}</div>
                      <div className="text-xs text-base-content/70">{city.country}</div>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default CitySearchInput;

