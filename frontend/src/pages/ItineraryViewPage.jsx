import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Calendar, List, MapPin, Clock, DollarSign, Loader2 } from "lucide-react";
import { useTrip } from "../hooks/useTrips";

const ItineraryViewPage = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const { data: tripData, isLoading } = useTrip(tripId);
  const [viewMode, setViewMode] = useState("list"); // "list" or "calendar"

  const trip = tripData?.data;

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  const formatTime = (timeString) => {
    if (!timeString) return "";
    return timeString;
  };

  const getDaysBetween = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays + 1;
  };

  const generateDayWiseItinerary = () => {
    if (!trip?.stops || trip.stops.length === 0) return [];

    const itinerary = [];
    let currentDate = new Date(trip.startDate);

    trip.stops.forEach((stop, stopIndex) => {
      const stopStart = new Date(stop.startDate);
      const stopEnd = new Date(stop.endDate);
      const daysInStop = getDaysBetween(stop.startDate, stop.endDate);

      for (let day = 0; day < daysInStop; day++) {
        const dayDate = new Date(stopStart);
        dayDate.setDate(stopStart.getDate() + day);

        itinerary.push({
          date: dayDate,
          stop: stop,
          dayNumber: itinerary.length + 1,
          isFirstDayOfStop: day === 0,
        });
      }
    });

    return itinerary.sort((a, b) => a.date - b.date);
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
        <button onClick={() => navigate("/trips")} className="btn btn-primary">
          Back to Trips
        </button>
      </div>
    );
  }

  const dayWiseItinerary = generateDayWiseItinerary();

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="btn btn-ghost btn-sm gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode("list")}
            className={`btn btn-sm ${viewMode === "list" ? "btn-primary" : "btn-ghost"}`}
          >
            <List className="w-4 h-4" />
            List
          </button>
          <button
            onClick={() => setViewMode("calendar")}
            className={`btn btn-sm ${viewMode === "calendar" ? "btn-primary" : "btn-ghost"}`}
          >
            <Calendar className="w-4 h-4" />
            Calendar
          </button>
        </div>
      </div>

      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-base-content mb-2">
          {trip.name} - Itinerary
        </h1>
        <p className="text-base-content/70">
          {formatDate(trip.startDate)} - {formatDate(trip.endDate)}
        </p>
      </div>

      {trip.stops && trip.stops.length > 0 ? (
        viewMode === "list" ? (
          <div className="space-y-6">
            {dayWiseItinerary.map((day, index) => (
              <div
                key={index}
                className="bg-base-200 rounded-lg p-6 border-l-4 border-primary"
              >
                {day.isFirstDayOfStop && (
                  <div className="mb-4 pb-4 border-b border-base-300">
                    <h2 className="text-xl font-semibold text-base-content flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-primary" />
                      {day.stop.city}, {day.stop.country}
                    </h2>
                    {day.stop.description && (
                      <p className="text-base-content/70 mt-2">{day.stop.description}</p>
                    )}
                    <div className="flex items-center gap-4 mt-2 text-sm text-base-content/70">
                      <span>
                        {formatDate(day.stop.startDate)} - {formatDate(day.stop.endDate)}
                      </span>
                      {day.stop.budget > 0 && (
                        <span className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          ${day.stop.budget.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-primary/10 rounded-lg flex flex-col items-center justify-center">
                      <span className="text-2xl font-bold text-primary">Day</span>
                      <span className="text-lg font-semibold text-primary">{day.dayNumber}</span>
                    </div>
                    <p className="text-xs text-base-content/70 mt-2 text-center">
                      {formatDate(day.date)}
                    </p>
                  </div>

                  <div className="flex-1">
                    {day.stop.activities && day.stop.activities.length > 0 ? (
                      <div className="space-y-3">
                        {day.stop.activities.map((activity, actIndex) => (
                          <div
                            key={actIndex}
                            className="bg-base-100 rounded-lg p-4 border border-base-300"
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h3 className="font-semibold text-base-content">
                                  {activity.name}
                                </h3>
                                {activity.description && (
                                  <p className="text-sm text-base-content/70 mt-1">
                                    {activity.description}
                                  </p>
                                )}
                                <div className="flex items-center gap-4 mt-2 text-sm text-base-content/70">
                                  {activity.time && (
                                    <span className="flex items-center gap-1">
                                      <Clock className="w-4 h-4" />
                                      {formatTime(activity.time)}
                                    </span>
                                  )}
                                  {activity.duration && (
                                    <span>{activity.duration} hours</span>
                                  )}
                                  {activity.cost > 0 && (
                                    <span className="flex items-center gap-1">
                                      <DollarSign className="w-4 h-4" />
                                      ${activity.cost}
                                    </span>
                                  )}
                                  {activity.type && (
                                    <span className="badge badge-sm badge-outline">
                                      {activity.type}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="bg-base-100 rounded-lg p-4 border border-base-300 text-center text-base-content/70">
                        <p>No activities planned for this day</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-base-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-base-content mb-4">Calendar View</h2>
            <div className="grid grid-cols-1 md:grid-cols-7 gap-2">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div key={day} className="text-center font-semibold text-base-content/70 text-sm">
                  {day}
                </div>
              ))}
              {dayWiseItinerary.map((day, index) => (
                <div
                  key={index}
                  className="bg-base-100 rounded-lg p-3 border border-base-300 min-h-24"
                >
                  <div className="text-xs font-semibold text-primary mb-1">
                    Day {day.dayNumber}
                  </div>
                  <div className="text-xs text-base-content/70 mb-2">
                    {formatDate(day.date)}
                  </div>
                  {day.isFirstDayOfStop && (
                    <div className="text-xs font-medium text-base-content">
                      {day.stop.city}
                    </div>
                  )}
                  {day.stop.activities && day.stop.activities.length > 0 && (
                    <div className="text-xs text-base-content/70 mt-1">
                      {day.stop.activities.length} activities
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )
      ) : (
        <div className="bg-base-200 rounded-lg p-12 text-center">
          <MapPin className="w-16 h-16 text-base-content/30 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-base-content mb-2">
            No itinerary yet
          </h3>
          <p className="text-base-content/70 mb-4">
            Build your itinerary to see the day-wise plan
          </p>
          <button
            onClick={() => navigate(`/trips/${tripId}/itinerary`)}
            className="btn btn-primary"
          >
            Build Itinerary
          </button>
        </div>
      )}
    </div>
  );
};

export default ItineraryViewPage;

