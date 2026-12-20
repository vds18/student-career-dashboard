
import { useEffect, useState } from "react";
import { Users, GraduationCap, Building2, BookOpen } from "lucide-react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

import API from "../services/api";
import StatCard from "../components/StatCard";

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalStudents: 0,
        branchStats: [],
        yearStats: []
    });

    const [students, setStudents] = useState([]);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const statsRes = await API.get("/students/stats");
                setStats(statsRes.data.stats);

                const studentsRes = await API.get("/students");
                setStudents(studentsRes.data.students.slice(0, 5));
            } catch (error) {
                console.error("Dashboard error:", error);
            }
        };

        fetchDashboard();
    }, []);

    return (
        <div className="p-8 space-y-8">

            <div>
                <h1 className="text-3xl font-bold text-slate-800">
                    Dashboard Overview
                </h1>
                <p className="text-slate-500 mt-2">
                    Welcome back! Here's your student overview.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                <StatCard
                    title="Total Students"
                    value={stats.totalStudents}
                    icon={Users}
                    color="bg-blue-100 text-blue-600"
                />

                <StatCard
                    title="Branches"
                    value={stats.branchStats.length}
                    icon={Building2}
                    color="bg-purple-100 text-purple-600"
                />

                <StatCard
                    title="Study Years"
                    value={stats.yearStats.length}
                    icon={GraduationCap}
                    color="bg-green-100 text-green-600"
                />

                <StatCard
                    title="Career Interests"
                    value={students.filter(s => s.careerInterests?.length).length}
                    icon={BookOpen}
                    color="bg-orange-100 text-orange-600"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                <div className="bg-white p-6 rounded-2xl shadow-sm">
                    <h2 className="text-lg font-bold mb-6">
                        Students by Branch
                    </h2>

                    <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={stats.branchStats}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="_id" />
                            <YAxis allowDecimals={false} />
                            <Tooltip />
                            <Bar dataKey="count" fill="#2563eb" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm">
                    <h2 className="text-lg font-bold mb-6">
                        Students by Year
                    </h2>

                    <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={stats.yearStats}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="_id" />
                            <YAxis allowDecimals={false} />
                            <Tooltip />
                            <Bar dataKey="count" fill="#16a34a" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h2 className="text-lg font-bold mb-5">
                    Recent Students
                </h2>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="text-slate-500 border-b">
                            <tr>
                                <th className="p-3">Name</th>
                                <th className="p-3">College</th>
                                <th className="p-3">Branch</th>
                                <th className="p-3">Year</th>
                            </tr>
                        </thead>

                        <tbody>
                            {students.map(student => (
                                <tr key={student._id} className="border-b">
                                    <td className="p-3 font-medium">
                                        {student.name}
                                    </td>
                                    <td className="p-3">{student.college}</td>
                                    <td className="p-3">{student.branch}</td>
                                    <td className="p-3">{student.year}</td>
                                </tr>
                            ))}

                            {students.length === 0 && (
                                <tr>
                                    <td colSpan="4" className="p-4 text-center text-slate-500">
                                        No students found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
};

export default Dashboard;
