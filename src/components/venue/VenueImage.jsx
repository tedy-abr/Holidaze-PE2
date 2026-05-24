import VenueImagePlaceholder from "../common/VenueImagePlaceholder";

export default function VenueImage({ displayImage, displayTitle }) {
  return (
    <div className="w-full rounded-3xl overflow-hidden mb-12 h-[350px] sm:h-[450px] md:h-[500px] shadow-sm">
      {displayImage ? (
        <img
          src={displayImage}
          alt={displayTitle}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
      ) : (
        <VenueImagePlaceholder className="w-full h-full object-cover" />
      )}
    </div>
  );
}
