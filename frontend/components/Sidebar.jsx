
import {
    LayoutDashboard,
    Users,
    UserPlus,
    LogOut,
    GraduationCap,
    BriefcaseBusiness,
    BookOpen
} from "lucide-react";

import { NavLink } from "react-router-dom";

const Sidebar = ({ onLogout }) => {
    const links = [
        { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
        { name: "Students", path: "/students", icon: Users },
        { name: "Add Student", path: "/add-student", icon: UserPlus },
        { name: "Career Explorer", path: "/career-explorer", icon: BriefcaseBusiness },
        { name: "Skill Gap & Roadmap", path: "/skill-roadmap", icon: BookOpen }
    ];

    return (
        <aside className="w-64 min-h-screen bg-slate-900 text-white p-6">
            <div className="flex items-center gap-3 mb-10">
                <GraduationCap size={32} className="text-blue-400" />
                <h1 className="text-xl font-bold">CareerTrack</h1>
            </div>

            <nav className="space-y-3">
                {links.map((link) => {
                    const Icon = link.icon;

                    return (
                        <NavLink
                            key={link.path}
                            to={link.path}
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

            <div className="absolute bottom-6 left-6">
                <button
                    onClick={onLogout}
                    className="flex items-center gap-3 text-slate-300 hover:text-white"
                >
                    <LogOut size={20} />
                    Logout
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
