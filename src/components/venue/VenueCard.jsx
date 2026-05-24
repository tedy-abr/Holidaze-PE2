import { Star, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";
import VenueImagePlaceholder from "../common/VenueImagePlaceholder";

export default function VenueCard({ venue }) {
  const { id, name, title, media, image, location, price, rating, maxGuests } =
    venue;

  // Bridge between API
  const displayTitle = name || title || "Unnamed Venue";
  const displayImage = media?.[0]?.url || image || null;

  // Format location string
  let displayLocation = "Unknown Location";
  if (typeof location === "object" && location) {
    displayLocation =
      [location.city, location.country].filter(Boolean).join(", ") ||
      "Unknown Location";
  } else if (typeof location === "string") {
    displayLocation = location;
  }

  return (
    <Link to={`/venue/${id}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-4">
        {displayImage ? (
          <img
            src={displayImage}
            alt={displayTitle}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <VenueImagePlaceholder className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
        )}
        {/* Rating badge */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center space-x-1 shadow-sm">
          <Star className="w-4 h-4 fill-brand text-brand" />
          <span className="text-sm font-semibold text-slate-800">
            {rating ? rating.toFixed(1) : "0.0"}
          </span>
        </div>
        {/* Max guests badge */}
        {maxGuests && (
          <div className="absolute top-3 left-3 bg-slate-900/70 backdrop-blur-sm px-2 py-1 rounded-full flex items-center space-x-1 shadow-sm">
            <Users className="w-3.5 h-3.5 text-white" />
            <span className="text-xs font-semibold text-white">
              Up to {maxGuests}
            </span>
          </div>
        )}
      </div>

      <div>
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-semibold text-lg text-slate-900 line-clamp-1 group-hover:text-brand transition-colors">
            {displayTitle}
          </h3>
        </div>

        <div className="flex items-center text-slate-500 mb-2">
          <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
          <p className="text-sm truncate">{displayLocation}</p>
        </div>

        <div className="mt-2 flex items-baseline space-x-1">
          <span className="font-semibold text-lg text-slate-900">
            kr {price?.toLocaleString("nb-NO")}
          </span>
          <span className="text-sm text-slate-500">/ night</span>
        </div>
      </div>
    </Link>
  );
}
