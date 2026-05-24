import { Star, MapPin, Users } from "lucide-react";

export default function VenueHeader({
  displayTitle,
  rating,
  displayAddress,
  displayZip,
  displayLocation,
  maxGuests,
}) {
  return (
    <div className="mb-8">
      <h1 className="text-3xl md:text-4xl font-bold font-sans text-slate-900 mb-4 tracking-tight">
        {displayTitle}
      </h1>
      <div className="flex flex-wrap items-center text-sm text-slate-600 gap-4">
        <div className="flex items-center">
          <Star className="w-4 h-4 fill-brand text-brand mr-1" />
          <span className="font-bold text-slate-900 mr-1">
            {rating ? rating.toFixed(1) : "0.0"}
          </span>
          <span className="text-slate-500">rating</span>
        </div>
        <span className="hidden sm:inline text-slate-300">•</span>
        <div className="flex items-center text-slate-600">
          <MapPin className="w-4 h-4 mr-1" />
          <span>
            {displayAddress && (
              <span>
                {displayAddress}
                {displayZip ? `, ${displayZip}` : ""} ·{" "}
              </span>
            )}
            {displayLocation}
          </span>
        </div>
        {maxGuests && (
          <>
            <span className="hidden sm:inline text-slate-300">•</span>
            <div className="flex items-center text-slate-600">
              <Users className="w-4 h-4 mr-1" />
              <span>Up to {maxGuests} guests</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
