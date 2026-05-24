import { Star, Users, Wifi, Coffee, Car } from "lucide-react";

const AMENITY_ICONS = {
  "Wifi": Wifi,
  "Free parking": Car,
  "Breakfast": Coffee,
  "Pets allowed": Users,
};

export default function AmenitiesList({ amenities }) {
  if (!amenities || amenities.length === 0) return null;

  return (
    <div>
      <h3 className="text-xl font-semibold font-sans text-slate-900 mb-6">
        What this place offers
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
        {amenities.map((amenity, index) => {
          const Icon = AMENITY_ICONS[amenity] || Star;
          return (
            <div key={index} className="flex items-center text-slate-700">
              <Icon className="w-6 h-6 mr-4 text-slate-400 stroke-[1.5]" />
              <span className="text-lg">{amenity}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
