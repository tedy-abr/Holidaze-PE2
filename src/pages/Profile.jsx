import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2, Info } from "lucide-react";
import { getStoredAuth, profilesApi, venuesApi, storeAuth } from "../api/api";
import { useProfileDashboard } from "../hooks/useProfileDashboard";
import { useVenueForm } from "../hooks/useVenueForm";
import ProfileHero from "../components/profile/ProfileHero";
import ProfileTabs from "../components/profile/ProfileTabs";
import BookingsList from "../components/profile/BookingsList";
import HostedVenuesList from "../components/profile/HostedVenuesList";
import AvatarModal from "../components/profile/AvatarModal";
import BannerModal from "../components/profile/BannerModal";
import VenueBookingsModal from "../components/profile/VenueBookingsModal";
import VenueFormModal from "../components/profile/VenueFormModal";

export default function Profile() {
  const navigate = useNavigate();
  const { token, profile: storedProfile } = getStoredAuth();

  // Active User Profile State
  const [profile, setProfile] = useState(storedProfile);

  // Use Custom Hooks
  const {
    activeTab,
    setActiveTab,
    bookings,
    venues,
    setVenues,
    isLoadingBookings,
    isLoadingVenues,
    globalError,
    loadDashboardData,
  } = useProfileDashboard(profile);

  const {
    isCreateModalOpen,
    isEditModalOpen,
    editingVenueId,
    formData,
    handleChange,
    isVenueSubmitting,
    venueError,
    openCreateModal,
    openEditModal,
    closeModals,
    handleVenueSubmit,
  } = useVenueForm(loadDashboardData);

  // Remaining Modal States
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const [selectedStaysVenue, setSelectedStaysVenue] = useState(null);
  const [newAvatarUrl, setNewAvatarUrl] = useState("");
  const [isAvatarUpdating, setIsAvatarUpdating] = useState(false);
  const [avatarError, setAvatarError] = useState("");

  const [isBannerModalOpen, setIsBannerModalOpen] = useState(false);
  const [newBannerUrl, setNewBannerUrl] = useState("");
  const [isBannerUpdating, setIsBannerUpdating] = useState(false);
  const [bannerError, setBannerError] = useState("");

  // Redirect to Auth if not logged in
  useEffect(() => {
    if (!token || !storedProfile) {
      navigate("/auth?form=login");
    }
  }, [token, storedProfile, navigate]);

  useEffect(() => {
    loadDashboardData();
  }, [profile?.name, loadDashboardData]);

  // Handle Avatar Update
  const handleUpdateAvatar = async (e) => {
    e.preventDefault();
    setAvatarError("");
    setIsAvatarUpdating(true);

    try {
      if (!newAvatarUrl.trim())
        throw new Error("Please enter a valid image URL.");

      const updatedProfile = await profilesApi.updateAvatar(
        profile.name,
        newAvatarUrl.trim(),
      );

      // Update local storage and reactive header state
      storeAuth(token, updatedProfile, localStorage.getItem("apiKey"));
      setProfile(updatedProfile);
      window.dispatchEvent(new Event("authChange"));

      setIsAvatarModalOpen(false);
      setNewAvatarUrl("");
    } catch (err) {
      setAvatarError(err.message || "Failed to update avatar.");
    } finally {
      setIsAvatarUpdating(false);
    }
  };

  // Handle Banner Update
  const handleUpdateBanner = async (e) => {
    e.preventDefault();
    setBannerError("");
    setIsBannerUpdating(true);

    try {
      if (!newBannerUrl.trim())
        throw new Error("Please enter a valid image URL.");

      const updatedProfile = await profilesApi.updateBanner(
        profile.name,
        newBannerUrl.trim(),
      );

      // Update local storage and reactive header state
      storeAuth(token, updatedProfile, localStorage.getItem("apiKey"));
      setProfile(updatedProfile);
      window.dispatchEvent(new Event("authChange"));

      setIsBannerModalOpen(false);
      setNewBannerUrl("");
    } catch (err) {
      setBannerError(err.message || "Failed to update banner.");
    } finally {
      setIsBannerUpdating(false);
    }
  };

  // Delete Venue
  const handleDeleteVenue = async (id) => {
    if (
      !window.confirm(
        "Are you absolutely sure you want to delete this venue? This action cannot be undone.",
      )
    ) {
      return;
    }

    try {
      await venuesApi.delete(id);
      setVenues((prev) => prev.filter((v) => v.id !== id));
    } catch (err) {
      alert(err.message || "Failed to delete venue.");
    }
  };

  if (!profile) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-slate-50">
        <Loader2 className="w-12 h-12 text-brand animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-80px)] bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <ProfileHero
          profile={profile}
          setIsBannerModalOpen={setIsBannerModalOpen}
          setIsAvatarModalOpen={setIsAvatarModalOpen}
          openCreateModal={openCreateModal}
        />

        {/* Global Error Notice */}
        {globalError && (
          <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-2xl flex items-center">
            <Info className="w-5 h-5 mr-3 flex-shrink-0" />
            {globalError}
          </div>
        )}

        {/* Role Tab Navigation for Venue Managers */}
        {profile.venueManager && (
          <ProfileTabs
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            bookingsCount={bookings.length}
            venuesCount={venues.length}
          />
        )}

        {(!profile.venueManager || activeTab === "bookings") && (
          <BookingsList
            bookings={bookings}
            isLoadingBookings={isLoadingBookings}
          />
        )}

        {profile.venueManager && activeTab === "venues" && (
          <HostedVenuesList
            venues={venues}
            isLoadingVenues={isLoadingVenues}
            openCreateModal={openCreateModal}
            openEditModal={openEditModal}
            handleDeleteVenue={handleDeleteVenue}
            setSelectedStaysVenue={setSelectedStaysVenue}
          />
        )}
      </div>

      {isAvatarModalOpen && (
        <AvatarModal
          setIsAvatarModalOpen={setIsAvatarModalOpen}
          avatarError={avatarError}
          handleUpdateAvatar={handleUpdateAvatar}
          newAvatarUrl={newAvatarUrl}
          setNewAvatarUrl={setNewAvatarUrl}
          isAvatarUpdating={isAvatarUpdating}
        />
      )}

      {isBannerModalOpen && (
        <BannerModal
          setIsBannerModalOpen={setIsBannerModalOpen}
          bannerError={bannerError}
          handleUpdateBanner={handleUpdateBanner}
          newBannerUrl={newBannerUrl}
          setNewBannerUrl={setNewBannerUrl}
          isBannerUpdating={isBannerUpdating}
        />
      )}

      <VenueFormModal
        isCreateModalOpen={isCreateModalOpen}
        isEditModalOpen={isEditModalOpen}
        closeModals={closeModals}
        editingVenueId={editingVenueId}
        venueError={venueError}
        handleVenueSubmit={handleVenueSubmit}
        formData={formData}
        handleChange={handleChange}
        isVenueSubmitting={isVenueSubmitting}
      />

      {selectedStaysVenue && (
        <VenueBookingsModal
          selectedStaysVenue={selectedStaysVenue}
          setSelectedStaysVenue={setSelectedStaysVenue}
        />
      )}
    </div>
  );
}
