import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, DollarSign, AlertCircle, TrendingUp, Calendar, Loader2 } from "lucide-react";
import { useTrip } from "../hooks/useTrips";

const TripBudgetPage = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const { data: tripData, isLoading } = useTrip(tripId);

  const trip = tripData?.data;

  const calculateBudgetBreakdown = () => {
    if (!trip) return null;

    const budget = trip.budget || {};
    const stops = trip.stops || [];

    const breakdown = {
      transport: budget.transport || 0,
      accommodation: budget.accommodation || 0,
      activities: budget.activities || 0,
      meals: budget.meals || 0,
      stops: stops.reduce((sum, stop) => sum + (stop.budget || 0), 0),
    };

    breakdown.total = budget.total || breakdown.stops;

    return breakdown;
  };

  const calculateAverageCostPerDay = () => {
    if (!trip) return 0;

    const startDate = new Date(trip.startDate);
    const endDate = new Date(trip.endDate);
    const diffTime = Math.abs(endDate - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    const breakdown = calculateBudgetBreakdown();
    return breakdown ? breakdown.total / diffDays : 0;
  };

  const getBudgetAlert = () => {
    if (!trip) return null;

    const breakdown = calculateBudgetBreakdown();
    const avgCostPerDay = calculateAverageCostPerDay();

    // Simple alert logic - can be enhanced
    if (avgCostPerDay > 500) {
      return {
        type: "warning",
        message: "High average cost per day detected",
      };
    }

    return null;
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

  const breakdown = calculateBudgetBreakdown();
  const avgCostPerDay = calculateAverageCostPerDay();
  const budgetAlert = getBudgetAlert();

  const chartData = breakdown
    ? [
        { name: "Transport", value: breakdown.transport, color: "bg-primary" },
        { name: "Accommodation", value: breakdown.accommodation, color: "bg-secondary" },
        { name: "Activities", value: breakdown.activities, color: "bg-accent" },
        { name: "Meals", value: breakdown.meals, color: "bg-info" },
        { name: "Other", value: breakdown.stops - breakdown.transport - breakdown.accommodation - breakdown.activities - breakdown.meals, color: "bg-warning" },
      ].filter((item) => item.value > 0)
    : [];

  const maxValue = Math.max(...chartData.map((d) => d.value), 1);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <button onClick={() => navigate(-1)} className="btn btn-ghost btn-sm gap-2">
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-base-content mb-2">
          Trip Budget & Cost Breakdown
        </h1>
        <p className="text-base-content/70">{trip.name}</p>
      </div>

      {/* Budget Alert */}
      {budgetAlert && (
        <div className={`alert ${budgetAlert.type === "warning" ? "alert-warning" : "alert-info"}`}>
          <AlertCircle className="w-5 h-5" />
          <span>{budgetAlert.message}</span>
        </div>
      )}

      {/* Total Budget Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-base-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-base-content/70">Total Budget</span>
            <DollarSign className="w-5 h-5 text-primary" />
          </div>
          <p className="text-3xl font-bold text-base-content">
            ${(breakdown?.total || 0).toLocaleString()}
          </p>
        </div>

        <div className="bg-base-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-base-content/70">Average Cost per Day</span>
            <TrendingUp className="w-5 h-5 text-secondary" />
          </div>
          <p className="text-3xl font-bold text-base-content">
            ${avgCostPerDay.toFixed(2)}
          </p>
        </div>

        <div className="bg-base-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-base-content/70">Trip Duration</span>
            <Calendar className="w-5 h-5 text-accent" />
          </div>
          <p className="text-3xl font-bold text-base-content">
            {(() => {
              const startDate = new Date(trip.startDate);
              const endDate = new Date(trip.endDate);
              const diffTime = Math.abs(endDate - startDate);
              const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
              return `${diffDays} ${diffDays === 1 ? "day" : "days"}`;
            })()}
          </p>
        </div>
      </div>

      {/* Cost Breakdown */}
      <div className="bg-base-200 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-base-content mb-6">Cost Breakdown</h2>

        {/* Bar Chart */}
        <div className="space-y-4 mb-8">
          {chartData.map((item, index) => (
            <div key={index}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className={`w-4 h-4 rounded ${item.color}`}></div>
                  <span className="font-medium text-base-content">{item.name}</span>
                </div>
                <span className="font-semibold text-base-content">
                  ${item.value.toLocaleString()}
                </span>
              </div>
              <div className="w-full bg-base-300 rounded-full h-4">
                <div
                  className={`h-4 rounded-full ${item.color}`}
                  style={{
                    width: `${(item.value / maxValue) * 100}%`,
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Breakdown Table */}
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr>
                <th>Category</th>
                <th className="text-right">Amount</th>
                <th className="text-right">Percentage</th>
              </tr>
            </thead>
            <tbody>
              {chartData.map((item, index) => (
                <tr key={index}>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded ${item.color}`}></div>
                      {item.name}
                    </div>
                  </td>
                  <td className="text-right font-semibold">
                    ${item.value.toLocaleString()}
                  </td>
                  <td className="text-right">
                    {breakdown?.total
                      ? ((item.value / breakdown.total) * 100).toFixed(1)
                      : 0}
                    %
                  </td>
                </tr>
              ))}
              <tr className="font-bold">
                <td>Total</td>
                <td className="text-right">${(breakdown?.total || 0).toLocaleString()}</td>
                <td className="text-right">100%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Stop-wise Breakdown */}
      {trip.stops && trip.stops.length > 0 && (
        <div className="bg-base-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-base-content mb-4">Budget by Stop</h2>
          <div className="space-y-3">
            {trip.stops.map((stop, index) => (
              <div
                key={index}
                className="bg-base-100 rounded-lg p-4 flex items-center justify-between"
              >
                <div>
                  <p className="font-semibold text-base-content">
                    {stop.city}, {stop.country}
                  </p>
                  <p className="text-sm text-base-content/70">
                    {new Date(stop.startDate).toLocaleDateString()} -{" "}
                    {new Date(stop.endDate).toLocaleDateString()}
                  </p>
                </div>
                <p className="text-lg font-bold text-base-content">
                  ${(stop.budget || 0).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TripBudgetPage;

