
import { useEffect, useState } from "react";
import {
    Users,
    GraduationCap,
    BookOpen,
    School,
    RefreshCw
} from "lucide-react";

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
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchDashboard = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/students");

            const studentData = Array.isArray(response.data)
                ? response.data
                : response.data.students || response.data.data || [];

            setStudents(studentData);
        } catch (err) {
            console.error("Dashboard error:", err);
            setError(
                err.response?.data?.message ||
                "Unable to load dashboard data."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboard();
    }, []);

    const totalStudents = students.length;

    const classXI = students.filter(
        student => student.class === "XI"
    ).length;

    const classXII = students.filter(
        student => student.class === "XII"
    ).length;

    const streamOptions = [
        "Science PCM",
        "Science PCB",
        "Commerce",
        "Arts/Humanities"
    ];

    const streamStats = streamOptions.map(stream => ({
        stream,
        count: students.filter(
            student => student.stream === stream
        ).length
    }));

    const recentStudents = [...students]
        .sort(
            (a, b) =>
                new Date(b.createdAt || 0) -
                new Date(a.createdAt || 0)
        )
        .slice(0, 5);

    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center text-slate-500">
                <div className="text-center">
                    <RefreshCw
                        className="animate-spin mx-auto mb-3"
                        size={28}
                    />
                    <p>Loading dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-full min-w-0 space-y-6 lg:space-y-8">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="min-w-0">
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
                        Dashboard Overview
                    </h1>

                    <p className="text-sm sm:text-base text-slate-500 mt-2">
                        Welcome back! Here's your student overview.
                    </p>
                </div>

                <button
                    onClick={fetchDashboard}
                    className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg transition w-full sm:w-auto shrink-0"
                >
                    <RefreshCw size={17} />
                    Refresh
                </button>
            </div>

            {/* Error */}
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg">
                    {error}
                </div>
            )}

            {/* Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
                <StatCard
                    title="Total Students"
                    value={totalStudents}
                    icon={Users}
                    color="bg-blue-100 text-blue-600"
                />

                <StatCard
                    title="Class XI Students"
                    value={classXI}
                    icon={School}
                    color="bg-purple-100 text-purple-600"
                />

                <StatCard
                    title="Class XII Students"
                    value={classXII}
                    icon={GraduationCap}
                    color="bg-green-100 text-green-600"
                />

                <StatCard
                    title="Streams Available"
                    value={streamOptions.length}
                    icon={BookOpen}
                    color="bg-orange-100 text-orange-600"
                />
            </div>

            {/* Stream Chart */}
            <div className="w-full min-w-0 bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-100">
                <div className="mb-5">
                    <h2 className="text-lg font-bold text-slate-800">
                        Students by Stream
                    </h2>

                    <p className="text-sm text-slate-500 mt-1">
                        Distribution of students across academic streams.
                    </p>
                </div>

                <div className="w-full min-w-0 h-[280px] sm:h-[320px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={streamStats}
                            margin={{
                                top: 10,
                                right: 10,
                                left: 0,
                                bottom: 45
                            }}
                        >
                            <CartesianGrid
                                strokeDasharray="3 3"
                                vertical={false}
                            />

                            <XAxis
                                dataKey="stream"
                                tick={{ fontSize: 10 }}
                                interval={0}
                                angle={-15}
                                textAnchor="end"
                                height={65}
                            />

                            <YAxis
                                allowDecimals={false}
                                tick={{ fontSize: 11 }}
                            />

                            <Tooltip />

                            <Bar
                                dataKey="count"
                                name="Students"
                                fill="#6366f1"
                                radius={[6, 6, 0, 0]}
                                barSize={45}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Recent Students */}
            <div className="w-full min-w-0 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">

                <div className="p-4 sm:p-6 border-b border-slate-100">
                    <h2 className="text-lg font-bold text-slate-800">
                        Recent Students
                    </h2>

                    <p className="text-sm text-slate-500 mt-1">
                        Latest registered student records.
                    </p>
                </div>

                <div className="w-full max-w-full overflow-x-auto">
                    <table className="w-full min-w-[600px] text-left">

                        <thead className="bg-slate-50 text-slate-600 text-sm">
                            <tr>
                                <th className="p-4 font-semibold">Student Name</th>
                                <th className="p-4 font-semibold">Class</th>
                                <th className="p-4 font-semibold">Stream</th>
                                <th className="p-4 font-semibold">Areas of Interest</th>
                            </tr>
                        </thead>

                        <tbody>
                            {recentStudents.map(student => (
                                <tr
                                    key={student._id}
                                    className="border-t border-slate-100 hover:bg-slate-50 transition"
                                >
                                    <td className="p-4 font-medium text-slate-800">
                                        {student.name}
                                    </td>

                                    <td className="p-4 text-slate-600">
                                        {student.class || "—"}
                                    </td>

                                    <td className="p-4 text-slate-600">
                                        {student.stream || "—"}
                                    </td>

                                    <td className="p-4 text-slate-600">
                                        {student.areasOfInterest?.length
                                            ? student.areasOfInterest.join(", ")
                                            : "—"}
                                    </td>
                                </tr>
                            ))}

                            {recentStudents.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="4"
                                        className="p-8 text-center text-slate-500"
                                    >
                                        No students registered yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>

                <div className="px-4 sm:px-6 py-3 bg-slate-50 text-sm text-slate-500">
                    Showing {recentStudents.length} of {totalStudents} students
                </div>
            </div>

        </div>
    );
};

export default Dashboard;
