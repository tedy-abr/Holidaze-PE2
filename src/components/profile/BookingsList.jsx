import { Link } from "react-router-dom";
import { Calendar, MapPin, Loader2 } from "lucide-react";
import VenueImagePlaceholder from "../common/VenueImagePlaceholder";

export default function BookingsList({ bookings, isLoadingBookings }) {
  return (
    <div>
      <h2 className="text-xl font-bold font-sans text-slate-800 mb-6 flex items-center">
        <Calendar className="w-5 h-5 mr-2 text-brand" />
        Your Upcoming Stays
      </h2>

      {isLoadingBookings ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-10 h-10 text-brand animate-spin mb-4" />
          <p className="text-slate-500 text-sm">Retrieving your bookings...</p>
        </div>
      ) : bookings.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 text-center border border-slate-100 shadow-sm flex flex-col items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4">
            <Calendar className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-1">
            No Bookings Yet
          </h3>
          <p className="text-slate-500 text-sm max-w-sm mb-6">
            Explore dynamic stays around the world and reserve your next
            adventure!
          </p>
          <Link
            to="/"
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 py-3 rounded-full transition-colors shadow-sm"
          >
            Find a Stay
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {bookings.map((booking) => {
            const venue = booking.venue;
            const dateFrom = new Date(booking.dateFrom);
            const dateTo = new Date(booking.dateTo);

            // Calculate total nights
            const nights = Math.max(
              1,
              Math.round((dateTo - dateFrom) / (1000 * 60 * 60 * 24)),
            );
            const totalPrice = (venue?.price || 0) * nights;

            return (
              <div
                key={booking.id}
                className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-100 shadow-md flex gap-4 hover:shadow-xl hover:border-slate-200/80 transition-all group"
              >
                <div className="rounded-2xl overflow-hidden bg-slate-100 w-[110px] h-[110px] shrink-0">
                  {venue?.media?.[0]?.url ? (
                    <img
                      src={venue.media[0].url}
                      alt={venue?.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <VenueImagePlaceholder className="w-full h-full object-cover" />
                  )}
                </div>

                <div className="flex-1 flex flex-col justify-between py-0.5 min-w-0">
                  <div className="min-w-0">
                    <h3 className="font-bold text-slate-800 leading-snug group-hover:text-brand transition-colors line-clamp-1 text-sm sm:text-base">
                      <Link to={`/venue/${venue?.id}`}>
                        {venue?.name || "Stunning Holidaze Stays"}
                      </Link>
                    </h3>

                    <div className="flex items-center text-xs text-slate-400 mt-1 truncate">
                      <MapPin className="w-3.5 h-3.5 mr-1 flex-shrink-0" />
                      <span className="truncate">
                        {venue?.location?.city || "Adventure"},{" "}
                        {venue?.location?.country || "Destination"}
                      </span>
                    </div>

                    <div className="flex items-center text-[10px] sm:text-xs text-slate-500 mt-2 font-semibold bg-slate-50 p-1.5 rounded-xl border border-slate-100 w-max max-w-full">
                      <Calendar className="w-3.5 h-3.5 mr-1.5 text-rose-400 flex-shrink-0" />
                      <span className="truncate">
                        {dateFrom.toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}{" "}
                        -{" "}
                        {dateTo.toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-50 text-[10px] sm:text-xs">
                    <span className="text-slate-500 font-medium">
                      Guests: {booking.guests}
                    </span>
                    <span className="text-slate-800 font-bold">
                      kr {totalPrice?.toLocaleString("nb-NO")} total
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
