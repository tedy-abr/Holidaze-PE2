// Helper functions to format and validate raw form data into the exact structure the API expects
export const createVenuePayload = (formData) => {
  return {
    name: formData.title.trim(),
    description: formData.description.trim(),
    media: [
      {
        url: formData.mediaUrl.trim(),
        alt: `${formData.title.trim()} image`,
      },
    ],
    price: parseFloat(formData.price),
    maxGuests: parseInt(formData.maxGuests),
    rating: formData.rating !== "" ? parseFloat(formData.rating) : undefined,
    meta: {
      wifi: formData.wifi,
      parking: formData.parking,
      breakfast: formData.breakfast,
      pets: formData.pets,
    },
    location: {
      address: formData.address.trim() || null,
      city: formData.city.trim(),
      zip: formData.zip.trim() || null,
      country: formData.country.trim(),
    },
  };
};

export const validateVenuePayload = (payload) => {
  if (!payload.name) throw new Error("Venue title is required.");
  if (!payload.description) throw new Error("Venue description is required.");
  if (isNaN(payload.price) || payload.price <= 0)
    throw new Error("Please enter a valid price per night.");
  if (isNaN(payload.maxGuests) || payload.maxGuests <= 0)
    throw new Error("Please specify maximum guest count.");
  return true;
};
