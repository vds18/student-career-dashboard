
const express = require("express");
const router = express.Router();

const {
    addStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent,
    searchStudents,
    filterStudents,
    getDashboardStats
} = require("../controllers/studentController");

const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, addStudent);
router.get("/", protect, getAllStudents);
router.get("/search", protect, searchStudents);
router.get("/filter", protect, filterStudents);
router.get("/stats", protect, getDashboardStats);
router.get("/:id", protect, getStudentById);
router.put("/:id", protect, updateStudent);
router.delete("/:id", protect, deleteStudent);

module.exports = router;
