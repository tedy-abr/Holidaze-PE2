import AvatarPlaceholder from "../common/AvatarPlaceholder";

export default function HostInfo({ hostName, hostAvatar }) {
  return (
    <div className="flex items-center justify-between pb-8 border-b border-slate-200">
      <div>
        <h2 className="text-2xl font-semibold font-sans text-slate-900 mb-1 font-medium">
          Hosted by {hostName}
        </h2>
        <p className="text-slate-500 text-sm">Venue Manager</p>
      </div>
      {hostAvatar ? (
        <img
          src={hostAvatar}
          alt={hostName}
          className="w-16 h-16 rounded-full object-cover border-2 border-brand/20"
        />
      ) : (
        <AvatarPlaceholder className="w-16 h-16 rounded-full border-2 border-brand/20" />
      )}
    </div>
  );
}
