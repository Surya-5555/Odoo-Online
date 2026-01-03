import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Calendar, Search, Filter, ArrowUpDown, Grid } from "lucide-react";
import { useTrips } from "../hooks/useTrips";
import { Link } from "react-router-dom";

const CalendarViewPage = () => {
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedTrip, setSelectedTrip] = useState(null);

  const { data: tripsData, isLoading } = useTrips({ limit: 100 });

  const trips = tripsData?.data?.trips || [];

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const getTripsForDate = (date) => {
    const dateStr = date.toISOString().split("T")[0];
    return trips.filter((trip) => {
      const startDate = new Date(trip.startDate).toISOString().split("T")[0];
      const endDate = new Date(trip.endDate).toISOString().split("T")[0];
      return dateStr >= startDate && dateStr <= endDate;
    });
  };

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentDate);

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const formatTripName = (name) => {
    return name.length > 15 ? name.substring(0, 15) + "..." : name;
  };

  const renderCalendarDays = () => {
    const days = [];
    
    // Empty cells for days before the month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(
        <div key={`empty-${i}`} className="h-24 bg-base-200/50 border border-base-300"></div>
      );
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const tripsForDay = getTripsForDate(date);
      const isToday = 
        date.toDateString() === new Date().toDateString();

      days.push(
        <div
          key={day}
          className={`h-24 border border-base-300 p-1 overflow-y-auto ${
            isToday ? "bg-primary/10 border-primary" : "bg-base-200"
          }`}
        >
          <div className={`text-xs font-semibold mb-1 ${isToday ? "text-primary" : "text-base-content/70"}`}>
            {day}
          </div>
          <div className="space-y-1">
            {tripsForDay.slice(0, 2).map((trip) => (
              <Link
                key={trip._id}
                to={`/trips/${trip._id}`}
                className="block text-xs p-1 rounded bg-primary/20 hover:bg-primary/30 text-primary-content truncate"
                title={trip.name}
              >
                {formatTripName(trip.name)}
              </Link>
            ))}
            {tripsForDay.length > 2 && (
              <div className="text-xs text-base-content/50 px-1">
                +{tripsForDay.length - 2} more
              </div>
            )}
          </div>
        </div>
      );
    }

    return days;
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Search and Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-base-content/50" />
          <input
            type="text"
            placeholder="Search trips..."
            className="input input-bordered w-full pl-10 bg-base-100"
          />
        </div>
        <div className="flex gap-2">
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-outline gap-2">
              <Grid className="w-4 h-4" />
              Group by
            </label>
            <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box shadow-lg z-[1] w-40 p-2">
              <li><a>Month</a></li>
              <li><a>Status</a></li>
            </ul>
          </div>
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-outline gap-2">
              <Filter className="w-4 h-4" />
              Filter
            </label>
            <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box shadow-lg z-[1] w-40 p-2">
              <li><a>All Trips</a></li>
              <li><a>Upcoming</a></li>
              <li><a>Completed</a></li>
            </ul>
          </div>
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-outline gap-2">
              <ArrowUpDown className="w-4 h-4" />
              Sort by
            </label>
            <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box shadow-lg z-[1] w-40 p-2">
              <li><a>Date</a></li>
              <li><a>Name</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Calendar Header */}
      <div className="bg-base-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={prevMonth}
            className="btn btn-ghost btn-sm btn-circle"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h2 className="text-2xl font-bold text-base-content">
            {monthNames[month]} {year}
          </h2>
          <button
            onClick={nextMonth}
            className="btn btn-ghost btn-sm btn-circle"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-0 border border-base-300 rounded-lg overflow-hidden">
          {/* Day headers */}
          {dayNames.map((day) => (
            <div
              key={day}
              className="bg-base-300 p-2 text-center font-semibold text-base-content border-b border-base-300"
            >
              {day}
            </div>
          ))}

          {/* Calendar days */}
          {renderCalendarDays()}
        </div>
      </div>

      {/* Legend */}
      <div className="bg-base-200 rounded-lg p-4">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-primary/10 border border-primary"></div>
            <span className="text-sm text-base-content/70">Today</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-primary/20"></div>
            <span className="text-sm text-base-content/70">Scheduled Trip</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarViewPage;

