
import { useEffect, useState } from "react";
import { Search, Trash2, RefreshCw } from "lucide-react";
import API from "../services/api";

const Students = () => {
    const [students, setStudents] = useState([]);
    const [keyword, setKeyword] = useState("");
    const [branch, setBranch] = useState("");
    const [loading, setLoading] = useState(false);

    const fetchStudents = async () => {
        try {
            setLoading(true);
            const response = await API.get("/students");
            setStudents(response.data.students);
        } catch (error) {
            console.error("Error fetching students:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    const handleSearch = async () => {
        try {
            setLoading(true);

            const response = keyword.trim()
                ? await API.get(`/students/search?keyword=${encodeURIComponent(keyword)}`)
                : await API.get("/students");

            setStudents(response.data.students);
        } catch (error) {
            console.error("Search failed:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleFilter = async (selectedBranch) => {
        setBranch(selectedBranch);

        try {
            setLoading(true);
            const response = selectedBranch
                ? await API.get(`/students/filter?branch=${encodeURIComponent(selectedBranch)}`)
                : await API.get("/students");

            setStudents(response.data.students);
        } catch (error) {
            console.error("Filter failed:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this student?")) return;

        try {
            await API.delete(`/students/${id}`);
            setStudents(prev => prev.filter(student => student._id !== id));
        } catch (error) {
            alert(error.response?.data?.message || "Delete failed");
        }
    };

    return (
        <div className="p-8 space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-800">
                    Student Management
                </h1>
                <p className="text-slate-500 mt-2">
                    Manage and explore all student records.
                </p>
            </div>

            <div className="flex flex-col md:flex-row gap-3">
                <div className="flex flex-1 gap-2">
                    <input
                        type="text"
                        placeholder="Search by name, email, college..."
                        value={keyword}
                        onChange={e => setKeyword(e.target.value)}
                        onKeyDown={e => e.key === "Enter" && handleSearch()}
                        className="flex-1 p-3 border rounded-lg bg-white"
                    />

                    <button
                        onClick={handleSearch}
                        className="bg-blue-600 text-white px-5 rounded-lg"
                    >
                        <Search size={20} />
                    </button>
                </div>

                <select
                    value={branch}
                    onChange={e => handleFilter(e.target.value)}
                    className="p-3 border rounded-lg bg-white"
                >
                    <option value="">All Branches</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Information Technology">Information Technology</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Mechanical">Mechanical</option>
                </select>

                <button
                    onClick={() => {
                        setKeyword("");
                        setBranch("");
                        fetchStudents();
                    }}
                    className="flex items-center justify-center gap-2 border px-4 py-3 rounded-lg"
                >
                    <RefreshCw size={18} />
                    Reset
                </button>
            </div>

            <div className="bg-white rounded-2xl shadow-sm overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-500">
                        <tr>
                            <th className="p-4">Student</th>
                            <th className="p-4">College</th>
                            <th className="p-4">Branch</th>
                            <th className="p-4">Year</th>
                            <th className="p-4">Skills</th>
                            <th className="p-4">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {students.map(student => (
                            <tr key={student._id} className="border-t">
                                <td className="p-4">
                                    <p className="font-semibold">{student.name}</p>
                                    <p className="text-sm text-slate-500">{student.email}</p>
                                </td>
                                <td className="p-4">{student.college}</td>
                                <td className="p-4">{student.branch}</td>
                                <td className="p-4">{student.year}</td>
                                <td className="p-4">
                                    {student.skills?.join(", ") || "—"}
                                </td>
                                <td className="p-4">
                                    <button
                                        onClick={() => handleDelete(student._id)}
                                        className="text-red-500 hover:text-red-700"
                                        title="Delete student"
                                    >
                                        <Trash2 size={19} />
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {!loading && students.length === 0 && (
                            <tr>
                                <td colSpan="6" className="p-8 text-center text-slate-500">
                                    No students found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

                {loading && (
                    <p className="p-4 text-center text-slate-500">Loading students...</p>
                )}
            </div>
        </div>
    );
};

export default Students;
