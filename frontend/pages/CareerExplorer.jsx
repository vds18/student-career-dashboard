
import { useEffect, useState } from "react";
import { BriefcaseBusiness, Target, BookOpen, TrendingUp } from "lucide-react";
import API from "../services/api";

const careerData = [
    {
        title: "Full Stack Developer",
        skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"],
        interests: ["Web Development", "Software Development"],
        description: "Build complete web applications.",
        roadmap: ["HTML & CSS", "JavaScript", "React", "Node.js & Express", "MongoDB"]
    },
    {
        title: "AI/ML Engineer",
        skills: ["Python", "Machine Learning", "Statistics", "NumPy", "Pandas"],
        interests: ["Artificial Intelligence", "Machine Learning", "Data Science"],
        description: "Build intelligent systems using data and algorithms.",
        roadmap: ["Python", "Mathematics", "NumPy & Pandas", "Machine Learning", "Deep Learning"]
    },
    {
        title: "Data Analyst",
        skills: ["Python", "SQL", "Excel", "Statistics", "Power BI"],
        interests: ["Data Analytics", "Data Science"],
        description: "Analyse data and discover useful insights.",
        roadmap: ["Excel", "SQL", "Statistics", "Python", "Power BI"]
    },
    {
        title: "Backend Developer",
        skills: ["Java", "Python", "Node.js", "SQL", "MongoDB"],
        interests: ["Backend Development", "Software Development"],
        description: "Build APIs, databases and server-side systems.",
        roadmap: ["Programming", "DSA", "Databases", "REST APIs", "System Design"]
    },
    {
        title: "Cybersecurity Analyst",
        skills: ["Networking", "Linux", "Python", "Cybersecurity"],
        interests: ["Cybersecurity", "Ethical Hacking"],
        description: "Protect systems, networks and information.",
        roadmap: ["Networking", "Linux", "Security Fundamentals", "Ethical Hacking", "Security Tools"]
    }
];

const normalize = (value) => value.toLowerCase().trim();

const CareerExplorer = () => {
    const [students, setStudents] = useState([]);
    const [selectedId, setSelectedId] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const response = await API.get("/students");
                const list = response.data.students || [];
                setStudents(list);
                if (list.length) setSelectedId(list[0]._id);
            } catch (error) {
                console.error("Failed to load students:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStudents();
    }, []);

    const student = students.find(s => s._id === selectedId);

    const recommendations = student
        ? careerData.map(career => {
            const studentSkills = (student.skills || []).map(normalize);
            const studentInterests = (student.careerInterests || []).map(normalize);

            const matchedSkills = career.skills.filter(skill =>
                studentSkills.includes(normalize(skill))
            );

            const matchedInterests = career.interests.filter(interest =>
                studentInterests.includes(normalize(interest))
            );

            const score = Math.round(
                ((matchedSkills.length / career.skills.length) * 70) +
                ((matchedInterests.length / career.interests.length) * 30)
            );

            return {
                ...career,
                score,
                matchedSkills,
                missingSkills: career.skills.filter(
                    skill => !studentSkills.includes(normalize(skill))
                )
            };
        }).sort((a, b) => b.score - a.score).slice(0, 3)
        : [];

    if (loading) return <div className="p-8">Loading career analysis...</div>;

    return (
        <div className="p-8 space-y-7">
            <div>
                <h1 className="text-3xl font-bold text-slate-800">Career Explorer</h1>
                <p className="text-slate-500 mt-2">
                    Discover career paths based on student skills and interests.
                </p>
            </div>

            <div className="bg-white p-5 rounded-xl border">
                <label className="font-semibold block mb-3">Select Student</label>
                <select
                    value={selectedId}
                    onChange={e => setSelectedId(e.target.value)}
                    className="w-full md:w-96 p-3 border rounded-lg"
                >
                    {students.map(s => (
                        <option key={s._id} value={s._id}>{s.name}</option>
                    ))}
                </select>
            </div>

            {!student ? (
                <p className="bg-white p-6 rounded-xl">No students found. Add a student first.</p>
            ) : (
                <>
                    <div className="grid md:grid-cols-3 gap-5">
                        <div className="bg-white p-5 rounded-xl border">
                            <Target className="text-blue-600 mb-3" />
                            <p className="text-slate-500 text-sm">Skills recorded</p>
                            <h2 className="text-3xl font-bold">{student.skills?.length || 0}</h2>
                        </div>
                        <div className="bg-white p-5 rounded-xl border">
                            <BriefcaseBusiness className="text-purple-600 mb-3" />
                            <p className="text-slate-500 text-sm">Career interests</p>
                            <h2 className="text-3xl font-bold">{student.careerInterests?.length || 0}</h2>
                        </div>
                        <div className="bg-white p-5 rounded-xl border">
                            <TrendingUp className="text-green-600 mb-3" />
                            <p className="text-slate-500 text-sm">Career matches generated</p>
                            <h2 className="text-3xl font-bold">{recommendations.length}</h2>
                        </div>
                    </div>

                    <section>
                        <h2 className="text-xl font-bold mb-4">Recommended Careers</h2>
                        <div className="grid lg:grid-cols-3 gap-5">
                            {recommendations.map(career => (
                                <div key={career.title} className="bg-white border rounded-xl p-6">
                                    <BriefcaseBusiness className="text-blue-600 mb-3" size={26} />
                                    <h3 className="font-bold text-lg">{career.title}</h3>
                                    <p className="text-sm text-slate-500 my-2">{career.description}</p>

                                    <div className="flex justify-between mt-4 mb-2">
                                        <span className="text-sm font-medium">Match score</span>
                                        <span className="font-bold text-blue-600">{career.score}%</span>
                                    </div>
                                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-blue-600 rounded-full"
                                            style={{ width: `${career.score}%` }}
                                        />
                                    </div>

                                    <p className="text-sm font-semibold mt-5">Matched skills</p>
                                    <p className="text-sm text-green-700 mt-1">
                                        {career.matchedSkills.join(", ") || "No exact skill matches yet"}
                                    </p>

                                    <p className="text-sm font-semibold mt-4">Skills to develop</p>
                                    <p className="text-sm text-orange-700 mt-1">
                                        {career.missingSkills.join(", ") || "All listed skills matched!"}
                                    </p>

                                    <div className="mt-5 border-t pt-4">
                                        <p className="font-semibold flex gap-2 items-center mb-2">
                                            <BookOpen size={17} /> Suggested roadmap
                                        </p>
                                        <ol className="list-decimal pl-5 text-sm text-slate-600 space-y-1">
                                            {career.roadmap.map(item => <li key={item}>{item}</li>)}
                                        </ol>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </>
            )}
        </div>
    );
};

export default CareerExplorer;
