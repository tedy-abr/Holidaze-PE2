import { format } from "date-fns";
import { Check, X as XIcon } from "lucide-react";

export default function BookingSuccessModal({
  showModal,
  setShowModal,
  displayTitle,
  startDate,
  endDate,
  guests,
  nights,
  totalPrice,
}) {
  if (!showModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={() => setShowModal(false)}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border border-slate-100 transform scale-100 transition-all z-10 text-center animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={() => setShowModal(false)}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-50 transition-colors"
        >
          <XIcon className="w-5 h-5" />
        </button>

        {/* Success Animation */}
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-emerald-100 text-emerald-600 mb-6 animate-bounce">
          <Check className="w-8 h-8 stroke-[3]" />
        </div>

        <h3 className="text-2xl font-bold text-slate-900 mb-2">
          Booking Confirmed!
        </h3>
        <p className="text-slate-500 text-sm mb-6 font-medium">
          Your stay at{" "}
          <span className="font-semibold text-slate-800">{displayTitle}</span>{" "}
          is all set.
        </p>

        {/* Receipt Summary */}
        <div className="bg-slate-50 rounded-2xl p-5 mb-6 text-left border border-slate-100 space-y-4">
          <div className="flex justify-between items-center text-sm pb-3 border-b border-slate-200/60">
            <span className="text-slate-500 font-medium">Check-in</span>
            <span className="text-slate-800 font-semibold">
              {startDate ? format(startDate, "MMM d, yyyy") : ""}
            </span>
          </div>
          <div className="flex justify-between items-center text-sm pb-3 border-b border-slate-200/60">
            <span className="text-slate-500 font-medium">Check-out</span>
            <span className="text-slate-800 font-semibold">
              {endDate ? format(endDate, "MMM d, yyyy") : ""}
            </span>
          </div>
          <div className="flex justify-between items-center text-sm pb-3 border-b border-slate-200/60">
            <span className="text-slate-500 font-medium">Guests</span>
            <span className="text-slate-800 font-semibold">
              {guests} {guests > 1 ? "guests" : "guest"}
            </span>
          </div>
          <div className="flex justify-between items-center text-sm pb-3 border-b border-slate-200/60">
            <span className="text-slate-500 font-medium">Nights</span>
            <span className="text-slate-800 font-semibold">
              {nights} {nights > 1 ? "nights" : "night"}
            </span>
          </div>
          <div className="flex justify-between items-center pt-2">
            <span className="text-slate-800 font-bold text-base">
              Total Price
            </span>
            <span className="text-brand font-extrabold text-xl">
              kr {totalPrice?.toLocaleString("nb-NO")}
            </span>
          </div>
        </div>

        <button
          onClick={() => setShowModal(false)}
          className="w-full bg-brand hover:bg-brand-hover text-white font-semibold py-4 rounded-xl transition-colors shadow-md shadow-brand/20"
        >
          Thank you!
        </button>
      </div>
    </div>
  );
}
