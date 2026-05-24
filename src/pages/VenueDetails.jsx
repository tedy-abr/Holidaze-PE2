import { useParams, Link, useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { getStoredAuth } from "../api/api";
import { useVenueDetails } from "../hooks/useVenueDetails";
import { useBookingForm } from "../hooks/useBookingForm";
import { getVenueDisplayData } from "../utils/venueDisplay";
import { getExcludedIntervals } from "../utils/bookingDates";
import VenueHeader from "../components/venue/VenueHeader";
import VenueImage from "../components/venue/VenueImage";
import HostInfo from "../components/venue/HostInfo";
import AmenitiesList from "../components/venue/AmenitiesList";
import BookingSuccessModal from "../components/venue/BookingSuccessModal";
import BookingCard from "../components/venue/BookingCard";

export default function VenueDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { venue, loading, error, refetchVenue } = useVenueDetails(id);
  const { token } = getStoredAuth();
  const isLoggedIn = !!token;

  const {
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
  } = useBookingForm(venue, isLoggedIn, navigate, refetchVenue);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse space-y-8">
        <div className="h-6 bg-slate-200 rounded-lg w-28"></div>
        <div className="space-y-3">
          <div className="h-10 bg-slate-200 rounded-lg w-1/3"></div>
          <div className="h-4 bg-slate-200 rounded-lg w-1/4"></div>
        </div>
        <div className="h-[400px] md:h-[500px] bg-slate-200 rounded-3xl w-full"></div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div className="h-20 bg-slate-200 rounded-2xl w-full"></div>
            <div className="h-32 bg-slate-200 rounded-2xl w-full"></div>
          </div>
          <div className="h-96 bg-slate-200 rounded-2xl w-full"></div>
        </div>
      </div>
    );
  }

  if (error || !venue) {
    return (
      <div className="max-w-md mx-auto my-20 text-center py-12 px-6 bg-red-50 border border-red-100 rounded-3xl">
        <h3 className="text-xl font-bold text-red-700 mb-2">Venue Not Found</h3>
        <p className="text-red-500 mb-6">
          {error || "Could not load details for this venue."}
        </p>
        <Link
          to="/"
          className="inline-block bg-brand hover:bg-brand-hover text-white font-semibold py-3 px-6 rounded-xl transition-colors shadow-md shadow-brand/10"
        >
          Back to Explorer
        </Link>
      </div>
    );
  }

  const {
    displayTitle,
    displayImage,
    displayLocation,
    displayAddress,
    displayZip,
    hostName,
    hostAvatar,
    amenities,
  } = getVenueDisplayData(venue);

  const excludedIntervals = getExcludedIntervals(venue?.bookings);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back button */}
      <Link
        to="/"
        className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-brand transition-colors mb-6"
      >
        <ChevronLeft className="w-4 h-4 mr-1" />
        Back to all venues
      </Link>

      {/* Header */}
      <VenueHeader
        displayTitle={displayTitle}
        rating={venue.rating}
        displayAddress={displayAddress}
        displayZip={displayZip}
        displayLocation={displayLocation}
        maxGuests={venue.maxGuests}
      />

      <VenueImage displayImage={displayImage} displayTitle={displayTitle} />

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-10">
          {/* Host Info */}
          <HostInfo hostName={hostName} hostAvatar={hostAvatar} />

          {/* Description */}
          <div>
            <h3 className="text-xl font-semibold font-sans text-slate-900 mb-4">
              About {venue?.name ? venue.name : "this place"}
            </h3>
            <p className="text-slate-600 leading-relaxed">
              {venue.description || "No description provided."}
            </p>
          </div>

          {/* Amenities */}
          <AmenitiesList amenities={amenities} />
        </div>

        {/* Right Column: Booking Card */}
        <BookingCard
          venue={venue}
          startDate={startDate}
          endDate={endDate}
          handleDateChange={handleDateChange}
          excludedIntervals={excludedIntervals}
          guests={guests}
          setGuests={setGuests}
          errorMsg={errorMsg}
          handleBookNow={handleBookNow}
          bookingLoading={bookingLoading}
          isLoggedIn={isLoggedIn}
        />
      </div>

      {/* Success Booking Modal */}
      <BookingSuccessModal
        showModal={showModal}
        setShowModal={setShowModal}
        displayTitle={displayTitle}
        startDate={confirmedReceipt?.startDate}
        endDate={confirmedReceipt?.endDate}
        guests={confirmedReceipt?.guests}
        nights={confirmedReceipt?.nights}
        totalPrice={confirmedReceipt?.totalPrice}
      />
    </div>
  );
}
