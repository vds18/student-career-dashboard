
import {
    LayoutDashboard,
    Users,
    UserPlus,
    LogOut,
    GraduationCap,
    BriefcaseBusiness,
    BookOpen,
    X
} from "lucide-react";

import { NavLink } from "react-router-dom";

const Sidebar = ({ onLogout, mobileMenuOpen, onClose }) => {
    const links = [
        { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
        { name: "Students", path: "/students", icon: Users },
        { name: "Add Student", path: "/add-student", icon: UserPlus },
        { name: "Career Explorer", path: "/career-explorer", icon: BriefcaseBusiness },
        { name: "Skill Gap & Roadmap", path: "/skill-roadmap", icon: BookOpen }
    ];

    return (
        <>
            {mobileMenuOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 md:hidden"
                    onClick={onClose}
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 w-64 h-screen
                bg-slate-900 text-white p-6 flex flex-col overflow-y-auto
                transition-transform duration-300 ease-in-out
                ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
                md:translate-x-0`}
            >
                <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-3">
                        <GraduationCap size={32} className="text-blue-400" />
                        <h1 className="text-xl font-bold">CareerTrack</h1>
                    </div>

                    <button onClick={onClose} className="md:hidden">
                        <X size={22} />
                    </button>
                </div>

                <nav className="space-y-3">
                    {links.map((link) => {
                        const Icon = link.icon;

                        return (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                onClick={onClose}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 p-3 rounded-lg transition ${
                                        isActive
                                            ? "bg-blue-600 text-white"
                                            : "text-slate-300 hover:bg-slate-800"
                                    }`
                                }
                            >
                                <Icon size={20} />
                                {link.name}
                            </NavLink>
                        );
                    })}
                </nav>

                <button
                    onClick={onLogout}
                    className="mt-auto flex items-center gap-3 text-slate-300 hover:text-white p-3"
                >
                    <LogOut size={20} />
                    Logout
                </button>
            </aside>
        </>
    );
};

export default Sidebar;
