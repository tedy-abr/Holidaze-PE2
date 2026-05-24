export default function ProfileTabs({
  activeTab,
  setActiveTab,
  bookingsCount,
  venuesCount,
}) {
  return (
    <div className="flex border-b border-slate-200 mb-8 gap-6">
      <button
        onClick={() => setActiveTab("bookings")}
        className={`pb-4 text-sm font-semibold tracking-wide border-b-2 transition-all cursor-pointer ${
          activeTab === "bookings"
            ? "border-brand text-brand font-bold"
            : "border-transparent text-slate-400 hover:text-slate-600"
        }`}
      >
        My Stays ({bookingsCount})
      </button>
      <button
        onClick={() => setActiveTab("venues")}
        className={`pb-4 text-sm font-semibold tracking-wide border-b-2 transition-all cursor-pointer ${
          activeTab === "venues"
            ? "border-brand text-brand font-bold"
            : "border-transparent text-slate-400 hover:text-slate-600"
        }`}
      >
        My Hosted Venues ({venuesCount})
      </button>
    </div>
  );
}
