
import { useState } from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import Dashboard from "../pages/Dashboard";
import Students from "../pages/Students";
import AddStudent from "../pages/AddStudent";
import CareerExplorer from "../pages/CareerExplorer";
import SkillRoadmap from "../pages/SkillRoadmap";
import Login from "../pages/Login";
import Register from "../pages/Register";

function AppLayout({ onLogout }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className="app-container">
            <Sidebar
                onLogout={onLogout}
                mobileMenuOpen={mobileMenuOpen}
                onClose={() => setMobileMenuOpen(false)}
            />

            <div className="main-content">
                <Navbar
                    onMenuClick={() => setMobileMenuOpen(true)}
                />

                <main className="page-content">
                    <Routes>
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/students" element={<Students />} />
                        <Route path="/add-student" element={<AddStudent />} />
                        <Route path="/career-explorer" element={<CareerExplorer />} />
                        <Route path="/skill-roadmap" element={<SkillRoadmap />} />
                        <Route path="*" element={<Navigate to="/dashboard" replace />} />
                    </Routes>
                </main>
            </div>
        </div>
    );
}

function App() {
    const [token, setToken] = useState(
        () => localStorage.getItem("token")
    );

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setToken(null);
    };

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/login"
                    element={
                        token
                            ? <Navigate to="/dashboard" replace />
                            : <Login onLogin={setToken} />
                    }
                />

                <Route
                    path="/register"
                    element={
                        token
                            ? <Navigate to="/dashboard" replace />
                            : <Register />
                    }
                />

                <Route
                    path="/*"
                    element={
                        token
                            ? <AppLayout onLogout={handleLogout} />
                            : <Navigate to="/login" replace />
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
