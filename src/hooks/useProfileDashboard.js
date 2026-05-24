import { useState, useCallback } from "react";
import { profilesApi } from "../api/api";

export function useProfileDashboard(profile) {
  const [activeTab, setActiveTab] = useState("bookings");
  const [bookings, setBookings] = useState([]);
  const [venues, setVenues] = useState([]);
  const [isLoadingBookings, setIsLoadingBookings] = useState(true);
  const [isLoadingVenues, setIsLoadingVenues] = useState(true);
  const [globalError, setGlobalError] = useState("");

  const loadDashboardData = useCallback(async () => {
    if (!profile) return;
    setIsLoadingBookings(true);
    setGlobalError("");

    try {
      const bookingsData = await profilesApi.getBookings(profile.name);
      const now = new Date();
      now.setHours(0, 0, 0, 0);

      // Filter out past bookings to only show upcoming and current stays, sort them chronologically by check-in date.
      const upcomingBookings = [...(bookingsData || [])]
        .filter((b) => new Date(b.dateTo) >= now)
        .sort((a, b) => new Date(a.dateFrom) - new Date(b.dateFrom));
      setBookings(upcomingBookings);
    } catch (err) {
      console.error("Error fetching bookings:", err);
      setGlobalError("Failed to retrieve bookings.");
    } finally {
      setIsLoadingBookings(false);
    }

    if (profile.venueManager) {
      setIsLoadingVenues(true);
      try {
        const venuesData = await profilesApi.getVenues(profile.name);
        setVenues(venuesData || []);
      } catch (err) {
        console.error("Error fetching hosted venues:", err);
      } finally {
        setIsLoadingVenues(false);
      }
    }
  }, [profile]);

  return {
    activeTab,
    setActiveTab,
    bookings,
    venues,
    setVenues,
    isLoadingBookings,
    isLoadingVenues,
    globalError,
    loadDashboardData,
  };
}
