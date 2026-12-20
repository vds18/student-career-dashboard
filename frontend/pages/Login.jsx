
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

const Login = ({ onLogin }) => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await API.post("/auth/login", { email, password });
            const { token, user } = response.data;

            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));

            onLogin(token);
            navigate("/dashboard");
        } catch (err) {
            setError(err.response?.data?.message || "Login failed. Check your details.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-5">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm w-full max-w-md space-y-5">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">Welcome Back</h1>
                    <p className="text-slate-500 mt-2">Sign in to CareerTrack</p>
                </div>

                <div>
                    <label className="block font-medium mb-2">Email</label>
                    <input type="email" required value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="w-full border rounded-lg p-3" placeholder="Enter email" />
                </div>

                <div>
                    <label className="block font-medium mb-2">Password</label>
                    <input type="password" required value={password}
                        onChange={e => setPassword(e.target.value)}
                        className="w-full border rounded-lg p-3" placeholder="Enter password" />
                </div>

                {error && <p className="text-red-600 text-sm">{error}</p>}

                <button disabled={loading} className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700">
                    {loading ? "Signing in..." : "Login"}
                </button>

                <p className="text-center text-sm text-slate-600">
                    Don't have an account? <Link to="/register" className="text-blue-600 font-semibold">Register</Link>
                </p>
            </form>
        </div>
    );
};

export default Login;
