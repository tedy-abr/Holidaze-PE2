import { useState } from "react";
import { venuesApi } from "../api/api";
import {
  createVenuePayload,
  validateVenuePayload,
} from "../utils/venuePayload";

export function useVenueForm(loadDashboardData) {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingVenueId, setEditingVenueId] = useState(null);

  const defaultFormData = {
    title: "",
    description: "",
    price: "",
    maxGuests: "",
    mediaUrl: "",
    rating: "",
    wifi: false,
    parking: false,
    breakfast: false,
    pets: false,
    city: "",
    country: "",
    address: "",
    zip: "",
  };

  const [formData, setFormData] = useState(defaultFormData);
  const [isVenueSubmitting, setIsVenueSubmitting] = useState(false);
  const [venueError, setVenueError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const openCreateModal = () => {
    setEditingVenueId(null);
    setFormData(defaultFormData);
    setVenueError("");
    setIsCreateModalOpen(true);
  };

  const openEditModal = (venue) => {
    setEditingVenueId(venue.id);
    setFormData({
      title: venue.name || "",
      description: venue.description || "",
      price: venue.price || "",
      maxGuests: venue.maxGuests || "",
      mediaUrl: venue.media?.[0]?.url || "",
      rating: venue.rating || "",
      wifi: venue.meta?.wifi || false,
      parking: venue.meta?.parking || false,
      breakfast: venue.meta?.breakfast || false,
      pets: venue.meta?.pets || false,
      city: venue.location?.city || "",
      country: venue.location?.country || "",
      address: venue.location?.address || "",
      zip: venue.location?.zip || "",
    });
    setVenueError("");
    setIsEditModalOpen(true);
  };

  const handleVenueSubmit = async (e) => {
    e.preventDefault();
    setVenueError("");
    setIsVenueSubmitting(true);

    if (!formData.mediaUrl.trim()) {
      setVenueError("Venue image URL is required.");
      setIsVenueSubmitting(false);
      return;
    }

    try {
      const venuePayload = createVenuePayload(formData);
      validateVenuePayload(venuePayload);

      if (editingVenueId) {
        await venuesApi.update(editingVenueId, venuePayload);
      } else {
        await venuesApi.create(venuePayload);
      }

      await loadDashboardData();
      setIsCreateModalOpen(false);
      setIsEditModalOpen(false);
    } catch (err) {
      setVenueError(err.message || "Failed to submit venue.");
    } finally {
      setIsVenueSubmitting(false);
    }
  };

  const closeModals = () => {
    setIsCreateModalOpen(false);
    setIsEditModalOpen(false);
  };

  return {
    isCreateModalOpen,
    isEditModalOpen,
    editingVenueId,
    formData,
    handleChange,
    isVenueSubmitting,
    venueError,
    openCreateModal,
    openEditModal,
    handleVenueSubmit,
    closeModals,
  };
}
