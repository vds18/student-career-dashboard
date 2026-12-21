
import { useEffect, useState } from "react";
import {
    BookOpen,
    CheckCircle2,
    Target,
    TrendingUp
} from "lucide-react";
import API from "../services/api";

const careerPaths = {
    "Full Stack Developer": [
        { skill: "HTML & CSS", level: "Beginner", duration: "1 week" },
        { skill: "JavaScript", level: "Beginner", duration: "2 weeks" },
        { skill: "React", level: "Intermediate", duration: "2 weeks" },
        { skill: "Node.js & Express", level: "Intermediate", duration: "2 weeks" },
        { skill: "MongoDB", level: "Advanced", duration: "1 week" },
        { skill: "Full Stack Project", level: "Advanced", duration: "2 weeks" }
    ],
    "AI/ML Engineer": [
        { skill: "Python", level: "Beginner", duration: "2 weeks" },
        { skill: "Mathematics & Statistics", level: "Beginner", duration: "2 weeks" },
        { skill: "NumPy & Pandas", level: "Intermediate", duration: "2 weeks" },
        { skill: "Machine Learning", level: "Intermediate", duration: "3 weeks" },
        { skill: "Deep Learning", level: "Advanced", duration: "3 weeks" }
    ],
    "Data Analyst": [
        { skill: "Excel", level: "Beginner", duration: "1 week" },
        { skill: "SQL", level: "Beginner", duration: "2 weeks" },
        { skill: "Statistics", level: "Intermediate", duration: "2 weeks" },
        { skill: "Python", level: "Intermediate", duration: "2 weeks" },
        { skill: "Power BI", level: "Advanced", duration: "2 weeks" }
    ],
    "Backend Developer": [
        { skill: "Java or Python", level: "Beginner", duration: "2 weeks" },
        { skill: "Data Structures & Algorithms", level: "Beginner", duration: "3 weeks" },
        { skill: "Databases", level: "Intermediate", duration: "2 weeks" },
        { skill: "REST APIs", level: "Intermediate", duration: "2 weeks" },
        { skill: "System Design", level: "Advanced", duration: "2 weeks" }
    ],
    "Cybersecurity Analyst": [
        { skill: "Networking", level: "Beginner", duration: "2 weeks" },
        { skill: "Linux", level: "Beginner", duration: "2 weeks" },
        { skill: "Security Fundamentals", level: "Intermediate", duration: "2 weeks" },
        { skill: "Ethical Hacking", level: "Intermediate", duration: "3 weeks" },
        { skill: "Security Tools & Labs", level: "Advanced", duration: "2 weeks" }
    ]
};

