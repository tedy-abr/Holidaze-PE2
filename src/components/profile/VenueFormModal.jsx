import { X, Globe, Loader2, Wifi, Car, Coffee, Dog } from "lucide-react";

export default function VenueFormModal({
  isCreateModalOpen,
  isEditModalOpen,
  closeModals,
  editingVenueId,
  venueError,
  handleVenueSubmit,
  formData,
  handleChange,
  isVenueSubmitting,
}) {
  if (!isCreateModalOpen && !isEditModalOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-start justify-center p-4 overflow-y-auto md:items-center">
      <div className="bg-white rounded-3xl w-full max-w-2xl p-6 md:p-8 border border-slate-100 shadow-2xl relative my-8 animate-in fade-in zoom-in duration-200">
        <button
          onClick={closeModals}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-xl font-bold text-slate-800 mb-2 flex items-center">
          <Globe className="w-5 h-5 mr-2 text-brand" />
          {editingVenueId ? "Edit Accommodation" : "List a New Accommodation"}
        </h3>

        {venueError && (
          <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm">
            {venueError}
          </div>
        )}

        <form onSubmit={handleVenueSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Venue Name
            </label>
            <input
              type="text"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:ring-brand focus:border-brand bg-slate-50/50 focus:bg-white"
            />
          </div>

          {/* Price, Max Guests & Rating */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Price / Night (kr)
              </label>
              <input
                type="number"
                name="price"
                required
                min="0"
                value={formData.price}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:ring-brand focus:border-brand bg-slate-50/50 focus:bg-white"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Max Guests
              </label>
              <input
                type="number"
                name="maxGuests"
                required
                min="1"
                value={formData.maxGuests}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:ring-brand focus:border-brand bg-slate-50/50 focus:bg-white"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Rating (0-5)
              </label>
              <input
                type="number"
                name="rating"
                min="0"
                max="5"
                step="0.1"
                value={formData.rating}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:ring-brand focus:border-brand bg-slate-50/50 focus:bg-white"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Description
            </label>
            <textarea
              name="description"
              required
              rows="3"
              value={formData.description}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:ring-brand focus:border-brand bg-slate-50/50 focus:bg-white resize-none"
            />
          </div>

          {/* Venue Image */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Venue Image URL
            </label>
            <input
              type="url"
              name="mediaUrl"
              required
              value={formData.mediaUrl}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:ring-brand focus:border-brand bg-slate-50/50 focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Location */}
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Street Address (Optional)
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:ring-brand focus:border-brand bg-slate-50/50 focus:bg-white"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:ring-brand focus:border-brand bg-slate-50/50 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Post Code
                  </label>
                  <input
                    type="text"
                    name="zip"
                    value={formData.zip}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:ring-brand focus:border-brand bg-slate-50/50 focus:bg-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Country
                </label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:ring-brand focus:border-brand bg-slate-50/50 focus:bg-white"
                />
              </div>
            </div>

            {/* Amenities Checks */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Included Amenities
              </label>
              <div className="grid grid-cols-2 gap-2">
                <label className="flex items-center space-x-2 text-xs font-semibold text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-200/60 hover:bg-slate-100 transition-all cursor-pointer">
                  <input
                    type="checkbox"
                    name="wifi"
                    checked={formData.wifi}
                    onChange={handleChange}
                    className="h-3.5 w-3.5 text-brand rounded focus:ring-brand"
                  />
                  <Wifi className="w-3.5 h-3.5 text-slate-500" />
                  <span>WiFi</span>
                </label>
                <label className="flex items-center space-x-2 text-xs font-semibold text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-200/60 hover:bg-slate-100 transition-all cursor-pointer">
                  <input
                    type="checkbox"
                    name="parking"
                    checked={formData.parking}
                    onChange={handleChange}
                    className="h-3.5 w-3.5 text-brand rounded focus:ring-brand"
                  />
                  <Car className="w-3.5 h-3.5 text-slate-500" />
                  <span>Parking</span>
                </label>
                <label className="flex items-center space-x-2 text-xs font-semibold text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-200/60 hover:bg-slate-100 transition-all cursor-pointer">
                  <input
                    type="checkbox"
                    name="breakfast"
                    checked={formData.breakfast}
                    onChange={handleChange}
                    className="h-3.5 w-3.5 text-brand rounded focus:ring-brand"
                  />
                  <Coffee className="w-3.5 h-3.5 text-slate-500" />
                  <span>Breakfast</span>
                </label>
                <label className="flex items-center space-x-2 text-xs font-semibold text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-200/60 hover:bg-slate-100 transition-all cursor-pointer">
                  <input
                    type="checkbox"
                    name="pets"
                    checked={formData.pets}
                    onChange={handleChange}
                    className="h-3.5 w-3.5 text-brand rounded focus:ring-brand"
                  />
                  <Dog className="w-3.5 h-3.5 text-slate-500" />
                  <span>Pets Allowed</span>
                </label>
              </div>
            </div>
          </div>

          <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={closeModals}
              className="px-5 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-semibold transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isVenueSubmitting}
              className="px-6 py-3 rounded-xl bg-brand hover:bg-brand-hover text-white text-sm font-bold shadow-md shadow-brand/20 transition-all flex items-center cursor-pointer"
            >
              {isVenueSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : null}
              {editingVenueId ? "Save Changes" : "Publish Venue"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
