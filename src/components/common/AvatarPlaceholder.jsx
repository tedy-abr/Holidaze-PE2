import { UserCircle } from "lucide-react";

export default function AvatarPlaceholder({
  className = "w-10 h-10 rounded-full",
}) {
  return (
    <div
      className={`bg-slate-100 flex items-center justify-center text-slate-400 ${className}`}
    >
      <UserCircle className="w-1/2 h-1/2" />
    </div>
  );
}
