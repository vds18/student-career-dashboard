
import { Bell, UserCircle, Menu } from "lucide-react";

const Navbar = ({ onMenuClick }) => {
    return (
        <header className="h-20 bg-white border-b flex items-center justify-between px-4 md:px-8 w-full">
            <div className="flex items-center gap-3 min-w-0">
                <button
                    onClick={onMenuClick}
                    className="md:hidden text-slate-700 shrink-0"
                    aria-label="Open navigation menu"
                >
                    <Menu size={25} />
                </button>

                <div className="min-w-0">
                    <h2 className="text-base md:text-xl font-bold text-slate-800">
                        Student Career Dashboard
                    </h2>
                    <p className="text-xs md:text-sm text-slate-500">
                        Explore. Learn. Grow.
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-3 md:gap-5 shrink-0">
                <button className="text-slate-500">
                    <Bell size={21} />
                </button>

                <div className="flex items-center gap-2">
                    <UserCircle size={30} className="text-blue-600" />
                    <span className="hidden sm:inline font-medium text-slate-700">
                        Admin
                    </span>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
