import { MapPin, DollarSign, Clock, Star } from "lucide-react";

const SuggestionCard = ({ item, type = "city", onSelect }) => {
  const isCity = type === "city";

  return (
    <div
      className="bg-base-200 rounded-lg overflow-hidden hover:shadow-lg transition-all cursor-pointer group"
      onClick={() => onSelect && onSelect(item)}
    >
      <div className="h-32 bg-gradient-to-r from-primary/20 to-secondary/20 relative overflow-hidden">
        {item.image ? (
          <img
            src={item.image}
            alt={isCity ? item.name : item.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <MapPin className="w-12 h-12 text-primary/50" />
          </div>
        )}
      </div>

      <div className="p-3">
        <h3 className="font-semibold text-sm text-base-content mb-1 line-clamp-1">
          {item.name}
        </h3>
        {isCity ? (
          <p className="text-xs text-base-content/70 flex items-center gap-1 mb-2">
            <MapPin className="w-3 h-3" />
            {item.country}
          </p>
        ) : (
          <p className="text-xs text-base-content/70 mb-2">
            {item.city}, {item.country}
          </p>
        )}

        <div className="flex items-center justify-between text-xs">
          {isCity ? (
            <div className="flex items-center gap-1">
              <DollarSign className="w-3 h-3 text-base-content/50" />
              <span className="text-base-content/70">
                {item.costIndex < 30 ? "Budget" : item.costIndex < 70 ? "Moderate" : "Expensive"}
              </span>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-1">
                <DollarSign className="w-3 h-3 text-base-content/50" />
                <span className="text-base-content/70">${item.cost || 0}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-base-content/50" />
                <span className="text-base-content/70">{item.duration}h</span>
              </div>
            </>
          )}
          {!isCity && item.rating > 0 && (
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-warning fill-warning" />
              <span className="text-base-content/70">{item.rating.toFixed(1)}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SuggestionCard;

