import { Navigate, Route, Routes } from "react-router-dom";

import HomePage from "./pages/HomePage.jsx";
import SignUpPage from "./pages/SignUpPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import OnboardingPage from "./pages/OnboardingPage.jsx";
import TripsPage from "./pages/TripsPage.jsx";
import CreateTripPage from "./pages/CreateTripPage.jsx";
import TripDetailPage from "./pages/TripDetailPage.jsx";
import EditTripPage from "./pages/EditTripPage.jsx";
import ItineraryBuilderPage from "./pages/ItineraryBuilderPage.jsx";
import ItineraryViewPage from "./pages/ItineraryViewPage.jsx";
import CitySearchPage from "./pages/CitySearchPage.jsx";
import ActivitySearchPage from "./pages/ActivitySearchPage.jsx";
import TripBudgetPage from "./pages/TripBudgetPage.jsx";
import CalendarViewPage from "./pages/CalendarViewPage.jsx";
import CommunityPage from "./pages/CommunityPage.jsx";
import PublicTripPage from "./pages/PublicTripPage.jsx";
import AdminPanelPage from "./pages/AdminPanelPage.jsx";

import { Toaster } from "react-hot-toast";

import PageLoader from "./components/PageLoader.jsx";
import useAuthUser from "./hooks/useAuthUser.js";
import Layout from "./components/Layout.jsx";
import { useThemeStore } from "./store/useThemeStore.js";

const App = () => {
  const { isLoading, authUser } = useAuthUser();
  const { theme } = useThemeStore();

  const isAuthenticated = Boolean(authUser);
  const isOnboarded = authUser?.isOnboarded;

  if (isLoading) return <PageLoader />;

  return (
    <div className="h-screen" data-theme={theme}>
      <Routes>
        <Route
          path="/"
          element={
            isAuthenticated && isOnboarded ? (
              <Layout showSidebar={true}>
                <HomePage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />
        <Route
          path="/signup"
          element={
            !isAuthenticated ? <SignUpPage /> : <Navigate to={isOnboarded ? "/" : "/onboarding"} />
          }
        />
        <Route
          path="/login"
          element={
            !isAuthenticated ? <LoginPage /> : <Navigate to={isOnboarded ? "/" : "/onboarding"} />
          }
        />
        <Route
          path="/profile"
          element={
            isAuthenticated && isOnboarded ? (
              <Layout showSidebar={true}>
                <ProfilePage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />
        <Route
          path="/onboarding"
          element={
            isAuthenticated ? (
              !isOnboarded ? (
                <OnboardingPage />
              ) : (
                <Navigate to="/" />
              )
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/trips"
          element={
            isAuthenticated && isOnboarded ? (
              <Layout showSidebar={true}>
                <TripsPage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />
        <Route
          path="/trips/create"
          element={
            isAuthenticated && isOnboarded ? (
              <Layout showSidebar={true}>
                <CreateTripPage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />
        <Route
          path="/trips/:tripId"
          element={
            isAuthenticated && isOnboarded ? (
              <Layout showSidebar={true}>
                <TripDetailPage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />
        <Route
          path="/trips/:tripId/edit"
          element={
            isAuthenticated && isOnboarded ? (
              <Layout showSidebar={true}>
                <EditTripPage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />
        <Route
          path="/trips/:tripId/itinerary"
          element={
            isAuthenticated && isOnboarded ? (
              <Layout showSidebar={true}>
                <ItineraryBuilderPage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />
        <Route
          path="/trips/:tripId/view"
          element={
            isAuthenticated && isOnboarded ? (
              <Layout showSidebar={true}>
                <ItineraryViewPage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />
        <Route
          path="/cities"
          element={
            isAuthenticated && isOnboarded ? (
              <Layout showSidebar={true}>
                <CitySearchPage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />
        <Route
          path="/activities"
          element={
            isAuthenticated && isOnboarded ? (
              <Layout showSidebar={true}>
                <ActivitySearchPage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />
        <Route
          path="/trips/:tripId/budget"
          element={
            isAuthenticated && isOnboarded ? (
              <Layout showSidebar={true}>
                <TripBudgetPage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />
        <Route
          path="/calendar"
          element={
            isAuthenticated && isOnboarded ? (
              <Layout showSidebar={true}>
                <CalendarViewPage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />
        <Route
          path="/community"
          element={
            isAuthenticated && isOnboarded ? (
              <Layout showSidebar={true}>
                <CommunityPage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />
        <Route
          path="/trip/:tripId/public"
          element={<PublicTripPage />}
        />
        <Route
          path="/admin"
          element={
            isAuthenticated && isOnboarded ? (
              <Layout showSidebar={true}>
                <AdminPanelPage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />
      </Routes>

      <Toaster />
    </div>
  );
};

export default App;