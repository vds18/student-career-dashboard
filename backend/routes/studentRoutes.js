
const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
    addStudent,
    getAllStudents,
    updateStudent,
    deleteStudent,
    searchStudents,
    filterStudents,
    getDashboardStats
} = require("../controllers/studentController");
// Add student
router.post("/", addStudent);
// Get all students
router.get("/", getAllStudents);
// Search students
router.get("/search", searchStudents);
// Update student
router.put("/:id", updateStudent);
// Delete student
router.delete("/:id", deleteStudent);
router.get("/filter", filterStudents);
router.put("/:id", protect, updateStudent);

router.get("/stats", getDashboardStats);
module.exports = router;
