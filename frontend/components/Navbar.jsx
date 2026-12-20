
import { Bell, Search, UserCircle } from "lucide-react";

const Navbar = () => {
    return (
        <header className="h-20 bg-white border-b flex items-center justify-between px-8">
            <div>
                <h2 className="text-xl font-bold text-slate-800">
                    Student Career Dashboard
                </h2>
                <p className="text-sm text-slate-500">
                    Explore. Learn. Grow.
                </p>
            </div>

            <div className="flex items-center gap-5">
                <button className="text-slate-500">
                    <Bell size={21} />
                </button>

                <div className="flex items-center gap-2">
                    <UserCircle size={32} className="text-blue-600" />
                    <span className="font-medium text-slate-700">
                        Admin
                    </span>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
