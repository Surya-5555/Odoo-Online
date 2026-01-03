import { MapPin, DollarSign, TrendingUp } from "lucide-react";

const CityCard = ({ city, onSelect }) => {
  const getCostLevel = (costIndex) => {
    if (costIndex < 30) return { label: "Budget", color: "text-success" };
    if (costIndex < 70) return { label: "Moderate", color: "text-warning" };
    return { label: "Expensive", color: "text-error" };
  };

  const costLevel = getCostLevel(city.costIndex);

  return (
    <div
      className="bg-base-200 rounded-lg overflow-hidden hover:shadow-lg transition-all cursor-pointer group"
      onClick={() => onSelect && onSelect(city)}
    >
      <div className="h-32 bg-gradient-to-r from-primary/20 to-secondary/20 relative overflow-hidden">
        {city.image ? (
          <img
            src={city.image}
            alt={city.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <MapPin className="w-12 h-12 text-primary/50" />
          </div>
        )}
        {city.popularity > 0 && (
          <div className="absolute top-2 right-2 badge badge-primary badge-sm gap-1">
            <TrendingUp className="w-3 h-3" />
            Popular
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-base-content mb-1">{city.name}</h3>
        <p className="text-sm text-base-content/70 mb-3 flex items-center gap-1">
          <MapPin className="w-3 h-3" />
          {city.country}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-base-content/50" />
            <span className={`text-sm font-medium ${costLevel.color}`}>
              {costLevel.label}
            </span>
          </div>
          {city.description && (
            <p className="text-xs text-base-content/60 line-clamp-1 flex-1 ml-2">
              {city.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CityCard;

