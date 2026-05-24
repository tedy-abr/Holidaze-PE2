import { Link } from "react-router-dom";
import { Globe, Loader2, Edit3, Trash2, MapPin, Eye } from "lucide-react";
import VenueImagePlaceholder from "../common/VenueImagePlaceholder";

export default function HostedVenuesList({
  venues,
  isLoadingVenues,
  openCreateModal,
  openEditModal,
  handleDeleteVenue,
  setSelectedStaysVenue,
}) {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold font-sans text-slate-800 flex items-center">
          <Globe className="w-5 h-5 mr-2 text-rose-500" />
          Hosted Accommodations
        </h2>
      </div>

      {isLoadingVenues ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-10 h-10 text-brand animate-spin mb-4" />
          <p className="text-slate-500 text-sm">Loading your listings...</p>
        </div>
      ) : venues.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 text-center border border-slate-100 shadow-sm flex flex-col items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4">
            <Globe className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-1">
            No Listings Yet
          </h3>
          <p className="text-slate-500 text-sm max-w-sm mb-6">
            Become a host by listing your properties and start hosting guests
            today!
          </p>
          <button
            onClick={openCreateModal}
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 py-3 rounded-full transition-colors cursor-pointer"
          >
            Create Listing
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {venues.map((venue) => (
            <div
              key={venue.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-md hover:shadow-xl transition-all group flex flex-col h-full"
            >
              <div className="h-48 relative overflow-hidden bg-slate-100 flex-shrink-0">
                {venue.media?.[0]?.url ? (
                  <img
                    src={venue.media[0].url}
                    alt={venue.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <VenueImagePlaceholder className="w-full h-full object-cover" />
                )}

                <div className="absolute top-3 right-3 flex gap-1">
                  <button
                    onClick={() => openEditModal(venue)}
                    className="p-2 bg-white/95 hover:bg-white text-slate-600 hover:text-brand rounded-full shadow-md transition-colors cursor-pointer"
                    title="Edit Venue"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteVenue(venue.id)}
                    className="p-2 bg-white/95 hover:bg-white text-slate-600 hover:text-red-500 rounded-full shadow-md transition-colors cursor-pointer"
                    title="Delete Venue"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-slate-800 hover:text-brand transition-colors line-clamp-1">
                      <Link to={`/venue/${venue.id}`}>{venue.name}</Link>
                    </h3>
                  </div>

                  <div className="flex items-center text-xs text-slate-400 mt-1">
                    <MapPin className="w-3.5 h-3.5 mr-1" />
                    <span>
                      {venue.location?.city || "General"},{" "}
                      {venue.location?.country || "Destination"}
                    </span>
                  </div>

                  <p className="text-slate-500 text-xs mt-3 line-clamp-2 leading-relaxed">
                    {venue.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex justify-between items-center">
                  <div>
                    <span className="text-slate-800 font-bold text-base">
                      kr {venue.price?.toLocaleString("nb-NO")}
                    </span>
                    <span className="text-slate-400 text-xs font-medium">
                      / night
                    </span>
                  </div>

                  <button
                    onClick={() => setSelectedStaysVenue(venue)}
                    className="text-xs font-bold text-brand hover:text-brand-hover bg-rose-50 border border-rose-100 hover:bg-rose-100/50 transition-colors py-2 px-3.5 rounded-full flex items-center cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 mr-1" />
                    Stays ({venue.bookings?.length || 0})
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
