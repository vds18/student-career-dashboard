
import { useEffect, useState } from "react";
import API from "../services/api";
import {
    Search,
    Trash2,
    Pencil,
    RefreshCw,
    Users
} from "lucide-react";

const Students = () => {
    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState("");
    const [classFilter, setClassFilter] = useState("");
    const [streamFilter, setStreamFilter] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchStudents = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/students");
            const data = response.data;

            setStudents(
                Array.isArray(data)
                    ? data
                    : data.students || data.data || []
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load students."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this student?")) {
            return;
        }

        try {
            await API.delete(`/students/${id}`);
            setStudents(prev => prev.filter(student => student._id !== id));
        } catch (err) {
            alert(err.response?.data?.message || "Unable to delete student.");
        }
    };

    const handleEdit = async (student) => {
        const name = window.prompt("Student name:", student.name);
        if (name === null) return;

        const studentClass = window.prompt(
            "Class (XI or XII):",
            student.class || "XI"
        );
        if (studentClass === null) return;

        const stream = window.prompt(
            "Stream:",
            student.stream || "Science PCM"
        );
        if (stream === null) return;

        const interests = window.prompt(
            "Areas of Interest (comma separated):",
            (student.areasOfInterest || []).join(", ")
        );
        if (interests === null) return;

        const updatedData = {
            name: name.trim(),
            class: studentClass.trim().toUpperCase(),
            stream: stream.trim(),
            areasOfInterest: interests
                .split(",")
                .map(item => item.trim())
                .filter(Boolean)
        };

        if (
            !updatedData.name ||
            !["XI", "XII"].includes(updatedData.class) ||
            !["Science PCM", "Science PCB", "Commerce", "Arts/Humanities"]
                .includes(updatedData.stream)
        ) {
            alert("Please enter valid name, class and stream.");
            return;
        }

        try {
            await API.put(`/students/${student._id}`, updatedData);
            alert("Student updated successfully!");
            fetchStudents();
        } catch (err) {
            alert(err.response?.data?.message || "Unable to update student.");
        }
    };

    const filteredStudents = students.filter(student => {
        const matchesSearch = (student.name || "")
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesClass =
            !classFilter || student.class === classFilter;

        const matchesStream =
            !streamFilter || student.stream === streamFilter;

        return matchesSearch && matchesClass && matchesStream;
    });

    return (
        <div className="w-full min-w-0 max-w-full space-y-6">

            {/* Heading */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-slate-800">
                        Students
                    </h1>
                    <p className="text-slate-500 mt-1">
                        Manage and explore registered student records.
                    </p>
                </div>

                <button
                    onClick={fetchStudents}
                    disabled={loading}
                    className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg disabled:opacity-60 w-full sm:w-auto"
                >
                    <RefreshCw size={18} />
                    Refresh
                </button>
            </div>

            {/* Total students */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center gap-4">
                <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
                    <Users size={25} />
                </div>
                <div>
                    <p className="text-sm text-slate-500">Total Students</p>
                    <h2 className="text-2xl font-bold text-slate-800">
                        {students.length}
                    </h2>
                </div>
            </div>

            {/* Search and filters */}
            <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">

                <div className="relative min-w-0">
                    <Search
                        className="absolute left-3 top-3 text-slate-400"
                        size={19}
                    />
                    <input
                        type="text"
                        placeholder="Search student by name..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full border border-slate-300 rounded-lg pl-10 pr-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <select
                    value={classFilter}
                    onChange={e => setClassFilter(e.target.value)}
                    className="w-full min-w-0 border border-slate-300 rounded-lg px-3 py-2.5 bg-white"
                >
                    <option value="">All Classes</option>
                    <option value="XI">Class XI</option>
                    <option value="XII">Class XII</option>
                </select>

                <select
                    value={streamFilter}
                    onChange={e => setStreamFilter(e.target.value)}
                    className="w-full min-w-0 border border-slate-300 rounded-lg px-3 py-2.5 bg-white sm:col-span-2 xl:col-span-1"
                >
                    <option value="">All Streams</option>
                    <option value="Science PCM">Science PCM</option>
                    <option value="Science PCB">Science PCB</option>
                    <option value="Commerce">Commerce</option>
                    <option value="Arts/Humanities">Arts/Humanities</option>
                </select>
            </div>

            {/* Table */}
            <div className="bg-white border border-slate-200 rounded-xl shadow-sm w-full min-w-0 overflow-hidden">

                {loading ? (
                    <p className="p-8 text-center text-slate-500">
                        Loading students...
                    </p>
                ) : error ? (
                    <p className="p-8 text-center text-red-600">
                        {error}
                    </p>
                ) : (
                    <div className="w-full overflow-x-auto">
                        <table className="w-full min-w-[650px] text-left">
                            <thead className="bg-slate-100 text-slate-700">
                                <tr>
                                    <th className="px-5 py-4">Student Name</th>
                                    <th className="px-5 py-4">Class</th>
                                    <th className="px-5 py-4">Stream</th>
                                    <th className="px-5 py-4">Areas of Interest</th>
                                    <th className="px-5 py-4 text-center">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredStudents.map(student => (
                                    <tr
                                        key={student._id}
                                        className="border-t border-slate-200 hover:bg-slate-50"
                                    >
                                        <td className="px-5 py-4 font-medium text-slate-800">
                                            {student.name}
                                        </td>

                                        <td className="px-5 py-4">
                                            {student.class || "—"}
                                        </td>

                                        <td className="px-5 py-4">
                                            {student.stream || "—"}
                                        </td>

                                        <td className="px-5 py-4">
                                            {(student.areasOfInterest || []).join(", ") || "—"}
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex justify-center gap-5">
                                                <button
                                                    onClick={() => handleEdit(student)}
                                                    className="text-blue-600 hover:text-blue-800"
                                                    title="Edit"
                                                >
                                                    <Pencil size={19} />
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(student._id)}
                                                    className="text-red-600 hover:text-red-800"
                                                    title="Delete"
                                                >
                                                    <Trash2 size={19} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {filteredStudents.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan="5"
                                            className="p-8 text-center text-slate-500"
                                        >
                                            No students found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <p className="text-sm text-slate-500">
                Showing {filteredStudents.length} of {students.length} students
            </p>
        </div>
    );
};

export default Students;
