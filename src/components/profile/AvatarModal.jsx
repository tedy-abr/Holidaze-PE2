import { X, Camera, Loader2 } from "lucide-react";

export default function AvatarModal({
  setIsAvatarModalOpen,
  avatarError,
  handleUpdateAvatar,
  newAvatarUrl,
  setNewAvatarUrl,
  isAvatarUpdating,
}) {
  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-md p-6 border border-slate-100 shadow-2xl relative animate-in fade-in zoom-in duration-200">
        <button
          onClick={() => setIsAvatarModalOpen(false)}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-center">
          <Camera className="w-5 h-5 mr-2 text-brand" />
          Update Avatar Picture
        </h3>
        <p className="text-slate-500 text-sm mb-6">
          Enter a valid public URL link to modify your profile avatar.
        </p>

        {avatarError && (
          <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-xl text-red-600 text-xs">
            {avatarError}
          </div>
        )}

        <form onSubmit={handleUpdateAvatar} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Image URL
            </label>
            <input
              type="url"
              required
              value={newAvatarUrl}
              onChange={(e) => setNewAvatarUrl(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-xl text-sm focus:ring-brand focus:border-brand bg-slate-50 border-slate-200 focus:bg-white"
            />
          </div>

          <div className="flex gap-3 justify-end pt-2">
            <button
              type="button"
              onClick={() => setIsAvatarModalOpen(false)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-semibold transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isAvatarUpdating}
              className="px-5 py-2.5 rounded-xl bg-brand hover:bg-brand-hover text-white text-sm font-bold shadow-md shadow-brand/20 transition-all flex items-center cursor-pointer"
            >
              {isAvatarUpdating ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : null}
              Update Photo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
