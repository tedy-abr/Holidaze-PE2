import { useState } from "react";
import { bookingsApi } from "../api/api";
import { checkDateOverlap, calculateNights } from "../utils/bookingDates";

export function useBookingForm(venue, isLoggedIn, navigate, refetchVenue) {
  const [dateRange, setDateRange] = useState([null, null]);
  const [startDate, endDate] = dateRange;
  const [guests, setGuests] = useState(1);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Store receipt separately so its possible to show the confirmation modal with the correct details even if the form is cleared
  const [confirmedReceipt, setConfirmedReceipt] = useState(null);

  const handleDateChange = (update) => {
    const [start, end] = update;
    if (start && end) {
      const hasOverlap = checkDateOverlap(start, end, venue?.bookings || []);
      if (hasOverlap) {
        setErrorMsg("The selected range overlaps with an existing booking.");
        setDateRange([start, null]);
        return;
      }
    }
    setDateRange(update);
    setErrorMsg("");
  };

  const handleBookNow = async () => {
    if (!isLoggedIn) {
      navigate("/auth?form=login");
      return;
    }

    if (!startDate || !endDate) {
      setErrorMsg("Please select both check-in and check-out dates.");
      return;
    }

    if (endDate <= startDate) {
      setErrorMsg("Check-out date must be after check-in date.");
      return;
    }

    const hasOverlap = checkDateOverlap(
      startDate,
      endDate,
      venue?.bookings || [],
    );
    if (hasOverlap) {
      setErrorMsg("The selected dates overlap with an existing reservation.");
      return;
    }

    if (guests > (venue.maxGuests || 10)) {
      setErrorMsg(`Maximum capacity is ${venue.maxGuests} guests.`);
      return;
    }

    setErrorMsg("");
    setBookingLoading(true);

    try {
      await bookingsApi.create(
        startDate.toISOString(),
        endDate.toISOString(),
        guests,
        venue.id,
      );

      const nightsCount = calculateNights(startDate, endDate);

      // Store confirmed details for the modal receipt
      setConfirmedReceipt({
        startDate,
        endDate,
        guests,
        nights: nightsCount,
        totalPrice: nightsCount * venue.price,
      });

      // Clear form so user can't double-book
      setDateRange([null, null]);

      // Refetch venue to update blocked dates on the calendar immediately
      if (refetchVenue) {
        await refetchVenue();
      }

      setShowModal(true);
    } catch (err) {
      setErrorMsg(
        err.message || "Failed to submit reservation. Please try again.",
      );
    } finally {
      setBookingLoading(false);
    }
  };

  return {
    dateRange,
    startDate,
    endDate,
    guests,
    setGuests,
    bookingLoading,
    showModal,
    setShowModal,
    errorMsg,
    setErrorMsg,
    confirmedReceipt,
    handleDateChange,
    handleBookNow,
  };
}
