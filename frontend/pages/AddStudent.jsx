
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserPlus, ArrowLeft } from "lucide-react";
import API from "../services/api";

const AddStudent = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        class: "XI",
        stream: "Science PCM",
        areasOfInterest: ""
    });

    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!formData.name.trim()) {
            setError("Please enter the student's name.");
            return;
        }

        try {
            setSubmitting(true);

            await API.post("/students", {
                name: formData.name.trim(),
                class: formData.class,
                stream: formData.stream,
                areasOfInterest: formData.areasOfInterest
                    .split(",")
                    .map(item => item.trim())
                    .filter(Boolean)
            });

            alert("Student added successfully!");
            navigate("/students");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to add student. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="w-full min-w-0 px-4 py-6 sm:px-6 lg:px-8">

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
                        Add Student
                    </h1>
                    <p className="text-slate-500 mt-2 text-sm sm:text-base">
                        Enter the student's academic details and interests.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => navigate("/students")}
                    className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-100"
                >
                    <ArrowLeft size={18} />
                    Back
                </button>
            </div>

            {/* Form */}
            <div className="w-full max-w-4xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-7 lg:p-8">

                <div className="flex items-center gap-3 mb-7">
                    <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
                        <UserPlus size={24} />
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-slate-800">
                            Student Information
                        </h2>
                        <p className="text-sm text-slate-500">
                            Fill in the details below.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Name */}
                    <div>
                        <label className="block font-semibold text-slate-700 mb-2">
                            Student Name <span className="text-red-500">*</span>
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter student name"
                            required
                            className="w-full min-w-0 border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>

                    {/* Class and Stream */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label className="block font-semibold text-slate-700 mb-2">
                                Class
                            </label>

                            <select
                                name="class"
                                value={formData.class}
                                onChange={handleChange}
                                className="w-full min-w-0 border border-slate-300 rounded-lg p-3 bg-white outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="XI">Class XI</option>
                                <option value="XII">Class XII</option>
                            </select>
                        </div>

                        <div>
                            <label className="block font-semibold text-slate-700 mb-2">
                                Stream
                            </label>

                            <select
                                name="stream"
                                value={formData.stream}
                                onChange={handleChange}
                                className="w-full min-w-0 border border-slate-300 rounded-lg p-3 bg-white outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="Science PCM">Science PCM</option>
                                <option value="Science PCB">Science PCB</option>
                                <option value="Commerce">Commerce</option>
                                <option value="Arts/Humanities">
                                    Arts/Humanities
                                </option>
                            </select>
                        </div>

                    </div>

                    {/* Interests */}
                    <div>
                        <label className="block font-semibold text-slate-700 mb-2">
                            Areas of Interest
                        </label>

                        <input
                            type="text"
                            name="areasOfInterest"
                            value={formData.areasOfInterest}
                            onChange={handleChange}
                            placeholder="e.g. Technology, Sports, Business"
                            className="w-full min-w-0 border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        <p className="text-sm text-slate-500 mt-2">
                            Separate multiple interests with commas.
                        </p>
                    </div>

                    {/* Error */}
                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-3 text-sm">
                            {error}
                        </div>
                    )}

                    {/* Submit */}
                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold p-3 rounded-lg transition"
                        >
                            {submitting ? "Adding Student..." : "Add Student"}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default AddStudent;
