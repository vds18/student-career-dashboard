
const Student = require("../models/Student");

// Add a new student
const addStudent = async (req, res) => {
    try {
        const {
            name,
            email,
            college,
            branch,
            year,
            skills,
            careerInterests
        } = req.body;

        if (!name || !email || !college || !branch || !year) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }

        const existingStudent = await Student.findOne({ email });

        if (existingStudent) {
            return res.status(409).json({
                success: false,
                message: "Student already exists"
            });
        }

        const student = await Student.create({
            name,
            email,
            college,
            branch,
            year,
            skills,
            careerInterests
        });

        res.status(201).json({
            success: true,
            message: "Student added successfully",
            student
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get all students
const getAllStudents = async (req, res) => {
    try {
        const students = await Student.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: students.length,
            students
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update student
const updateStudent = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedStudent = await Student.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student updated successfully",
            student: updatedStudent
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedStudent = await Student.findByIdAndDelete(id);

        if (!deletedStudent) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const searchStudents = async (req, res) => {
    try {
        const { keyword } = req.query;

        if (!keyword || !keyword.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a search keyword"
            });
        }

        const searchRegex = new RegExp(keyword.trim(), "i");

        const students = await Student.find({
            $or: [
                { name: searchRegex },
                { email: searchRegex },
                { college: searchRegex },
                { branch: searchRegex }
            ]
        });

        res.status(200).json({
            success: true,
            count: students.length,
            students
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const filterStudents = async (req, res) => {
    try {
        const { college, branch, year } = req.query;

        const filter = {};

        if (college) {
            filter.college = { $regex: college, $options: "i" };
        }

        if (branch) {
            filter.branch = { $regex: branch, $options: "i" };
        }

        if (year) {
            filter.year = Number(year);
        }

        const students = await Student.find(filter);

        res.status(200).json({
            success: true,
            count: students.length,
            students
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getDashboardStats = async (req, res) => {
    try {
        const totalStudents = await Student.countDocuments();

        const branchStats = await Student.aggregate([
            {
                $group: {
                    _id: "$branch",
                    count: { $sum: 1 }
                }
            }
        ]);

        const yearStats = await Student.aggregate([
            {
                $group: {
                    _id: "$year",
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { _id: 1 }
            }
        ]);

        res.status(200).json({
            success: true,
            stats: {
                totalStudents,
                branchStats,
                yearStats
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    addStudent,
    getAllStudents,
    updateStudent,
    deleteStudent,
    searchStudents,
    filterStudents,
    getDashboardStats
};