const SkillRoadmap = () => {
    const [students, setStudents] = useState([]);
    const [studentId, setStudentId] = useState("");
    const [career, setCareer] = useState("Full Stack Developer");
    const [completed, setCompleted] = useState([]);
    const [loading, setLoading] = useState(true);

    const roadmap = careerPaths[career];
    const storageKey = `roadmap-${studentId}-${career}`;

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const response = await API.get("/students");
                const list = response.data.students || response.data.data || [];

                setStudents(list);

                if (list.length) {
                    setStudentId(list[0]._id);
                }
            } catch (error) {
                console.error("Could not load students:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStudents();
    }, []);

    useEffect(() => {
        if (!studentId) {
            setCompleted([]);
            return;
        }

        const saved = localStorage.getItem(storageKey);
        setCompleted(saved ? JSON.parse(saved) : []);
    }, [studentId, career]);

    const toggleSkill = (skill) => {
        const updated = completed.includes(skill)
            ? completed.filter(item => item !== skill)
            : [...completed, skill];

        setCompleted(updated);
        localStorage.setItem(storageKey, JSON.stringify(updated));
    };

    const percentage = roadmap.length
        ? Math.round((completed.length / roadmap.length) * 100)
        : 0;

    if (loading) {
        return (
            <div className="w-full p-6 text-center text-slate-500">
                Loading roadmap...
            </div>
        );
    }

    return (
        <div className="w-full min-w-0 max-w-full px-4 py-6 sm:px-6 lg:px-8 space-y-6">

            {/* Header */}
            <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
                    Skill Gap Analysis
                </h1>
                <p className="text-slate-500 mt-2 text-sm sm:text-base">
                    Identify skills to develop and track your career learning journey.
                </p>
            </div>

            {/* Selection */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 grid grid-cols-1 xl:grid-cols-2 gap-5">

                <div className="min-w-0">
                    <label className="block font-semibold mb-2 text-slate-700">
                        Select Student
                    </label>

                    <select
                        value={studentId}
                        onChange={e => setStudentId(e.target.value)}
                        className="w-full min-w-0 p-3 border border-slate-300 rounded-lg bg-white"
                    >
                        {students.map(student => (
                            <option key={student._id} value={student._id}>
                                {student.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="min-w-0">
                    <label className="block font-semibold mb-2 text-slate-700">
                        Choose Career
                    </label>

                    <select
                        value={career}
                        onChange={e => setCareer(e.target.value)}
                        className="w-full min-w-0 p-3 border border-slate-300 rounded-lg bg-white"
                    >
                        {Object.keys(careerPaths).map(item => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {!students.length ? (
                <div className="bg-white border rounded-xl p-6 text-slate-600">
                    Add a student first to create a learning roadmap.
                </div>
            ) : (
                <>
                    {/* Statistics */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">

                        <div className="bg-white border rounded-xl p-5">
                            <Target className="text-blue-600 mb-3" size={24} />
                            <p className="text-sm text-slate-500">
                                Total learning milestones
                            </p>
                            <h2 className="text-3xl font-bold text-slate-800 mt-1">
                                {roadmap.length}
                            </h2>
                        </div>

                        <div className="bg-white border rounded-xl p-5">
                            <CheckCircle2 className="text-green-600 mb-3" size={24} />
                            <p className="text-sm text-slate-500">
                                Completed milestones
                            </p>
                            <h2 className="text-3xl font-bold text-slate-800 mt-1">
                                {completed.length}
                            </h2>
                        </div>

                        <div className="bg-white border rounded-xl p-5 sm:col-span-2 xl:col-span-1">
                            <TrendingUp className="text-purple-600 mb-3" size={24} />
                            <p className="text-sm text-slate-500">
                                Learning progress
                            </p>
                            <h2 className="text-3xl font-bold text-slate-800 mt-1">
                                {percentage}%
                            </h2>
                        </div>

                    </div>

                    {/* Progress */}
                    <section className="bg-white border rounded-xl p-5 sm:p-6">
                        <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                            <h2 className="text-lg font-bold text-slate-800">
                                Your Progress
                            </h2>
                            <span className="font-bold text-blue-600">
                                {percentage}%
                            </span>
                        </div>

                        <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-blue-600 rounded-full transition-all"
                                style={{ width: `${percentage}%` }}
                            />
                        </div>

                        <p className="text-sm text-slate-500 mt-2">
                            {completed.length} of {roadmap.length} milestones completed.
                        </p>
                    </section>

                    {/* Roadmap */}
                    <section className="min-w-0">
                        <h2 className="text-lg sm:text-xl font-bold mb-4 text-slate-800">
                            <BookOpen className="inline mr-2 text-blue-600" size={21} />
                            {career} Learning Roadmap
                        </h2>

                        <div className="space-y-3">
                            {roadmap.map((item, index) => {
                                const isDone = completed.includes(item.skill);

                                return (
                                    <div
                                        key={item.skill}
                                        className={`bg-white border rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                                            isDone ? "border-green-300" : "border-slate-200"
                                        }`}
                                    >
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="shrink-0 w-10 h-10 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
                                                {index + 1}
                                            </div>

                                            <div className="min-w-0">
                                                <h3 className="font-bold text-slate-800 break-words">
                                                    {item.skill}
                                                </h3>
                                                <p className="text-sm text-slate-500 mt-1">
                                                    {item.level} · Estimated time: {item.duration}
                                                </p>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => toggleSkill(item.skill)}
                                            className={`w-full sm:w-auto shrink-0 px-5 py-2 rounded-lg font-medium transition ${
                                                isDone
                                                    ? "bg-green-100 text-green-700 hover:bg-green-200"
                                                    : "bg-blue-600 text-white hover:bg-blue-700"
                                            }`}
                                        >
                                            {isDone ? "Completed ✓" : "Mark Complete"}
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                </>
            )}
        </div>
    );
};

export default SkillRoadmap;
