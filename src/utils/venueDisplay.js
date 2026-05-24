export function getVenueDisplayData(venue) {
  if (!venue) return null;

  const displayTitle = venue.name || "Unnamed Venue";
  const displayImage = venue.media?.[0]?.url || null;

  let displayLocation = "Unknown Location";
  const displayAddress = venue.location?.address || null;
  const displayZip = venue.location?.zip || null;

  if (venue.location) {
    displayLocation =
      [venue.location.city, venue.location.country]
        .filter(Boolean)
        .join(", ") || "Unknown Location";
  }

  const hostName = venue.owner?.name || "Local Host";
  const hostAvatar = venue.owner?.avatar?.url || null;

  // Construct display amenities
  const amenities = [];
  if (venue.meta?.wifi) amenities.push("Wifi");
  if (venue.meta?.parking) amenities.push("Free parking");
  if (venue.meta?.breakfast) amenities.push("Breakfast");
  if (venue.meta?.pets) amenities.push("Pets allowed");

  return {
    displayTitle,
    displayImage,
    displayLocation,
    displayAddress,
    displayZip,
    hostName,
    hostAvatar,
    amenities,
  };
}
