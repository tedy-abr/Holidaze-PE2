import { X, Calendar, Users } from "lucide-react";

export default function VenueBookingsModal({
  selectedStaysVenue,
  setSelectedStaysVenue,
}) {
  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg p-6 border border-slate-100 shadow-2xl relative animate-in fade-in zoom-in duration-200">
        <button
          onClick={() => setSelectedStaysVenue(null)}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-lg font-bold text-slate-800 mb-1 flex items-center">
          <Calendar className="w-5 h-5 mr-2 text-brand" />
          Incoming Stays
        </h3>
        <p className="text-slate-500 text-xs mb-6 font-medium truncate">
          Guests booked for: "{selectedStaysVenue.name}"
        </p>

        <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
          {!selectedStaysVenue.bookings ||
          selectedStaysVenue.bookings.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-slate-400 text-sm">
                No reservations booked for this venue yet.
              </p>
            </div>
          ) : (
            selectedStaysVenue.bookings.map((b) => {
              const checkIn = new Date(b.dateFrom);
              const checkOut = new Date(b.dateTo);
              return (
                <div
                  key={b.id}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex justify-between items-center text-xs"
                >
                  <div>
                    <div className="flex items-center space-x-2">
                      {b.customer?.avatar?.url && (
                        <img
                          src={b.customer.avatar.url}
                          alt=""
                          className="w-5 h-5 rounded-full object-cover"
                        />
                      )}
                      <span className="font-bold text-slate-800">
                        {b.customer?.name || "Holidaze Guest"}
                      </span>
                    </div>
                    <p className="text-slate-400 font-medium mt-1 truncate">
                      {b.customer?.email}
                    </p>

                    <div className="flex items-center text-slate-500 mt-3 font-semibold gap-1 bg-white border border-slate-200/50 py-1 px-2.5 rounded-lg w-max">
                      <Calendar className="w-3.5 h-3.5 text-rose-400" />
                      <span>
                        {checkIn.toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}{" "}
                        -{" "}
                        {checkOut.toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <div className="flex items-center justify-end text-slate-500 font-semibold gap-1">
                      <Users className="w-3.5 h-3.5" />
                      <span>
                        {b.guests} {b.guests === 1 ? "Guest" : "Guests"}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="flex justify-end pt-6 border-t border-slate-100 mt-6">
          <button
            onClick={() => setSelectedStaysVenue(null)}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            Close View
          </button>
        </div>
      </div>
    </div>
  );
}
