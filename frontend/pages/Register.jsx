
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

const Register = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await API.post("/auth/register", form);
            navigate("/login", { state: { registered: true } });
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-5">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm w-full max-w-md space-y-5">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">Create Account</h1>
                    <p className="text-slate-500 mt-2">Join CareerTrack today.</p>
                </div>

                {[
                    { name: "name", label: "Full Name", type: "text" },
                    { name: "email", label: "Email", type: "email" },
                    { name: "password", label: "Password", type: "password" }
                ].map(field => (
                    <div key={field.name}>
                        <label className="block font-medium mb-2">{field.label}</label>
                        <input
                            name={field.name}
                            type={field.type}
                            required
                            minLength={field.name === "password" ? 6 : undefined}
                            value={form[field.name]}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                            placeholder={`Enter ${field.label.toLowerCase()}`}
                        />
                    </div>
                ))}

                {error && <p className="text-red-600 text-sm">{error}</p>}

                <button disabled={loading} className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700">
                    {loading ? "Creating account..." : "Register"}
                </button>

                <p className="text-center text-sm text-slate-600">
                    Already registered? <Link to="/login" className="text-blue-600 font-semibold">Login</Link>
                </p>
            </form>
        </div>
    );
};

export default Register;
