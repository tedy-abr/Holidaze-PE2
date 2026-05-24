import { X, Camera, Loader2 } from "lucide-react";

export default function BannerModal({
  setIsBannerModalOpen,
  bannerError,
  handleUpdateBanner,
  newBannerUrl,
  setNewBannerUrl,
  isBannerUpdating,
}) {
  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-md p-6 border border-slate-100 shadow-2xl relative animate-in fade-in zoom-in duration-200">
        <button
          onClick={() => setIsBannerModalOpen(false)}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-center">
          <Camera className="w-5 h-5 mr-2 text-brand" />
          Update Banner Picture
        </h3>
        <p className="text-slate-500 text-sm mb-6">
          Enter a valid public URL link to modify your profile banner.
        </p>

        {bannerError && (
          <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-xl text-red-600 text-xs">
            {bannerError}
          </div>
        )}

        <form onSubmit={handleUpdateBanner} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Image URL
            </label>
            <input
              type="url"
              required
              value={newBannerUrl}
              onChange={(e) => setNewBannerUrl(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-xl text-sm focus:ring-brand focus:border-brand bg-slate-50 border-slate-200 focus:bg-white"
            />
          </div>

          <div className="flex gap-3 justify-end pt-2">
            <button
              type="button"
              onClick={() => setIsBannerModalOpen(false)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-semibold transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isBannerUpdating}
              className="px-5 py-2.5 rounded-xl bg-brand hover:bg-brand-hover text-white text-sm font-bold shadow-md shadow-brand/20 transition-all flex items-center cursor-pointer"
            >
              {isBannerUpdating ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : null}
              Update Banner
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
