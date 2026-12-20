
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const AddStudent = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        college: "",
        branch: "",
        year: "",
        skills: "",
        careerInterests: ""
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const payload = {
                ...formData,
                year: Number(formData.year),
                skills: formData.skills.split(",").map(s => s.trim()).filter(Boolean),
                careerInterests: formData.careerInterests.split(",").map(s => s.trim()).filter(Boolean)
            };

            await API.post("/students", payload);

            setMessage("Student added successfully!");

            setTimeout(() => navigate("/students"), 1000);
        } catch (error) {
            setMessage(error.response?.data?.message || "Failed to add student.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-slate-800">Add New Student</h1>
            <p className="text-slate-500 mt-2 mb-6">Enter student details below.</p>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm max-w-3xl space-y-5">
                {[
                    ["name", "Full Name"],
                    ["email", "Email Address"],
                    ["college", "College Name"],
                    ["branch", "Branch"],
                    ["year", "Study Year"],
                    ["skills", "Skills (comma separated)"],
                    ["careerInterests", "Career Interests (comma separated)"]
                ].map(([name, label]) => (
                    <div key={name}>
                        <label className="block font-medium mb-2">{label}</label>
                        <input
                            name={name}
                            type={name === "email" ? "email" : name === "year" ? "number" : "text"}
                            min={name === "year" ? 1 : undefined}
                            max={name === "year" ? 6 : undefined}
                            required
                            value={formData[name]}
                            onChange={handleChange}
                            placeholder={`Enter ${label.toLowerCase()}`}
                            className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                ))}

                {message && <p className="text-sm text-blue-600">{message}</p>}

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                    {loading ? "Adding..." : "Add Student"}
                </button>
            </form>
        </div>
    );
};

export default AddStudent;
