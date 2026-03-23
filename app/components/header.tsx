import { NavLink } from "react-router";
import { UserIcon } from "@phosphor-icons/react";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[rgba(11,19,38,0.70)] backdrop-blur-[12px]">
      <nav className="h-16 px-16 flex items-center justify-between max-w-[1280px] mx-auto">
        <span className="text-[#DAE2FD] font-bold text-lg tracking-tight select-none">
          FilterWatch
        </span>

        {/* Nav Links */}
        <div className="flex items-center gap-8">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-sm font-medium pb-0.5 border-b-2 transition-colors ${
                isActive
                  ? "text-[#DAE2FD] border-[#4AE176]"
                  : "text-[#C7C4D7] border-transparent opacity-60 hover:opacity-100"
              }`
            }
          >
            Home
          </NavLink>
        </div>

        <div className="flex items-center gap-1">
          {/* <button className="p-2 rounded-lg hover:bg-[#131B2E] transition-colors">
            <UserIcon size={16} />
          </button> */}
        </div>
      </nav>
    </header>
  );
}
