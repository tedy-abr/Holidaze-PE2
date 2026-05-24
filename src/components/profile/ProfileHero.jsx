import { Camera, Plus } from "lucide-react";
import { getAvatarUrl, getBannerUrl } from "../../utils/imageFallbacks";
import AvatarPlaceholder from "../common/AvatarPlaceholder";

export default function ProfileHero({
  profile,
  setIsBannerModalOpen,
  setIsAvatarModalOpen,
  openCreateModal,
}) {
  return (
    <>
      <div className="bg-white rounded-3xl overflow-hidden shadow-xl shadow-slate-200/50 border border-slate-100 mb-8">
        {/* Banner Container */}
        <div className="relative h-28 sm:h-44 w-full bg-slate-200 overflow-hidden group">
          {getBannerUrl(profile) ? (
            <img
              src={getBannerUrl(profile)}
              alt={`${profile.name}'s banner`}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-r from-brand to-rose-400" />
          )}

          {/* Edit Banner Button overlay */}
          <button
            onClick={() => setIsBannerModalOpen(true)}
            className="absolute top-4 right-4 bg-slate-950/60 hover:bg-slate-950/80 text-white px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-md backdrop-blur-xs opacity-85 group-hover:opacity-100"
          >
            <Camera className="w-3.5 h-3.5" />
            Change Banner
          </button>
        </div>

        {/* Row that sits below the banner and lifts avatar up into it */}
        <div className="px-5 sm:px-10 pb-6 flex items-end gap-4 sm:gap-6">
          {/* Avatar */}
          <div className="relative group w-20 h-20 sm:w-28 sm:h-28 rounded-full overflow-hidden border-[3px] sm:border-4 border-white bg-slate-100 shadow-lg flex-shrink-0 -mt-10 sm:-mt-14 z-10">
            {getAvatarUrl(profile) ? (
              <img
                src={getAvatarUrl(profile)}
                alt={profile.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <AvatarPlaceholder className="w-full h-full" />
            )}
            <button
              onClick={() => setIsAvatarModalOpen(true)}
              className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-center items-center text-white text-[10px] sm:text-xs cursor-pointer font-semibold"
            >
              <Camera className="w-4 h-4 sm:w-5 sm:h-5 mb-1 text-rose-200" />
              Edit Photo
            </button>
          </div>

          {/* Name / email */}
          <div className="flex-1 min-w-0 pb-1">
            <h1 className="text-lg sm:text-2xl font-bold text-slate-800 truncate">
              {profile.name}
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm mt-0.5 truncate">
              {profile.email}
            </p>
          </div>

          {/* Desktop CTA for managers */}
          {profile.venueManager && (
            <button
              onClick={openCreateModal}
              className="hidden sm:flex shrink-0 items-center gap-2 bg-brand hover:bg-brand-hover text-white px-5 py-2.5 rounded-full font-bold text-sm transition-all shadow-md shadow-brand/20 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              List a Venue
            </button>
          )}
        </div>
      </div>

      {/* Mobile CTA for managers */}
      {profile.venueManager && (
        <div className="sm:hidden mb-6">
          <button
            onClick={openCreateModal}
            className="w-full flex items-center justify-center gap-2 bg-brand hover:bg-brand-hover text-white py-3.5 rounded-2xl font-bold transition-all shadow-md shadow-brand/20 cursor-pointer"
          >
            <Plus className="w-5 h-5" />
            List a Venue
          </button>
        </div>
      )}
    </>
  );
}
