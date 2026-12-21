
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Student name is required"],
            trim: true
        },
        class: {
            type: String,
            required: [true, "Class is required"],
            enum: ["XI", "XII"]
        },
        stream: {
            type: String,
            required: [true, "Stream is required"],
            enum: [
                "Science PCM",
                "Science PCB",
                "Commerce",
                "Arts/Humanities"
            ]
        },
        areasOfInterest: {
            type: [String],
            default: []
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
