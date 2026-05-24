import { Star, Users, Lock, Calendar } from "lucide-react";
import DatePicker from "react-datepicker";

export default function BookingCard({
  venue,
  startDate,
  endDate,
  handleDateChange,
  excludedIntervals,
  guests,
  setGuests,
  errorMsg,
  handleBookNow,
  bookingLoading,
  isLoggedIn,
}) {
  return (
    <div className="relative">
      <div className="sticky top-28 bg-white border border-slate-200 rounded-2xl p-6 shadow-xl shadow-slate-200/50">
        <div className="flex items-baseline justify-between mb-6">
          <div className="flex items-baseline space-x-1">
            <span className="text-2xl font-bold font-sans text-slate-900">
              kr {venue.price?.toLocaleString("nb-NO")}
            </span>
            <span className="text-slate-500">/ night</span>
          </div>
          <div className="flex items-center text-sm">
            <Star className="w-4 h-4 fill-brand text-brand mr-1" />
            <span className="font-bold">
              {venue.rating ? venue.rating.toFixed(1) : "0.0"}
            </span>
          </div>
        </div>

        <div className="border border-slate-200 rounded-xl mb-4">
          <div className="p-3 border-b border-slate-200 hover:bg-slate-50 transition-colors relative cursor-pointer rounded-t-xl">
            <label className="block text-xs font-bold uppercase text-slate-800 tracking-wider mb-1">
              Dates
            </label>
            <div className="flex items-center text-sm text-slate-600 w-full">
              <Calendar className="w-4 h-4 mr-2 text-slate-400" />
              <DatePicker
                selectsRange={true}
                startDate={startDate}
                endDate={endDate}
                onChange={handleDateChange}
                excludeDateIntervals={excludedIntervals}
                minDate={new Date()}
                calendarStartDay={1}
                placeholderText="Add check-in & check-out dates"
                className="bg-transparent border-none focus:outline-none w-full cursor-pointer outline-none placeholder:text-slate-400"
                wrapperClassName="w-full"
                dateFormat="MMM d, yyyy"
                monthsShown={window.innerWidth > 768 ? 2 : 1}
              />
            </div>
          </div>
          <div className="p-3 hover:bg-slate-50 transition-colors rounded-b-xl">
            <label
              htmlFor="guests"
              className="block text-xs font-bold uppercase text-slate-800 tracking-wider mb-1 cursor-pointer"
            >
              Guests
            </label>
            <div className="flex items-center justify-between">
              <div className="flex items-center flex-1">
                <Users className="w-4 h-4 mr-2 text-slate-500" />
                <input
                  type="number"
                  id="guests"
                  min="1"
                  max={venue.maxGuests || 10}
                  value={guests}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 1;
                    setGuests(Math.min(val, venue.maxGuests || 10));
                  }}
                  className="text-sm text-slate-600 bg-transparent border-none focus:outline-none w-full cursor-pointer"
                />
              </div>
              {venue.maxGuests && (
                <span className="text-xs text-slate-400 ml-2 flex-shrink-0">
                  max {venue.maxGuests}
                </span>
              )}
            </div>
          </div>
        </div>

        {errorMsg && (
          <p className="text-red-500 text-xs font-semibold mb-3 text-center bg-red-50 py-2 rounded-lg border border-red-100">
            {errorMsg}
          </p>
        )}

        <button
          onClick={handleBookNow}
          disabled={bookingLoading}
          className="w-full bg-brand hover:bg-brand-hover text-white font-semibold py-4 rounded-xl transition-colors shadow-md shadow-brand/20 mb-4 flex items-center justify-center disabled:opacity-50"
        >
          {bookingLoading ? (
            <span className="inline-block animate-spin mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
          ) : !isLoggedIn ? (
            <Lock className="w-4 h-4 mr-2" />
          ) : null}
          {isLoggedIn
            ? bookingLoading
              ? "Submitting..."
              : "Book Now"
            : "Log in to book"}
        </button>
        <p className="text-center text-sm text-slate-500">
          You won't be charged yet
        </p>
      </div>
    </div>
  );
}
