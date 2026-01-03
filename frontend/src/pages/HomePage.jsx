import useAuthUser from '../hooks/useAuthUser';

const HomePage = () => {
  const { authUser } = useAuthUser();

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg p-4 sm:p-6">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="avatar">
            <div className="w-12 sm:w-16 rounded-full">
              <img src={authUser?.profilePic} alt="Profile" />
            </div>
          </div>
          <div>
            <h1 className="text-lg sm:text-2xl font-bold text-base-content">
              Welcome back, {authUser?.fullName}!
            </h1>
            <p className="text-sm sm:text-base text-base-content/70">
              Start planning your next adventure with GlobeTrotter
            </p>
          </div>
        </div>
      </div>

      {/* Coming Soon Section */}
      <div className="bg-base-200 rounded-lg p-8 sm:p-12 text-center">
        <div className="max-w-md mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-base-content mb-4">
            Your Travel Planning Hub
          </h2>
          <p className="text-base-content/70 mb-6">
            We're building amazing features to help you plan your perfect trips. Stay tuned!
          </p>
          <div className="flex items-center justify-center gap-2 text-primary">
            <span className="loading loading-spinner loading-md"></span>
            <span className="text-sm">Coming soon...</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
