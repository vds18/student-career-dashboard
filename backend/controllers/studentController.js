
const mongoose = require("mongoose");
const Student = require("../models/Student");

// Add a new student
const addStudent = async (req, res) => {
    try {
        const {
            name,
            class: studentClass,
            stream,
            areasOfInterest
        } = req.body;

        if (!name?.trim() || !studentClass || !stream) {
            return res.status(400).json({
                success: false,
                message: "Name, class and stream are required."
            });
        }

        const validClasses = ["XI", "XII"];

        const validStreams = [
            "Science PCM",
            "Science PCB",
            "Commerce",
            "Arts/Humanities"
        ];

        if (!validClasses.includes(studentClass)) {
            return res.status(400).json({
                success: false,
                message: "Class must be XI or XII."
            });
        }

        if (!validStreams.includes(stream)) {
            return res.status(400).json({
                success: false,
                message: "Please select a valid stream."
            });
        }

        if (
            areasOfInterest !== undefined &&
            !Array.isArray(areasOfInterest)
        ) {
            return res.status(400).json({
                success: false,
                message: "Areas of interest must be an array."
            });
        }

        const student = await Student.create({
            name: name.trim(),
            class: studentClass,
            stream,
            areasOfInterest: (areasOfInterest || [])
                .map(item => String(item).trim())
                .filter(Boolean)
        });

        return res.status(201).json({
            success: true,
            message: "Student added successfully.",
            student
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get all students
const getAllStudents = async (req, res) => {
    try {
        const students = await Student.find().sort({
            createdAt: -1
        });

        return res.status(200).json({
            success: true,
            count: students.length,
            students
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get student by ID
const getStudentById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid student ID."
            });
        }

        const student = await Student.findById(id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found."
            });
        }

        return res.status(200).json({
            success: true,
            student
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update student
const updateStudent = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid student ID."
            });
        }

        const {
            name,
            class: studentClass,
            stream,
            areasOfInterest
        } = req.body;

        if (name !== undefined && !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Student name cannot be empty."
            });
        }

        if (
            studentClass !== undefined &&
            !["XI", "XII"].includes(studentClass)
        ) {
            return res.status(400).json({
                success: false,
                message: "Class must be XI or XII."
            });
        }

        const validStreams = [
            "Science PCM",
            "Science PCB",
            "Commerce",
            "Arts/Humanities"
        ];

        if (
            stream !== undefined &&
            !validStreams.includes(stream)
        ) {
            return res.status(400).json({
                success: false,
                message: "Please select a valid stream."
            });
        }

        if (
            areasOfInterest !== undefined &&
            !Array.isArray(areasOfInterest)
        ) {
            return res.status(400).json({
                success: false,
                message: "Areas of interest must be an array."
            });
        }

        const updateData = {};

        if (name !== undefined) updateData.name = name.trim();
        if (studentClass !== undefined) updateData.class = studentClass;
        if (stream !== undefined) updateData.stream = stream;

        if (areasOfInterest !== undefined) {
            updateData.areasOfInterest = areasOfInterest
                .map(item => String(item).trim())
                .filter(Boolean);
        }

        const updatedStudent = await Student.findByIdAndUpdate(
            id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                success: false,
                message: "Student not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Student updated successfully.",
            student: updatedStudent
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete student
const deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid student ID."
            });
        }

        const deletedStudent = await Student.findByIdAndDelete(id);

        if (!deletedStudent) {
            return res.status(404).json({
                success: false,
                message: "Student not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Student deleted successfully."
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Search students by name
const searchStudents = async (req, res) => {
    try {
        const { keyword } = req.query;

        if (!keyword?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a search keyword."
            });
        }

        const students = await Student.find({
            name: {
                $regex: keyword.trim(),
                $options: "i"
            }
        });

        return res.status(200).json({
            success: true,
            count: students.length,
            students
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Filter students by class and stream
const filterStudents = async (req, res) => {
    try {
        const { studentClass, stream } = req.query;

        const filter = {};

        if (studentClass) {
            if (!["XI", "XII"].includes(studentClass)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid class filter."
                });
            }

            filter.class = studentClass;
        }

        const validStreams = [
            "Science PCM",
            "Science PCB",
            "Commerce",
            "Arts/Humanities"
        ];

        if (stream) {
            if (!validStreams.includes(stream)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid stream filter."
                });
            }

            filter.stream = stream;
        }

        const students = await Student.find(filter).sort({
            createdAt: -1
        });

        return res.status(200).json({
            success: true,
            count: students.length,
            students
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Dashboard statistics
const getDashboardStats = async (req, res) => {
    try {
        const totalStudents = await Student.countDocuments();

        const classStats = await Student.aggregate([
            {
                $group: {
                    _id: "$class",
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { _id: 1 }
            }
        ]);

        const streamStats = await Student.aggregate([
            {
                $group: {
                    _id: "$stream",
                    count: { $sum: 1 }
                }
            }
        ]);

        return res.status(200).json({
            success: true,
            stats: {
                totalStudents,
                classStats,
                streamStats
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent,
    searchStudents,
    filterStudents,
    getDashboardStats
};
