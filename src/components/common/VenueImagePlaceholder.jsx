import { Building2 } from "lucide-react";

// Renders icon placeholder for venues without images

export default function VenueImagePlaceholder({ className = "w-full h-full" }) {
  return (
    <div
      className={`bg-slate-100 flex flex-col items-center justify-center text-slate-300 ${className}`}
    >
      <Building2 className="w-12 h-12 mb-2" />
      <span className="text-sm font-medium">No image available</span>
    </div>
  );
}
